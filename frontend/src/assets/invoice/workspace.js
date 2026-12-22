const draftPrefix = 'invoice-workspace.manual-draft';
function clearDrafts() {
    try {
        for (const key of Object.keys(sessionStorage)) {
            if (key === draftPrefix || key.startsWith(draftPrefix + ':')) sessionStorage.removeItem(key);
        }
    } catch { /* Storage is optional. */ }
}

const notice = (form, message = '') => {
    const element = form.querySelector('.notice');
    element.textContent = message;
    element.hidden = !message;
};

async function submit(form, action, button = form.querySelector('nx-button[type=submit]')) {
    if (button.hasAttribute('loading')) return;
    button.setAttribute('loading', '');
    notice(form);
    try {
        await action();
    } catch (error) {
        notice(form, error.message);
    } finally {
        button.removeAttribute('loading');
    }
}

for (const form of document.querySelectorAll('[data-session]')) {
    form.addEventListener('submit', event => {
        event.preventDefault();
        submit(form, async () => {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new URLSearchParams(new FormData(form)),
            });
            if (response.status === 401) throw new Error('Die Anmeldung ist fehlgeschlagen. Prüfen Sie Ihre Zugangsdaten.');
            if (!response.ok) throw new Error('Die Anfrage konnte nicht abgeschlossen werden.');
            if (form.dataset.session === 'logout') {
                clearDrafts();
            }
            location.assign('/');
        });
    });
}

async function invoiceRequest(form, data) {
    const response = await fetch(form.action, {
        method: 'POST',
        body: form.enctype === 'multipart/form-data' ? data : new URLSearchParams(data),
    });
    if (response.status === 401 || response.redirected) {
        throw new Error('Ihre Sitzung ist abgelaufen. Melden Sie sich erneut an.');
    }
    if (!response.ok) {
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        throw new Error(page.querySelector('[data-server-error]')?.textContent ||
            'Die Anfrage konnte nicht abgeschlossen werden.');
    }
    return response;
}

const compactGrid = matchMedia('(max-width: 720px)');

function gridColumns(headers) {
    return headers.map((header, index) => ({
        field: 'c' + index,
        header: header.textContent.trim(),
        sortable: false,
        align: header.classList.contains('numeric') ? 'right' : 'left',
        compactHidden: header.hasAttribute('data-compact-hide'),
    }));
}

function initializeGrid(template) {
    const grid = template.previousElementSibling;
    const table = template.content.querySelector('table');
    const headers = [...table.tHead.rows[0].cells];
    const hasLinks = headers.map((_, index) =>
        [...table.tBodies[0].rows].some(row => row.cells[index].querySelector('nx-button'))
    );
    const columns = gridColumns(headers).map((column, index) => {
        if (hasLinks[index]) {
            column.renderer = (_, row) => {
                const link = row.links[index]?.cloneNode(true);
                if (!link) return document.createTextNode(row[column.field]);
                if (grid.hasAttribute('data-customer-grid')) {
                    const url = new URL(link.getAttribute('href'), location.href);
                    const query = new URLSearchParams(location.search).get('cq');
                    if (query) url.searchParams.set('cq', query);
                    link.setAttribute('href', url.pathname + url.search);
                }
                return link;
            };
        } else if ([...table.tBodies[0].rows].some(row => row.cells[index].querySelector('[data-compact-only]'))) {
            column.renderer = (value, row) => {
                const cell = document.createElement('span');
                cell.textContent = value;
                if (compactGrid.matches && row.compact[index]) {
                    const caption = document.createElement('small');
                    caption.className = 'grid-caption';
                    caption.textContent = row.compact[index];
                    cell.append(caption);
                }
                return cell;
            };
        }
        if (index === headers.length - 1 && grid.matches('[data-history-grid]')) {
            column.width = 68;
        }
        if (index === 0 && grid.matches('[data-history-grid]')) {
            column.width = 82;
        }
        return column;
    });
    const data = [...table.tBodies[0].rows].map((row, index) => {
        const item = {id: row.dataset.rowId ?? index, links: {}, compact: {}};
        [...row.cells].forEach((cell, index) => {
            const caption = cell.querySelector('[data-compact-only]');
            if (caption) {
                item.compact[index] = caption.textContent;
                caption.remove();
            }
            const action = cell.querySelector('nx-button');
            if (action) item.links[index] = action.cloneNode(true);
            item['c' + index] = cell.textContent.trim();
        });
        return item;
    });
    const resize = () => grid.setColumns(columns.filter(column => !compactGrid.matches || !column.compactHidden));
    resize();
    grid.setData(data);
    compactGrid.addEventListener('change', resize);
    return grid;
}

for (const template of document.querySelectorAll('template[data-grid]')) {
    if (template.content.querySelector('th')) initializeGrid(template);
}

function initializeDescriptions(root) {
    for (const template of root.querySelectorAll('template[data-description]')) {
        const values = [...template.content.querySelectorAll('div')].map(entry => ({
            label: entry.querySelector('dt').textContent,
            value: [...entry.querySelector('dd').childNodes].map(node => node.nodeName === 'BR' ? ', ' : node.textContent).join(''),
        }));
        template.previousElementSibling.configure({data: values});
    }
}

initializeDescriptions(document);

const batch = document.querySelector('[data-batch]');
if (batch) {
    const preview = batch.querySelector('.batch-preview');
    const previewTemplate = preview.querySelector('template[data-grid]');
    const previewGrid = previewTemplate.previousElementSibling;
    const count = batch.querySelector('[data-preview-count]');
    const source = batch.querySelector('[data-source-preview]');
    const sourceGrid = source.querySelector('nx-grid');
    const columns = gridColumns([...previewTemplate.content.querySelectorAll('th')]);
    const check = batch.querySelector('[data-preview-button]');
    const generate = batch.querySelector('nx-button[type=submit]');
    const status = batch.querySelector('.status');
    const currency = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'});
    const date = new Intl.DateTimeFormat('de-DE', {timeZone: 'UTC'});
    let revision = 0;
    const reset = () => {
        revision++;
        preview.hidden = true;
        source.removeAttribute('expanded');
        generate.setAttribute('disabled', '');
        status.textContent = '';
        batch.querySelector('.download-history').hidden = true;
        notice(batch);
    };
    batch.addEventListener('input', reset);
    batch.addEventListener('change', reset);
    check.addEventListener('click', () => {
        if (!batch.reportValidity()) return;
        reset();
        const submittedRevision = revision;
        submit(batch, async () => {
            const data = new FormData(batch);
            data.set('preview', 'true');
            try {
                const response = await invoiceRequest(batch, data);
                const { invoices: entries, source: csv } = await response.json();
                if (revision !== submittedRevision) return;
                const toRow = values => Object.fromEntries(values.map((value, index) => ['c' + index, value]));
                previewGrid.setColumns(columns);
                previewGrid.setData(entries.map(entry => toRow([
                    entry.number, entry.customer, date.formatRange(new Date(entry.periodStart), new Date(entry.periodEnd)),
                    entry.items, currency.format(entry.net),
                ])));
                sourceGrid.setColumns(csv.columns.map((label, index) => ({field: 'c' + index, header: label, sortable: false})));
                sourceGrid.setData(csv.rows.map(toRow));
                count.textContent = String(entries.length);
                preview.hidden = false;
                generate.removeAttribute('disabled');
                status.textContent = entries.length === 1 ? 'Eine Rechnung geprüft.' : `${entries.length} Rechnungen geprüft.`;
            } catch (error) {
                if (revision === submittedRevision) throw error;
            }
        }, check);
    });
}

const historyExport = document.querySelector('[data-history-export]');
if (historyExport) {
    const grid = historyExport.querySelector('[data-history-grid]');
    const count = historyExport.querySelector('[data-selection-count]');
    const download = historyExport.querySelector('nx-button[type=submit]');
    const updateSelection = () => {
        const selected = grid.getSelected().length;
        count.textContent = `${selected} ausgewählt`;
        download.toggleAttribute('disabled', selected === 0);
        historyExport.querySelector('.status').textContent = '';
        notice(historyExport);
    };
    grid.addEventListener('selection-change', updateSelection);
    updateSelection();
}

for (const form of document.querySelectorAll('[data-download]')) {
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (form.querySelector('nx-button[type=submit]').hasAttribute('disabled')) return;
        submit(form, async () => {
            const status = form.querySelector('.status');
            status.textContent = '';
            const history = form.querySelector('.download-history');
            if (history) history.hidden = true;
            const data = new FormData(form);
            if (form === historyExport) {
                form.querySelector('[data-history-grid]').getSelected().forEach(row => data.append('number', row.id));
            }
            const response = await invoiceRequest(form, data);
            const file = await response.blob();
            const link = document.createElement('a');
            const url = URL.createObjectURL(file);
            link.href = url;
            link.download = response.headers.get('Content-Disposition')?.match(/filename="([^"]+)"/)?.[1] || 'Testrechnung';
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            status.textContent = history ? 'Gespeichert. Der Download wurde gestartet.' : 'Der ZIP-Download wurde gestartet.';
            if (form.id === 'manual') {
                history.setAttribute('href', '/?page=detail&number=' + encodeURIComponent(data.get('number')));
                history.textContent = 'Gespeicherte Rechnung ansehen';
            }
            if (history) {
                history.hidden = false;
                form.dispatchEvent(new Event('invoice:created'));
            }
        });
    });
}

const search = document.querySelector('[data-customer-search]');
if (search) {
    const grid = document.querySelector('[data-customer-grid]');
    const update = () => {
        const query = search.value.trim();
        const url = new URL(location.href);
        if (query) url.searchParams.set('cq', query);
        else url.searchParams.delete('cq');
        history.replaceState(history.state, '', url.pathname + url.search);
        const create = document.querySelector('[data-new-customer]');
        if (create) {
            url.searchParams.set('new', '1');
            create.setAttribute('href', url.pathname + url.search);
        }
        grid?.setFilter(query);
    };
    search.addEventListener('input', update);
    update();
}

const items = document.querySelector('#items');
if (items) {
    const template = document.querySelector('#line-template');
    const addLine = document.querySelector('#add-line');
    const form = items.closest('form');
    const scope = form.dataset.draftScope;
    const draftKey = scope === 'manual' ? draftPrefix : draftPrefix + ':' + scope;
    const customer = form.elements.companyId;
    const billing = form.querySelector('#billing-details');
    const billingContent = form.querySelector('#billing-content');
    const billingTemplates = [...form.querySelectorAll('[data-billing-customer]')];
    const count = form.querySelector('#line-count');
    const itemFields = ['Description', 'Active', 'Unit', 'Price'];
    const headerFields = ['companyId', 'number', 'periodStart', 'periodEnd'];
    const formatter = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR'});
    const outputs = ['subtotal', 'tax', 'total'].map(id => document.getElementById(id));
    const decimal = value => {
        if (!/^-?\d*(?:\.\d+)?$/.test(value) || value === '-') return [0n, 1n];
        const [whole, fraction = ''] = value.split('.');
        return [BigInt((whole + fraction) || '0'), 10n ** BigInt(fraction.length)];
    };
    const round = (numerator, denominator) => numerator < 0n ?
        -((denominator - 2n * numerator) / (2n * denominator)) : (2n * numerator + denominator) / (2n * denominator);
    const euros = cents => {
        const amount = cents < 0n ? -cents : cents;
        const formatted = formatter.formatToParts(amount / 100n).map(part =>
            part.type === 'fraction' ? String(amount % 100n).padStart(2, '0') : part.value
        ).join('');
        return cents < 0n ? '−' + formatted : formatted;
    };
    const lineValues = line => Object.fromEntries(itemFields.map(name =>
        [name, line.querySelector(`[name=${name}]`).value]
    ));
    const saveDraft = () => {
        const header = Object.fromEntries(headerFields.map(name => [name, form.elements[name].value]));
        const rows = [...items.children].map(lineValues);
        try {
            sessionStorage.setItem(draftKey, JSON.stringify({owner: form.dataset.draftOwner, header, rows}));
        } catch { /* Storage is optional. */ }
    };
    const showBilling = () => {
        const selected = billingTemplates.find(template => template.dataset.billingCustomer === customer.value);
        billingContent.replaceChildren(...(selected ? [selected.content.cloneNode(true)] : []));
        billing.hidden = !selected;
        billing.querySelector('nx-accordion-item').toggleAttribute('expanded', Boolean(selected));
        initializeDescriptions(billingContent);
    };
    const refresh = () => {
        let cents = 0n;
        [...items.children].forEach((line, index) => {
            const values = lineValues(line);
            const [quantity, quantityScale] = decimal(values.Active);
            const [price, priceScale] = decimal(values.Price);
            const unitCents = round(price * 100n, priceScale);
            const lineCents = round(quantity * unitCents, quantityScale);
            cents += lineCents;
            line.querySelector('.line-number').textContent = String(index + 1);
            line.querySelector('.line-net output').value = euros(lineCents);
            line.querySelector('.remove-line').toggleAttribute('disabled', items.children.length === 1);
        });
        count.textContent = String(items.children.length);
        addLine.toggleAttribute('disabled', items.children.length >= 500);
        const tax = round(cents * 19n, 100n);
        [cents, tax, cents + tax].forEach((value, index) => {
            outputs[index].value = euros(value);
        });
    };
    const append = (values = {}) => {
        const line = template.content.cloneNode(true);
        for (const name of itemFields) {
            if (typeof values[name] === 'string') line.querySelector(`[name=${name}]`).setAttribute('value', values[name]);
        }
        items.append(line);
    };

    let draft;
    try {
        draft = JSON.parse(sessionStorage.getItem(draftKey));
    } catch { /* A missing or unreadable draft starts with a blank position. */ }
    if (draft?.owner === form.dataset.draftOwner && draft.header && Array.isArray(draft.rows)) {
        const initialNumber = form.elements.number.value;
        for (const key of headerFields) {
            if (typeof draft.header[key] === 'string') form.elements[key].value = draft.header[key];
        }
        if (!form.elements.number.value) form.elements.number.value = initialNumber;
        if (customer.value || !draft.header.companyId) {
            draft.rows.slice(0, 500).forEach(values => append(values || {}));
        }
    }
    if (!items.children.length) {
        for (const seed of form.querySelector('#draft-lines').content.children) {
            append({Description: seed.dataset.description, Active: seed.dataset.quantity,
                Unit: seed.dataset.unit, Price: seed.dataset.price});
        }
    }
    if (!items.children.length) append();
    showBilling();
    refresh();

    let selectedCustomer = customer.value;
    customer.addEventListener('change', async () => {
        const target = customer.value;
        if (selectedCustomer && selectedCustomer !== target &&
            [...items.children].some(line => {
                const value = lineValues(line);
                return value.Description || value.Price || value.Active !== '1' || value.Unit !== 'Stk.';
            })) {
            customer.value = selectedCustomer;
            if (!(await nxjs.NX.confirm('Beim Kundenwechsel werden die bisherigen Positionen verworfen.', {
                title: 'Kunden wechseln?', confirmText: 'Kunden wechseln',
            }))) return;
            customer.value = target;
            items.replaceChildren();
            append();
        }
        selectedCustomer = customer.value;
        showBilling();
        refresh();
        saveDraft();
    });

    addLine.addEventListener('click', () => {
        append();
        refresh();
        saveDraft();
        items.lastElementChild.querySelector('nx-input').focus();
    });
    form.addEventListener('input', event => {
        if (event.target === customer) return;
        refresh();
        saveDraft();
    });
    form.addEventListener('change', event => {
        if (event.target === customer) return;
        refresh();
        saveDraft();
    });
    form.addEventListener('invoice:created', () => {
        try {
            const stored = JSON.parse(sessionStorage.getItem(draftKey));
            if (stored?.owner === form.dataset.draftOwner) {
                delete stored.header.number;
                sessionStorage.setItem(draftKey, JSON.stringify(stored));
            }
        } catch { /* Storage is optional. */ }
    });
    items.addEventListener('click', event => {
        const button = event.target.closest('.remove-line');
        if (button && items.children.length > 1) {
            button.closest('.line').remove();
            refresh();
            saveDraft();
            addLine.focus();
        }
    });
}
