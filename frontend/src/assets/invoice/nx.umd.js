(function(p,he){typeof exports=="object"&&typeof module<"u"?he(exports):typeof define=="function"&&define.amd?define(["exports"],he):(p=typeof globalThis<"u"?globalThis:p||self,he(p.nxjs={}))})(this,function(p){"use strict";const he=Symbol.for("nx.component"),Ye={};function ne(n){return n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}let mn=null;const gn=()=>mn??=(()=>{const n=new Set,e=t=>{for(let r=t;r&&r!==Object.prototype;r=Object.getPrototypeOf(r))Object.getOwnPropertyNames(r).forEach(i=>i.startsWith("on")&&n.add(i.slice(2)))};return typeof HTMLElement<"u"&&e(HTMLElement.prototype),typeof Document<"u"&&e(Document.prototype),typeof window<"u"&&e(window),["focusin","focusout","dblclick","beforeinput","compositionstart","compositionend","compositionupdate"].forEach(t=>n.add(t)),n.delete("selectionchange"),n})();function Oe(n){const e=n.replace(/^on/,""),t=e.toLowerCase();return gn().has(t)?t:ne(e)}const bn=/^(flex|flexGrow|flexShrink|opacity|zIndex|order|fontWeight|lineHeight|zoom|gridRow|gridColumn|columnCount|scale)$/;function hr(n,e,t=!1){typeof e=="string"?t?n.setAttribute("style",e):n.style.cssText+=`;${e}`:e&&typeof e=="object"&&Object.entries(e).forEach(([r,i])=>{i==null||i===!1||(r.startsWith("--")?n.style.setProperty(r,String(i)):n.style[r]=typeof i=="number"&&!bn.test(r)?`${i}px`:String(i))})}const Ge=":host { --nx-dir: 1; } :host(:dir(rtl)) { --nx-dir: -1; }",fe=":host(:dir(rtl)) .mirror { transform: scaleX(-1); }";function St(n){return typeof getComputedStyle=="function"&&getComputedStyle(n).direction==="rtl"}function G(n,e){return n!=="ArrowRight"&&n!=="ArrowLeft"?0:n==="ArrowRight"!==St(e)?1:-1}const vn=new Set(["xtype","items","id","cls","className","style","flex","hidden","region","html","listeners","handler"]),At={tabIndex:"tabindex",htmlFor:"for",readOnly:"readonly",maxLength:"maxlength",minLength:"minlength",autoComplete:"autocomplete",autoFocus:"autofocus",spellCheck:"spellcheck",contentEditable:"contenteditable",accessKey:"accesskey",inputMode:"inputmode",enterKeyHint:"enterkeyhint"};function ur(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const pr=new Set,Q="data-nx-native",Ct=new WeakMap,yn="script[data-nx-config], [data-nx-native], [data-nx-generated]",xe=Symbol.for("nx.fragment"),fr="http://www.w3.org/2000/svg",xn=new Set(["svg","path","circle","rect","line","polyline","polygon","ellipse","g","defs","use","symbol","text","tspan","clipPath","mask","pattern","linearGradient","radialGradient","stop","marker","foreignObject","title","desc","image","filter","feGaussianBlur","feOffset","feBlend","feColorMatrix","feMerge","feMergeNode","animate","animateTransform"]),mr=new Set(["children","ref","key","__self","__source"]),wn=new Set(["list","form","type","width","height","href","download","role","slot","for","is","popover"]);function Je(...n){const e=[],t=r=>{!r&&r!==0||(Array.isArray(r)?r.forEach(t):typeof r=="object"?Object.entries(r).forEach(([i,s])=>s&&e.push(i)):e.push(String(r)))};return n.forEach(t),e.join(" ")}function Et(n,e){e==null||e===!1||e===!0||(Array.isArray(e)?e.forEach(t=>Et(n,t)):e instanceof Node?n.appendChild(e):n.appendChild(document.createTextNode(String(e))))}function gr(n){let e=Ct.get(n);return e||Ct.set(n,e={listeners:[]}),e}function kn(n,e){n&&(typeof n=="function"?n(e):n.current=e)}function Sn(n,e,t){for(const[r,i]of Object.entries(e)){if(mr.has(r))continue;if(r==="class"||r==="className"){const o=Je(i);o&&n.setAttribute("class",o);continue}if(r==="style"){hr(n,i,!0);continue}if(r==="html"||r==="dangerouslySetInnerHTML"){n.innerHTML=r==="html"?String(i??""):i?.__html??"";continue}if(/^on[A-Z]/.test(r)&&typeof i=="function"){n.addEventListener(Oe(r),i),gr(n).listeners.push([Oe(r),i]);continue}const s=r==="htmlFor"?"for":r;if(i==null){n.removeAttribute(s);continue}if(!t&&!wn.has(s)&&!s.includes("-")&&s in n)try{n[s]=i;continue}catch{}i===!1?n.removeAttribute(s):n.setAttribute(s,i===!0?"":String(i))}}function An(n,e){const t={};for(const[r,i]of Object.entries(e))mr.has(r)||r==="items"||(r==="class"||r==="className"?t.cls=Je(i):t[r]=i);n.configure(t),Array.isArray(e.items)&&Ye.appendItems?.(n,e.items)}function br(n,e){const{children:t,ref:r}=e;if(n===xe){const s=document.createDocumentFragment();return Et(s,t),s}if(typeof n=="function"&&!(n.prototype instanceof HTMLElement))return n(e)??document.createComment("");let i;if(typeof n=="function")i=new n;else{const s=String(n);i=xn.has(s)?document.createElementNS(fr,s):document.createElement(s)}return i[he]?An(i,e):Sn(i,e,i.namespaceURI===fr),Et(i,t),kn(r,i),r&&(gr(i).ref=r),i}function c(n,e,t){return br(n,e??{})}const g=c;function Cn(n,e,...t){return br(n,{...e??{},children:t.length<=1?t[0]:t})}if(typeof HTMLElement>"u")throw new Error("nx.js needs a DOM. On the server, import 'nx.js/ssr' before anything that imports 'nx.js' (or run node with --import nx.js/ssr/register).");const En={close:"Close",dismiss:"Dismiss",clear:"Clear",remove:"Remove",ok:"OK",cancel:"Cancel",confirm:"Confirm",loading:"Loading","breadcrumb.label":"Breadcrumb","progress.label":"Progress","validation.presence":"This field is required","validation.invalid":"This value is not valid","validation.email":"Enter an email address","validation.url":"Enter a web address","validation.format":"This value is in the wrong format","validation.inclusion":"This is not one of the allowed values","validation.exclusion":"This value is not allowed","validation.length.min":{one:"Use at least {min} character",other:"Use at least {min} characters"},"validation.length.max":{one:"Use at most {max} character",other:"Use at most {max} characters"},"validation.range.min":"Must be at least {min}","validation.range.max":"Must be at most {max}","otp.digit":"Character {n} of {total}","otp.required":{one:"Enter the {count}-character code",other:"Enter the {count}-character code"},"calendar.label":"Calendar","calendar.none":"Nothing on this day","calendar.events":{one:"{count} event",other:"{count} events"},"timeline.label":"Timeline","timeline.success":"succeeded","timeline.warning":"warning","timeline.error":"failed","timeline.info":"information","rating.value":"{n} of {max}","rating.none":"Not rated","chart.label":"Chart","chart.value":"Value","chart.empty":"No data to show","stepper.label":"Progress","stepper.step":"Step {n} of {total}","stepper.complete":"completed","stepper.current":"current step","stepper.upcoming":"not started","stepper.error":"needs attention","drawer.label":"Panel","dialog.label":"Dialog","dialog.notice":"Notice","dialog.confirmTitle":"Are you sure?","datepicker.previousMonth":"Previous month","datepicker.nextMonth":"Next month","datepicker.choose":"Choose date","combobox.empty":"No results.","combobox.show":"Show options","combobox.options":"Options","select.placeholder":"Select…","menu.open":"Open menu","command.empty":"No results found.","command.placeholder":"Type a command or search…","command.commands":"Commands","region.toggle":"Toggle region","panel.expand":"Expand panel","panel.collapse":"Collapse panel","panel.close":"Close panel","splitter.resize":"Resize panes","pagination.label":"Pagination","pagination.previous":"Previous page","pagination.next":"Next page","pagination.page":"Page {page}","pagination.status":"Page {page} of {pages}","pagination.range":"{from}–{to} of {total}","pagination.perPage":"Rows per page","property.required":"This field is required","property.number":"Enter a number","property.min":"Must be at least {min}","property.max":"Must be at most {max}","property.pattern":"Does not match the expected format","property.choose":"Choose…","property.clear":"Clear","code.position":"Line {line}, column {column}","code.unsaved":"Unsaved changes","code.leaveHint":"Press Escape, then Tab, to leave the editor","code.invalid":"Not valid {language}: {message} (line {line}, column {column})","code.language":"Language","notifications.label":"Notifications","notifications.unread":"{label}, {count} unread","notifications.unreadItem":"Unread:","notifications.markAll":"Mark all as read","notifications.empty":"You are all caught up","notifications.new":"New notification: {title}","nav.collapse":"Collapse menu","nav.expand":"Expand menu","stat.up":"up","stat.down":"down","stat.flat":"unchanged","list.empty":"Nothing to show","list.moved":"{item} moved to position {to} of {total}","list.drag":"Drag to reorder","chat.label":"Conversation","chat.inputLabel":"Write a message","chat.placeholder":"Message…","chat.send":"Send message","chat.stop":"Stop generating","chat.you":"You","chat.assistant":"Assistant","chat.copy":"Copy","chat.copied":"Copied","chat.copyCode":"Copy code","chat.regenerate":"Regenerate response","chat.retry":"Try again","chat.error":"Something went wrong","chat.stopped":"Stopped","chat.responding":"Assistant is responding","chat.complete":"Response complete","chat.latest":"Jump to latest","chat.empty":"Start a conversation","tags.placeholder":"Add a tag…","tags.remove":"Remove {tag}","tags.added":"Added {tag}","tags.removed":"Removed {tag}","tags.duplicate":"{tag} is already added","tags.max":{one:"At most {count} tag is allowed",other:"At most {count} tags are allowed"},"tags.required":"Add at least one tag","tags.min":{one:"Add at least {count} tag",other:"Add at least {count} tags"},"upload.drop":"Drop files here or click to choose","upload.dropOne":"Drop a file here or click to choose","upload.release":"Release to add","upload.remove":"Remove {name}","upload.required":"Choose at least one file","upload.tooLarge":"{name} is larger than {max}","upload.wrongType":"{name} is not an accepted file type","upload.tooMany":{one:"{name} was not added: only {count} file is allowed",other:"{name} was not added: only {count} files are allowed"},"form.network":"Couldn't reach the server. Check your connection and try again.","form.server":"The server couldn't process the form ({status}).","grid.search":"Search…","grid.searchRows":"Search rows","grid.selectAll":"Select all","grid.selectRow":"Select row","grid.empty":"No data to display","grid.noResults":"No results for “{query}”","grid.loading":"Loading…","grid.yes":"Yes","grid.no":"No","grid.total":"Total","grid.subtotal":"Subtotal","grid.rows":{one:"{count} row",other:"{count} rows"},"grid.selected":"{count} of {total} selected","grid.range":"{from}–{to} of {total}","grid.page":"Page {page} of {pages}","grid.previousPage":"Previous page","grid.nextPage":"Next page","grid.resize":"Resize {label} column","grid.edit":"Edit {label}","grid.enterNumber":"Enter a number","grid.expand":"Expand {label}","grid.collapse":"Collapse {label}","grid.columns":"Columns","grid.views":"Views","grid.noViews":"No saved views yet","grid.viewName":"Name this view","grid.saveView":"Save","grid.deleteView":"Delete view {name}","grid.filter":"Filter","grid.filterColumn":"Filter {label}","grid.all":"All","grid.bulkActions":"Actions for the selected rows","grid.selectedCount":"{count} selected"},Ze=new Map([["en",En]]),Pn=new Set(["ar","he","fa","ur","ps","sd","yi","dv","ku","ug"]),Qe=n=>n.trim().toLowerCase().replace(/_/g,"-");function vr(n){const t=Qe(n).split("-"),r=[];for(let i=t.length;i>0;i--)r.push(t.slice(0,i).join("-"));return r.includes("en")||r.push("en"),r}function $n(n,e,t){return e?n.replace(/\{(\w+)\}/g,(r,i)=>{if(!(i in e))return r;const s=e[i];if(typeof s!="number")return String(s);try{return new Intl.NumberFormat(t).format(s)}catch{return String(s)}}):n}const se={extend(n,e){const t=Qe(n);Ze.set(t,{...Ze.get(t),...e})},has(n){return vr(n).some(e=>e!=="en"&&Ze.has(e))||Qe(n).split("-")[0]==="en"},t(n,e,t="en"){for(const r of vr(t)){let i=Ze.get(r)?.[n];if(i!==void 0){if(typeof i=="object"){let s="other";try{s=new Intl.PluralRules(r).select(Number(e?.count??0))}catch{}i=i[s]??i.other??Object.values(i)[0]??n}return $n(i,e,r)}}return n},direction(n){return Pn.has(Qe(n).split("-")[0])?"rtl":"ltr"},localeOf(n){for(let e=n;e;e=e.parentNode??e.host??null){const t=e.getAttribute?.("lang");if(t)return t}return typeof navigator<"u"&&navigator.language||"en"},setLanguage(n,e=document.documentElement){e.setAttribute("lang",n),e.setAttribute("dir",se.direction(n))}},T=Symbol("ComponentState"),Y=Symbol("ComponentProps"),Pt=new Set;let $t=null;function zn(){$t||typeof MutationObserver>"u"||typeof document>"u"||($t=new MutationObserver(()=>Pt.forEach(n=>n.refreshLanguage())),$t.observe(document,{attributes:!0,attributeFilter:["lang","dir"],subtree:!0}))}const Mn=`
  :host([hidden]) { display: none !important; }
  *, *::before, *::after { box-sizing: border-box; }
  button { font: inherit; color: inherit; }
  button:focus-visible, [tabindex]:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
    outline: 2px solid var(--color-ring);
    outline-offset: 2px;
  }
`;class P extends HTMLElement{shadowInit=null;attachShadow(e){return this.shadowInit=e,super.attachShadow(e)}[T];[Y];shadow=null;cleanupFunctions=[];renderCleanupFunctions=[];inRenderPhase=!1;initialized=!1;updateFrameId=0;constructor(){super(),this[T]=new Map,this[Y]=new Map,this.initializeState()}connectedCallback(){Pt.add(this),zn(),this.languageKey=this.currentLanguageKey(),this.initialized?this.shadow&&this.forceUpdate():(this.initialized=!0,this.hydrateFromMarkup(),this.hydrateState(),this.initialize()),this.afterConnect()}disconnectedCallback(){Pt.delete(this),this.beforeDisconnect(),this.updateFrameId&&(cancelAnimationFrame(this.updateFrameId),this.updateFrameId=0),this.runRenderCleanups(),this.cleanupFunctions.forEach(e=>e()),this.cleanupFunctions=[],this.cleanup()}languageKey="";currentLanguageKey(){return`${se.localeOf(this)}|${typeof getComputedStyle=="function"?getComputedStyle(this).direction:""}`}refreshLanguage(){const e=this.currentLanguageKey();e!==this.languageKey&&(this.languageKey=e,this.initialized&&this.scheduleUpdate())}locale(){return se.localeOf(this)}t(e,t){return se.t(e,t,this.locale())}isRtl(){return typeof getComputedStyle=="function"&&getComputedStyle(this).direction==="rtl"}attributeChangedCallback(e,t,r){t!==r&&(this.onAttributeChange(e,t,r),this.initialized&&this.scheduleUpdate())}adoptedCallback(){this.onAdopted()}styles(){return""}initialize(){this.shadowRoot&&(this.shadow=this.shadowRoot),this.shadow&&this.forceUpdate()}update(){if(!this.shadow)return;this.runRenderCleanups();const e=this.captureFocus(),t=this.render(),r=this.styles(),i=r?`${Mn}${r}`:"";if(typeof t=="string")this.shadow.innerHTML=`
      ${i?`<style>${i}</style>`:""}
      ${t}
    `;else{const s=[];if(i){const o=document.createElement("style");o.textContent=i,s.push(o)}t&&s.push(t),this.shadow.replaceChildren(...s)}this.restoreFocus(e),this.inRenderPhase=!0;try{this.afterRender()}finally{this.inRenderPhase=!1}}captureFocus(){const e=this.shadow?.activeElement;if(!e)return null;const t=[];let r=e;for(;r&&r.parentNode&&r.parentNode!==this.shadow;)t.unshift(Array.prototype.indexOf.call(r.parentNode.children,r)),r=r.parentElement;if(!r)return null;t.unshift(Array.prototype.indexOf.call(this.shadow.children,r));const i=e;let s=null,o=null;try{s=i.selectionStart??null,o=i.selectionEnd??null}catch{}return{path:t,start:s,end:o}}restoreFocus(e){if(!e||!this.shadow)return;let t=this.shadow.children[e.path[0]];for(const r of e.path.slice(1))t=t?.children[r];if((t instanceof HTMLElement||t instanceof SVGElement)&&(t.focus({preventScroll:!0}),e.start!==null&&"setSelectionRange"in t))try{t.setSelectionRange(e.start,e.end)}catch{}}runRenderCleanups(){this.renderCleanupFunctions.forEach(e=>e()),this.renderCleanupFunctions=[]}scheduleUpdate(){this.updateFrameId||(this.updateFrameId=requestAnimationFrame(()=>{this.updateFrameId=0,this.update()}))}forceUpdate(){this.updateFrameId&&(cancelAnimationFrame(this.updateFrameId),this.updateFrameId=0),this.update()}getProp(e,t){const r=this.getAttribute(e);if(r!==null){if(r==="")return typeof t=="boolean"?!0:"";if(r.startsWith("{")||r.startsWith("["))try{return JSON.parse(r)}catch{return r}if(r==="true")return!0;if(r==="false")return!1;const s=Number(r);return!isNaN(s)&&r.trim()!==""?s:r}const i=ne(e);return this[Y].has(i)?this[Y].get(i):t}setProp(e,t){this[Y].set(ne(e),t),this.scheduleUpdate()}hasProp(e){return this.hasAttribute(e)||this[Y].has(ne(e))}getProps(){const e={};return Array.from(this.attributes).forEach(t=>{e[t.name]=this.getProp(t.name)}),this[Y].forEach((t,r)=>{r in e||(e[r]=t)}),e}configure(e){return Object.entries(e).forEach(([t,r])=>{this.applyConfig(t,r),this.recordConfig(t,r)}),this.scheduleUpdate(),this}configRecord={};recordConfig(e,t){if(vn.has(e))return;const r=At[e]??ne(e),i=t===null||["string","number","boolean","undefined"].includes(typeof t);t===void 0||i&&t!==!1&&this.hasAttribute(r)&&e!=="title"?delete this.configRecord[e]:this.configRecord[e]=t}hydrateState(){}static itemsAreChildren=!1;rememberItems(e){this.constructor.itemsAreChildren||(this.configRecord.items=e)}liveConfig(){const e=new WeakSet,t=r=>typeof r=="function"?!0:!r||typeof r!="object"||e.has(r)||r instanceof Node?!1:(e.add(r),Object.values(r).some(t));return Object.fromEntries(Object.entries(this.configRecord).filter(([,r])=>t(r)))}serializeConfig(){const e=[],t={};for(const[i,s]of Object.entries(this.configRecord)){if(typeof s=="function"){e.push(i);continue}t[i]=s}return Object.keys(t).length?{json:JSON.stringify(t,function(i,s){if(typeof s=="function"){e.push(i);return}return s}).replace(/</g,"\\u003c"),dropped:e}:{json:null,dropped:e}}hydrateFromMarkup(){const e=this.querySelector(':scope > script[type="application/json"][data-nx-config]');if(e){try{const{items:t,...r}=JSON.parse(e.textContent||"{}");this.configure(r),Array.isArray(t)&&Ye.appendItems?.(this,t)}catch(t){console.error(`[nx] Invalid JSON in <${this.localName}> data-nx-config`,t)}e.remove()}Array.from(this.attributes).forEach(({name:t,value:r})=>{const i=r.trim();if(!i.startsWith("[")&&!i.startsWith("{"))return;const s=t.replace(/-([a-z])/g,(a,l)=>l.toUpperCase()),o=this[`set${s.charAt(0).toUpperCase()}${s.slice(1)}`];if(typeof o=="function")try{o.call(this,JSON.parse(i))}catch{}})}set(e,t){return this.configure({[e]:t})}get(e,t){return this.getProp(ne(e),t)}applyConfig(e,t){switch(e){case"xtype":case"items":return;case"id":this.id=String(t);return;case"cls":case"className":this.classList.add(...String(t).split(/\s+/).filter(Boolean));return;case"style":hr(this,t);return;case"flex":this.style.flex=String(t);return;case"hidden":this.hidden=!!t;return;case"title":this.removeAttribute("title"),this[Y].set("title",t);return;case"html":this.innerHTML=String(t??"");return;case"region":this.setAttribute("region",t),this.slot=t;return;case"listeners":Object.entries(t).forEach(([s,o])=>{this.addEventListener(s,o)});return;case"handler":typeof t=="function"&&this.addEventListener("click",t);return}if(typeof t=="function"&&/^on[A-Z]/.test(e)){this.addEventListener(Oe(e),t);return}if(t===void 0){const s=At[e]??ne(e);this.removeAttribute(s),this[Y].delete(s);return}const r=this[`set${e.charAt(0).toUpperCase()}${e.slice(1)}`];if(typeof r=="function"){r.call(this,t);return}const i=At[e]??ne(e);t==null?(this.removeAttribute(i),this[Y].delete(i)):t===!0?(this[Y].delete(i),this.setAttribute(i,"")):t===!1?(this.removeAttribute(i),this[Y].set(i,!1)):typeof t=="string"||typeof t=="number"?(this[Y].delete(i),this.setAttribute(i,String(t))):(this.removeAttribute(i),this[Y].set(i,t))}$(e){return this.shadow?.querySelector(e)||null}$$(e){return this.shadow?.querySelectorAll(e)||[]}on(e,t,r,i){e.addEventListener(t,r,i),(this.inRenderPhase?this.renderCleanupFunctions:this.cleanupFunctions).push(()=>{e.removeEventListener(t,r,i)})}once(e,t,r,i){const s=o=>{r(o),e.removeEventListener(t,s,i)};this.on(e,t,s,i)}emit(e,t,r=!0,i=!0){const s=new CustomEvent(e,{detail:t,bubbles:r,composed:i});return this.dispatchEvent(s)}setTimeout(e,t){const r=window.setTimeout(e,t);return this.cleanupFunctions.push(()=>{window.clearTimeout(r)}),r}setInterval(e,t){const r=window.setInterval(e,t);return this.cleanupFunctions.push(()=>{window.clearInterval(r)}),r}requestAnimationFrame(e){const t=window.requestAnimationFrame(e);return this.cleanupFunctions.push(()=>{window.cancelAnimationFrame(t)}),t}onStateChange(e,t,r){}afterConnect(){}beforeDisconnect(){}afterRender(){}onAttributeChange(e,t,r){}onAdopted(){}cleanup(){}getState(e,t){return this[T].has(e)?this[T].get(e):t}setState(e,t){const r=this[T].get(e);this[T].set(e,t),r!==t&&(this.onStateChange(e,r,t),this.scheduleUpdate())}updateState(e){let t=!1;Object.entries(e).forEach(([r,i])=>{const s=this[T].get(r);s!==i&&(this[T].set(r,i),this.onStateChange(r,s,i),t=!0)}),t&&this.scheduleUpdate()}hasState(e){return this[T].has(e)}clearState(){const e=this[T].size>0;this[T].clear(),e&&this.scheduleUpdate()}getStateObject(){const e={};return this[T].forEach((t,r)=>{e[r]=t}),e}get isConnected(){return this.initialized&&super.isConnected}get computedStyle(){return window.getComputedStyle(this)}parseJSON(e,t){try{return JSON.parse(e)}catch{return t}}}P.prototype[he]=!0;class O{static components=new Map;static aliases=new Map;static factories=new Map;static initialized=!1;static initialize(){this.initialized||(this.initialized=!0,this.alias("container","nx-container"),this.alias("box","nx-container"),this.alias("hbox","nx-container"),this.alias("vbox","nx-container"),this.alias("html","div"),this.alias("text","span"),this.alias("grid","nx-grid"),this.alias("form","nx-form"),this.alias("button","nx-button"),this.alias("btn","nx-button"),this.alias("input","nx-textfield"),this.alias("select","nx-select"),this.alias("checkbox","nx-checkbox"),this.alias("radio","nx-radio-group"),this.alias("radiogroup","nx-radio-group"),this.alias("combobox","nx-combobox"),this.alias("autocomplete","nx-combobox"),this.alias("slider","nx-slider"),this.alias("range","nx-slider"),this.alias("datepicker","nx-datepicker"),this.alias("date","nx-datepicker"),this.alias("modal","nx-modal"),this.alias("dialog","nx-modal"),this.alias("toast","nx-toast"),this.alias("notification","nx-toast"),this.alias("tabs","nx-tabpanel"),this.alias("tabpanel","nx-tabpanel"),this.alias("toolbar","nx-toolbar"),this.alias("tree","nx-tree"),this.alias("list","nx-list"),this.alias("dataview","nx-list"),this.alias("treepanel","nx-tree"),this.alias("accordion","nx-accordion"),this.alias("drawer","nx-drawer"),this.alias("menu","nx-menu"),this.alias("menubar","nx-menubar"),this.alias("breadcrumb","nx-breadcrumb"),this.alias("progress","nx-progress"),this.alias("progressbar","nx-progress"),this.alias("skeleton","nx-skeleton"),this.alias("loader","nx-loader"),this.alias("divider","nx-divider"),this.alias("separator","nx-separator"),this.alias("spacer","nx-spacer"),this.alias("viewport","nx-viewport"),this.alias("card","nx-card"),this.alias("table","nx-data-table"),this.alias("datatable","nx-data-table"),this.alias("data-table","nx-data-table"),this.alias("spinner","nx-spinner"),this.alias("panel","nx-panel"))}static register(e,t,r){const i=this.aliases.get(e)||(e.includes("-")?e:`nx-${e}`);if(this.components.set(e,{tagName:i,component:t,config:r}),!customElements.get(i)&&!t.name.includes("Abstract")&&!t.name.includes("Base"))try{customElements.define(i,t)}catch(s){console.warn(`Failed to register component ${i}:`,s)}}static alias(e,t){this.aliases.set(e,t)}static registerFactory(e,t){this.factories.set(e,t)}static resolveTag(e){this.initialize();const t=this.components.get(e);if(t)return t.tagName;const r=this.aliases.get(e);return r||(e.includes("-")?e:customElements.get(`nx-${e}`)?`nx-${e}`:e)}static create(e,t={}){return this.build({...t,xtype:e})}static build(e){if(e==null||e===!1)return null;if(e instanceof Node)return e;if(typeof e=="string"){if(e==="->")return document.createElement("nx-spacer");if(e==="-"||e==="|")return document.createElement("nx-separator");const d=document.createElement("div");return d.innerHTML=e,d}const{xtype:t,items:r,...i}=e,s=t??("html"in i||"text"in i?"html":"container"),o=this.factories.get(s);if(o)return o({...i,items:r});const a=this.resolveTag(s);let l;try{l=document.createElement(a)}catch{return console.error(`[nx] Cannot create "${s}" — "${a}" is not a valid tag name.`),null}return a.includes("-")&&!customElements.get(a)&&console.warn(`[nx] Unknown component "${s}" (<${a}>). Did you forget to import it?`),(s==="hbox"||s==="vbox")&&i.layout===void 0&&(i.layout=s),l instanceof P?l.configure(i):Tn(l,i),r&&r.length&&this.appendItems(l,r),l}static appendItems(e,t){const r=i=>this.build(i);if(typeof e.applyItems=="function"){e.applyItems(t,r);return}if(typeof e.setItems=="function"){e.setItems(t),e.rememberItems?.(t);return}t.forEach(i=>{const s=r(i);s&&e.appendChild(s)})}static has(e){return this.components.has(e)||this.factories.has(e)}static get(e){return this.components.get(e)}static getAll(){return new Map(this.components)}static lazy(e,t){this.registerFactory(e,r=>{const i=document.createElement("div");return t().then(s=>{this.register(e,s);const o=this.create(e,r);o&&i.parentNode&&i.parentNode.replaceChild(o,i)}),i})}static extend(e,t,r){class i extends t{static get observedAttributes(){const o=t.observedAttributes||[],a=r.observedAttributes||[];return[...o,...a]}initializeState(){t.prototype.initializeState&&t.prototype.initializeState.call(this),r.initializeState?.call(this)}render(){return r.render?r.render.call(this):t.prototype.render?t.prototype.render.call(this):""}styles(){let o="";t.prototype.styles&&(o=t.prototype.styles.call(this));const a=r.styles?.call(this)||"";return`${o}
${a}`}}return Object.entries(r).forEach(([s,o])=>{typeof o=="function"&&!["initializeState","render","styles","observedAttributes"].includes(s)&&(i.prototype[s]=o)}),this.register(e,i),i}}function C(n,e){pr.add(n),customElements.get(n)||customElements.define(n,e);const t=n.replace(/^nx-/,"");O.alias(t,n)}function Tn(n,e){Object.entries(e).forEach(([t,r])=>{if(!(r==null||r===!1)){switch(t){case"html":case"content":n.innerHTML=String(r);return;case"text":n.textContent=String(r);return;case"cls":case"className":n.classList.add(...String(r).split(/\s+/).filter(Boolean));return;case"style":typeof r=="string"?n.style.cssText+=`;${r}`:Object.assign(n.style,r);return;case"flex":n.style.flex=String(r);return;case"region":n.setAttribute("region",r),n.slot=r;return;case"listeners":Object.entries(r).forEach(([i,s])=>{n.addEventListener(i,s)});return;case"handler":n.addEventListener("click",r);return}typeof r=="function"&&/^on[A-Z]/.test(t)?n.addEventListener(Oe(t),r):typeof r=="object"?n[t]=r:n.setAttribute(ne(t),r===!0?"":String(r))}})}Ye.appendItems=(n,e)=>O.appendItems(n,e);const le=n=>typeof n=="number"||/^\d+(\.\d+)?$/.test(String(n))?`${n}px`:String(n);class yr extends P{static get observedAttributes(){return["layout","gap","padding","align","pack","wrap","columns","min-column-width","scrollable","side","side-width","content-min","threshold","max-width","active"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}applyConfig(e,t){if(e==="align"){this.setProp("align",t);return}super.applyConfig(e,t)}setActive(e){const t=Array.from(this.children),r=typeof e=="number"?e:/^\d+$/.test(e)?Number(e):t.findIndex(s=>s.id===e||s.getAttribute("name")===e);if(r<0||r>=t.length)return;const i=this.getAttribute("active")!==String(r);this.setAttribute("active",String(r)),i&&this.emit("activechange",{index:r,id:t[r].id||t[r].getAttribute("name")||void 0,item:t[r]})}getActive(){const e=Number(this.getAttribute("active"));return Number.isInteger(e)&&e>=0?e:0}next(){this.setActive(Math.min(this.getActive()+1,this.children.length-1))}previous(){this.setActive(Math.max(this.getActive()-1,0))}afterConnect(){const e=this.getAttribute("active");e!==null&&!/^\d+$/.test(e)&&this.setActive(e)}render(){return c("div",{class:"box",part:"box",children:c("slot",{})})}styles(){const e=this.getProp("layout","vbox"),t=this.getProp("gap"),r=this.getProp("padding"),i=this.getProp("align"),s=this.getProp("pack"),o=this.getProp("wrap",!1),a=this.getProp("columns"),l=this.getProp("min-column-width",240),d=this.getProp("scrollable",!1),h={start:"flex-start",end:"flex-end",center:"center",stretch:"stretch",baseline:"baseline",between:"space-between",around:"space-around",evenly:"space-evenly"},u=["min-width: 0","min-height: 0","height: 100%"];let m="";const f=t!==void 0?le(t):"1rem",v=le(this.getProp("side-width","16rem")),w=this.getProp("content-min","50%"),b=le(this.getProp("threshold","30rem"));if(e==="grid"||e==="table"){u.push("display: grid"),u.push(a?`grid-template-columns: repeat(${a}, minmax(0, 1fr))`:`grid-template-columns: repeat(auto-fill, minmax(min(${le(l)}, 100%), 1fr))`);for(let x=2;x<=12;x++)m+=`::slotted([span="${x}"]) { grid-column: span ${x}; } ::slotted([row-span="${x}"]) { grid-row: span ${x}; }`;m+='::slotted([span="full"]) { grid-column: 1 / -1; }'}else if(e==="fit")u.push("display: flex","flex-direction: column");else if(e==="stack")u.push("display: flex","flex-direction: column",`gap: ${f}`);else if(e==="cluster")u.push("display: flex","flex-wrap: wrap","align-items: center",`gap: ${f}`);else if(e==="sidebar"){const x=this.getProp("side","start")==="end";u.push("display: flex","flex-wrap: wrap",`gap: ${f}`,"align-items: flex-start"),m+=`::slotted(${x?":last-child":":first-child"}) { flex-basis: ${v}; flex-grow: 1; }`,m+=`::slotted(${x?":not(:last-child)":":not(:first-child)"}) { flex-basis: 0; flex-grow: 999; min-inline-size: ${le(w)}; }`}else if(e==="switcher")u.push("display: flex","flex-wrap: wrap",`gap: ${f}`),m+=`::slotted(*) { flex-grow: 1; flex-basis: calc((${b} - 100%) * 999); }`;else if(e==="center")u.push("display: flex","flex-direction: column",`max-width: ${le(this.getProp("max-width","60rem"))}`,"margin-inline: auto","height: auto",`gap: ${f}`);else if(e==="masonry")u.push(`column-width: ${le(l)}`,`column-gap: ${f}`,"height: auto"),m+=`::slotted(*) { break-inside: avoid; margin-bottom: ${f}; display: block; }`;else if(e==="card"){const x=this.getActive();u.push("display: flex","flex-direction: column"),m+=`::slotted(:not(:nth-child(${x+1}))) { display: none !important; } ::slotted(:nth-child(${x+1})) { flex: 1; min-height: 0; }`}else u.push("display: flex",`flex-direction: ${e==="hbox"?"row":"column"}`),o&&u.push("flex-wrap: wrap");return t!==void 0&&!["stack","cluster","sidebar","switcher","center","masonry"].includes(e)&&u.push(`gap: ${le(t)}`),r!==void 0&&u.push(`padding: ${le(r)}`),i&&u.push(`align-items: ${h[i]??i}`),s&&u.push(`justify-content: ${h[s]??s}`),d&&u.push("overflow: auto"),`
      :host { display: block; min-width: 0; min-height: 0; }
      :host([align]) { text-align: inherit; }
      .box { ${u.join("; ")}; }
      ${e==="fit"?"::slotted(*) { flex: 1; min-height: 0; }":""}
      ${m}
      ${e==="vbox"&&!i?"::slotted(nx-button:not([full-width])) { align-self: flex-start; }":""}
    `}}class xr extends HTMLElement{connectedCallback(){this.style.flex=this.style.flex||"1",this.setAttribute("aria-hidden","true")}}class wr extends HTMLElement{connectedCallback(){this.setAttribute("role","separator"),this.setAttribute("aria-orientation","vertical"),Object.assign(this.style,{display:"block",alignSelf:"stretch",width:"1px",minHeight:"1rem",margin:"0.25rem 0.25rem",background:"var(--color-border)",flexShrink:"0"})}}class kr extends HTMLElement{connectedCallback(){this.setAttribute("role","separator");const e=this.getAttribute("label")??this.getAttribute("text");Object.assign(this.style,{display:"flex",alignItems:"center",gap:"0.75rem",margin:"0.5rem 0",color:"var(--color-text-secondary)",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.05em"});const t=this.children;if(e?t.length===3&&t[1].textContent===e:t.length===1&&!t[0].textContent)return;const r=()=>{const s=document.createElement("span");return s.setAttribute("style","flex:1;height:1px;background:var(--color-border)"),s},i=document.createElement("span");i.textContent=e,this.replaceChildren(...e?[r(),i,r()]:[r()])}}C("nx-container",yr),C("nx-spacer",xr),C("nx-separator",wr),C("nx-divider",kr);const et={menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',"chevron-left":'<path d="m15 18-6-6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',columns:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18"/>',bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',"arrow-up":'<path d="M12 19V5M5 12l7-7 7 7"/>',"arrow-down":'<path d="M12 5v14M19 12l-7 7-7-7"/>',inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',"arrow-right":'<path d="M5 12h14M12 5l7 7-7 7"/>',"arrow-left":'<path d="M19 12H5M12 19l-7-7 7-7"/>',"grip-vertical":'<circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',external:'<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',check:'<path d="M20 6 9 17l-5-5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',square:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',dashboard:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',chart:'<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',analytics:'<path d="M18 20V10M12 20V4M6 20v-6"/>',report:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',folder:'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',components:'<path d="m12 2 3 3-3 3-3-3zM19 9l3 3-3 3-3-3zM5 9l3 3-3 3-3-3zM12 16l3 3-3 3-3-3z"/>',form:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 17h5"/>',table:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>',layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',settings:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',star:'<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',dollar:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',success:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m22 4-10 10.01-3-3"/>',warning:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',error:'<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',theme:'<circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20z" fill="currentColor"/>',github:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2"/>'},Le=new Map;function Sr(n){return`<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`}const k={get(n){if(!n)return"";const e=String(n).trim();return e.startsWith("<")?e:Le.has(e)?Le.get(e):et[e]?Sr(et[e]):""},has(n){return Le.has(n)||n in et},register(n,e){Le.set(n,e.trim().startsWith("<svg")?e:Sr(e))},names(){return[...new Set([...Object.keys(et),...Le.keys()])].sort()}},Nn=k.get;function ee(n){return(e={})=>{const t={...n.defaultVariants};Object.entries(e).forEach(([i,s])=>{s!=null&&i!=="class"&&(t[i]=s)});const r=[n.base];return Object.entries(n.variants??{}).forEach(([i,s])=>{const o=t[i];o!==void 0&&r.push(s[String(o)])}),(n.compoundVariants??[]).forEach(({class:i,...s})=>{Object.entries(s).every(([a,l])=>Array.isArray(l)?l.map(String).includes(String(t[a])):String(t[a])===String(l))&&r.push(i)}),r.push(e.class),Je(...r)}}const Dn=ee({base:"nx-panel",variants:{region:{standalone:"standalone",north:"region region-north",south:"region region-south",east:"region region-east",west:"region region-west",center:"region region-center"},collapsed:{true:"collapsed",false:""},bordered:{true:"bordered",false:""}}}),Re=n=>n==null||n===""?null:typeof n=="number"||/^\d+(\.\d+)?$/.test(String(n))?`${n}px`:String(n);class Ar extends P{static get observedAttributes(){return["title","icon","collapsible","collapsed","closable","resizable","min-width","max-width","min-height","max-height","width","height","region","body-padding","border"]}initializeState(){this[T].set("collapsed",null),this[T].set("resizing",!1),this[T].set("width",null),this[T].set("height",null)}constructor(){super(),this.attachShadow({mode:"open"})}isCollapsed(){return this.getState("collapsed",null)??!!this.getProp("collapsed",!1)}render(){const e=this.getProp("title"),t=this.getProp("icon"),r=this.getProp("collapsible",!1),i=this.isCollapsed(),s=this.getProp("closable",!1),o=this.getProp("region"),a=o==="west"||o==="east";this.applyHostSize(i&&a);const l=a?o==="west"!==i?"chevron-left":"chevron-right":i?"chevron-right":"chevron-down";return g("div",{part:"container",class:Dn({region:o??"standalone",collapsed:i,bordered:this.getProp("border",!0)}),children:[(e||t||r||s)&&g("div",{class:"nx-panel-header",part:"header",children:[t&&c("span",{class:"nx-panel-icon",part:"icon",html:k.get(t)}),c("h3",{class:"nx-panel-title",part:"title",children:e??""}),g("div",{class:"nx-panel-tools",part:"tools",children:[c("slot",{name:"tools"}),r&&c("button",{class:"nx-panel-tool mirror",part:"toggle","aria-label":this.t(i?"panel.expand":"panel.collapse"),"aria-expanded":String(!i),html:k.get(l),onClick:()=>this.toggle()}),s&&c("button",{class:"nx-panel-tool",part:"close","aria-label":this.t("panel.close"),html:k.get("close"),onClick:()=>this.close()})]})]}),c("div",{class:"nx-panel-body",part:"body",children:c("slot",{})}),c("slot",{name:"footer"}),this.getProp("resizable",!1)&&c("div",{class:"nx-panel-resize-handle",part:"resize",onMouseDown:d=>this.startResize(d)})]})}applyHostSize(e){const t=e?"3rem":Re(this.getState("width")||this.getProp("width")),r=Re(this.getState("height")||this.getProp("height"));this.style.width=t??"",this.style.height=r??"",this.style.minWidth=e?"":Re(this.getProp("min-width"))??"",this.style.maxWidth=e?"":Re(this.getProp("max-width"))??""}styles(){const e=this.getProp("body-padding",!0),t=e===!0?"1rem":e===!1?"0":Re(e);return`
      ${fe}

      :host {
        display: flex;
        flex-direction: column;
        position: relative;
        min-width: 0;
        min-height: 0;
        transition: width var(--transition-duration) var(--transition-easing);
      }

      .nx-panel {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        background: var(--color-surface);
        color: var(--color-text);
        overflow: hidden;
      }

      .standalone.bordered {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
      }

      .region-north.bordered { border-bottom: 1px solid var(--color-border); }
      .region-south.bordered { border-top: 1px solid var(--color-border); }
      .region-west.bordered { border-inline-end: 1px solid var(--color-border); }
      .region-east.bordered { border-inline-start: 1px solid var(--color-border); }
      .region-center { background: var(--color-background); }

      /* Header */
      .nx-panel-header {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-height: 3rem;
        padding-inline: 1rem 0.5rem;
        border-bottom: 1px solid var(--color-border);
        flex-shrink: 0;
      }

      .nx-panel-icon {
        display: inline-flex;
        font-size: 1rem;
        color: var(--color-text-secondary);
      }

      .nx-panel-title {
        flex: 1;
        margin: 0;
        font-size: 0.875rem;
        font-weight: 600;
        letter-spacing: -0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .nx-panel-tools {
        display: flex;
        align-items: center;
        gap: 0.125rem;
      }

      .nx-panel-tool {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        padding: 0;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text-secondary);
        font-size: 1rem;
        cursor: pointer;
        transition: background var(--transition-duration), color var(--transition-duration);
      }

      .nx-panel-tool:hover {
        background: var(--color-accent);
        color: var(--color-text);
      }

      /* Body */
      .nx-panel-body {
        flex: 1;
        min-height: 0;
        padding: ${t};
        overflow: auto;
      }

      .collapsed .nx-panel-body,
      .collapsed ::slotted([slot="footer"]) {
        display: none;
      }

      .collapsed.region-west .nx-panel-header,
      .collapsed.region-east .nx-panel-header {
        padding: 0.5rem 0;
        justify-content: center;
        border-bottom: none;
      }

      .collapsed.region-west .nx-panel-title,
      .collapsed.region-east .nx-panel-title,
      .collapsed.region-west .nx-panel-icon,
      .collapsed.region-east .nx-panel-icon {
        display: none;
      }

      /* Resize handle */
      .nx-panel-resize-handle {
        position: absolute;
        z-index: 10;
        background: transparent;
        transition: background var(--transition-duration);
      }

      .region-east .nx-panel-resize-handle,
      .region-west .nx-panel-resize-handle {
        top: 0;
        bottom: 0;
        width: 4px;
        cursor: ew-resize;
      }

      .region-east .nx-panel-resize-handle { inset-inline-start: -2px; }
      .region-west .nx-panel-resize-handle { inset-inline-end: -2px; }

      .region-north .nx-panel-resize-handle,
      .region-south .nx-panel-resize-handle {
        left: 0;
        right: 0;
        height: 4px;
        cursor: ns-resize;
      }

      .region-north .nx-panel-resize-handle { bottom: -2px; }
      .region-south .nx-panel-resize-handle { top: -2px; }

      .nx-panel-resize-handle:hover,
      .nx-panel-resize-handle.resizing {
        background: var(--color-ring);
      }
    `}startResize(e){e.preventDefault();const t=e.currentTarget,r=this.getProp("region"),i=e.clientX,s=e.clientY,o=this.getBoundingClientRect(),a=(h,u)=>parseInt(String(this.getProp(h,u)))||u,l=h=>{if(r==="east"||r==="west"){const u=r==="west"?h.clientX-i:i-h.clientX;this.style.width=`${Math.max(a("min-width",100),Math.min(a("max-width",9999),o.width+u))}px`}else{const u=r==="north"?h.clientY-s:s-h.clientY;this.style.height=`${Math.max(a("min-height",100),Math.min(a("max-height",9999),o.height+u))}px`}},d=()=>{t.classList.remove("resizing"),document.removeEventListener("mousemove",l),document.removeEventListener("mouseup",d),document.body.style.userSelect="",this[T].set("width",this.style.width||null),this[T].set("height",this.style.height||null),this.emit("resize",{width:this.style.width,height:this.style.height})};t.classList.add("resizing"),document.body.style.userSelect="none",document.addEventListener("mousemove",l),document.addEventListener("mouseup",d)}toggle(){const e=!this.isCollapsed();this.setState("collapsed",e),this.emit("toggle",{collapsed:e}),this.emit(e?"collapse":"expand")}close(){this.emit("close")&&this.remove()}collapse(){this.isCollapsed()||this.toggle()}expand(){this.isCollapsed()&&this.toggle()}setTitle(e){this.setAttribute("title",e)}getRegion(){return this.getProp("region",null)}}C("nx-panel",Ar);class tt{memory=new Map;listeners=new Map;storageKind;prefix;constructor(e={}){this.storageKind=e.storage??"local",this.prefix=e.prefix??"nx-state:"}backend(){try{return(this.storageKind==="session"?globalThis.sessionStorage:globalThis.localStorage)??null}catch{return null}}get(e,t){let r;try{r=this.backend()?.getItem(this.prefix+e)}catch{r=void 0}if(r??=this.memory.get(e),r==null)return t;try{return JSON.parse(r)}catch{return t}}set(e,t){if(t===void 0)return this.remove(e),!0;const r=JSON.stringify(t);this.memory.set(e,r);let i=!1;try{const s=this.backend();s&&(s.setItem(this.prefix+e,r),i=!0)}catch{}return this.notify(e,t),i}remove(e){this.memory.delete(e);try{this.backend()?.removeItem(this.prefix+e)}catch{}this.notify(e,void 0)}clear(){const e=new Set(this.memory.keys());try{const t=this.backend();if(t)for(let r=t.length-1;r>=0;r--){const i=t.key(r);i?.startsWith(this.prefix)&&e.add(i.slice(this.prefix.length))}}catch{}e.forEach(t=>this.remove(t))}on(e,t){return this.listeners.has(e)||this.listeners.set(e,new Set),this.listeners.get(e).add(t),()=>this.listeners.get(e)?.delete(t)}notify(e,t){this.listeners.get(e)?.forEach(r=>{try{r(t,e)}catch(i){console.error(i)}})}}const Cr=new tt,Er=new tt({prefix:""}),q="data-nx-generated";class Pr extends P{static get observedAttributes(){return["orientation","state-key"]}weights=[];restore=new Map;initial=[];observer=null;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}vertical(){return this.getProp("orientation","horizontal")==="vertical"}panes(){return Array.from(this.children).filter(e=>!e.hasAttribute(q))}gutters(){return Array.from(this.children).filter(e=>e.hasAttribute(q))}minSize(e){const t=Number(e.getAttribute("min-size"));return Number.isFinite(t)&&e.hasAttribute("min-size")?t:48}getSizes(){const e=this.weights.reduce((t,r)=>t+r,0)||1;return this.weights.map(t=>Math.round(t/e*1e3)/10)}setSizes(e){const t=this.panes();e.length!==t.length||e.some(r=>!(r>=0))||(this.weights=e.slice(),this.apply())}afterConnect(){this.sync(),this.observer?.disconnect(),this.observer=new MutationObserver(()=>this.sync()),this.observer.observe(this,{childList:!0})}cleanup(){this.observer?.disconnect(),this.observer=null}onAttributeChange(){this.isConnected&&this.sync()}sync(){const e=this.panes();if(this.gutters().forEach(r=>{const i=r.previousElementSibling,s=r.nextElementSibling;(!i||!s||i.hasAttribute(q)||s.hasAttribute(q))&&r.remove()}),e.slice(1).forEach(r=>{r.previousElementSibling?.hasAttribute(q)||this.insertBefore(this.createGutter(),r)}),this.weights.length!==e.length){const r=this.load();if(r&&r.length===e.length)this.weights=r;else{const i=e.map(l=>Number(l.getAttribute("size"))),s=e.filter((l,d)=>!(i[d]>0)).length,o=i.reduce((l,d)=>l+(d>0?d:0),0),a=s?Math.max(0,100-o)/s:0;this.weights=i.map(l=>l>0?l:a||1),this.initial=this.weights.slice()}this.initial.length||(this.initial=this.weights.slice())}this.apply()}createGutter(){const e=document.createElement("div");return e.setAttribute(q,""),e.setAttribute("role","separator"),e.setAttribute("tabindex","0"),e.className="nx-gutter",e}apply(){const e=this.panes(),t=this.vertical();this.setAttribute("data-orientation",t?"vertical":"horizontal");const r=this.weights.reduce((o,a)=>o+a,0)||1,i=Math.max(0,e.length-1);e.forEach((o,a)=>{o.style.flex=`0 0 calc((100% - ${i} * var(--nx-gutter, 0.5rem)) * ${(this.weights[a]??1)/r})`,o.style.boxSizing="border-box",o.style.minWidth=t?"":`${this.minSize(o)}px`,o.style.minHeight=t?`${this.minSize(o)}px`:""});const s=this.getSizes();this.gutters().forEach((o,a)=>{const l=e[a];l&&(o.setAttribute("aria-orientation",t?"horizontal":"vertical"),o.setAttribute("aria-valuenow",String(Math.round(s[a]))),o.setAttribute("aria-valuemin",String(Math.round(this.limits(a).min))),o.setAttribute("aria-valuemax",String(Math.round(this.limits(a).max))),l.id||(l.id=`nx-pane-${Math.random().toString(36).slice(2,8)}`),o.setAttribute("aria-controls",l.id),o.setAttribute("aria-label",this.t("splitter.resize")))})}limits(e){const t=this.panes(),r=this.available()||1,i=this.weights[e]+this.weights[e+1],s=this.weights.reduce((h,u)=>h+u,0)||1,o=h=>h/r*s,a=o(this.minSize(t[e])),l=o(this.minSize(t[e+1])),d=h=>h/s*100;return{min:d(Math.min(a,i)),max:d(Math.max(i-l,0))}}available(){const e=this.getBoundingClientRect(),t=this.vertical()?e.height:e.width,r=this.gutters().reduce((i,s)=>i+(this.vertical()?s.getBoundingClientRect().height:s.getBoundingClientRect().width),0);return Math.max(0,t-r)}move(e,t){const r=this.weights.reduce((d,h)=>d+h,0)||1,i=this.weights[e]+this.weights[e+1],{min:s,max:o}=this.limits(e),a=this.weights[e]/r*100,l=Math.min(o,Math.max(s,a+t));this.weights[e]=l/100*r,this.weights[e+1]=i-this.weights[e],this.apply()}finish(){this.save(),this.emit("resize",{sizes:this.getSizes()})}onKey(e,t){const r=this.vertical(),i=e.shiftKey?10:2;let s=0;if(r?s=e.key==="ArrowDown"?i:e.key==="ArrowUp"?-i:0:s=G(e.key,this)*i,!s&&e.key!=="Home"&&e.key!=="End"&&e.key!=="Enter")return;e.preventDefault();const{min:o,max:a}=this.limits(t),l=this.weights.reduce((h,u)=>h+u,0)||1,d=this.weights[t]/l*100;if(e.key==="Home")this.move(t,o-d);else if(e.key==="End")this.move(t,a-d);else if(e.key==="Enter")if(d<=o+.5){const h=this.initial.reduce((m,f)=>m+f,0)||1,u=this.restore.get(t)??(this.initial[t]??this.weights[t])/h*100;this.move(t,u-d),this.restore.delete(t)}else this.restore.set(t,d),this.move(t,o-d);else this.move(t,s);this.finish()}onPointerDown(e,t,r){if(e.button!==0)return;const i=this.vertical(),s=!i&&St(this)?-1:1,o=this.available()||1;let a=i?e.clientY:e.clientX;e.preventDefault(),t.setPointerCapture?.(e.pointerId),t.setAttribute("data-dragging","");const l=h=>{const u=i?h.clientY:h.clientX;this.move(r,(u-a)*s/o*100),a=u},d=()=>{t.removeAttribute("data-dragging"),t.removeEventListener("pointermove",l),t.removeEventListener("pointerup",d),t.removeEventListener("pointercancel",d),this.finish()};t.addEventListener("pointermove",l),t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d)}afterRender(){this.on(this,"keydown",e=>{const t=e.target.closest?.(`[${q}]`);t?.parentElement===this&&this.onKey(e,this.gutters().indexOf(t))}),this.on(this,"pointerdown",e=>{const t=e.target.closest?.(`[${q}]`);t?.parentElement===this&&this.onPointerDown(e,t,this.gutters().indexOf(t))}),this.on(this,"dblclick",e=>{e.target.closest?.(`[${q}]`)?.parentElement===this&&(this.weights=[],this.initial=[],this.sync(),this.finish())})}storageKey(){const e=this.getProp("state-key");return e?`nx-splitter:${e}`:null}load(){const e=this.storageKey();if(!e)return null;try{const t=Er.get(e,null);return Array.isArray(t)&&t.every(r=>typeof r=="number"&&r>=0)?t:null}catch{return null}}save(){const e=this.storageKey();e&&Er.set(e,this.weights)}render(){return c("slot",{})}styles(){return`
      :host { display: flex; flex-direction: row; min-width: 0; min-height: 0; --nx-gutter: 0.5rem; }
      :host([data-orientation="vertical"]) { flex-direction: column; }

      ::slotted(:not([${q}])) { overflow: auto; min-width: 0; min-height: 0; }

      ::slotted([${q}]) {
        position: relative;
        flex: 0 0 auto;
        width: var(--nx-gutter);
        background: transparent;
        touch-action: none;
        cursor: col-resize;
        outline: none;
      }

      :host([data-orientation="vertical"]) ::slotted([${q}]) { width: auto; height: var(--nx-gutter); cursor: row-resize; }

      /* A thin line, thicker while hovered, focused or dragged */
      ::slotted([${q}])::after {
        content: '';
        position: absolute;
        inset-block: 0;
        inset-inline-start: calc(50% - 0.5px);
        width: 1px;
        background: var(--color-border);
        transition: background-color var(--transition-duration), width var(--transition-duration);
      }

      :host([data-orientation="vertical"]) ::slotted([${q}])::after { inset-block: calc(50% - 0.5px) auto; inset-inline: 0; width: auto; height: 1px; }

      ::slotted([${q}]:hover)::after,
      ::slotted([${q}]:focus-visible)::after,
      ::slotted([${q}][data-dragging])::after { background: var(--color-ring); width: 3px; inset-inline-start: calc(50% - 1.5px); }

      :host([data-orientation="vertical"]) ::slotted([${q}]:hover)::after,
      :host([data-orientation="vertical"]) ::slotted([${q}]:focus-visible)::after,
      :host([data-orientation="vertical"]) ::slotted([${q}][data-dragging])::after { width: auto; height: 3px; inset-block: calc(50% - 1.5px) auto; inset-inline-start: 0; }
    `}}C("nx-splitter",Pr);class $r extends P{static get observedAttributes(){return["layout","breakpoint"]}initializeState(){this[T].set("regions",new Map)}constructor(){super(),this.attachShadow({mode:"open"})}render(){let e=this.getProp("layout","border");return["border","card","fit"].includes(e)||(e="border"),g("div",{class:["nx-viewport",`nx-viewport-${e}`],part:"container",children:[e==="border"&&this.renderBorderLayout(),e==="card"&&c("div",{class:"nx-card-container",children:c("slot",{})}),e==="fit"&&c("div",{class:"nx-fit-container",children:c("slot",{})})]})}renderBorderLayout(){const e=()=>this.closeRegions();return g(xe,{children:[c("div",{class:"nx-region-backdrop",part:"backdrop",onClick:()=>this.closeRegions()}),c("div",{class:"nx-region-north",part:"north",children:c("slot",{name:"north"})}),g("div",{class:"nx-region-center-container",children:[c("div",{class:"nx-region-west",part:"west",onSelect:e,children:c("slot",{name:"west"})}),g("div",{class:"nx-region-center",part:"center",children:[c("slot",{name:"center"}),c("slot",{})]}),c("div",{class:"nx-region-east",part:"east",onSelect:e,children:c("slot",{name:"east"})})]}),c("div",{class:"nx-region-south",part:"south",children:c("slot",{name:"south"})})]})}styles(){return`
      ${Ge}

      :host {
        display: block;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: var(--color-background);
        color: var(--color-text);
      }

      .nx-viewport {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
      }

      /* Border Layout */
      .nx-viewport-border {
        overflow: hidden;
      }

      .nx-region-north,
      .nx-region-south {
        flex-shrink: 0;
      }

      .nx-region-center-container {
        flex: 1;
        display: flex;
        min-height: 0;
        overflow: hidden;
      }

      .nx-region-west,
      .nx-region-east {
        flex-shrink: 0;
        display: flex;
        min-height: 0;
      }

      .nx-region-west ::slotted(*),
      .nx-region-east ::slotted(*) {
        height: 100%;
      }

      .nx-region-center {
        flex: 1;
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: auto;
      }

      .nx-region-center ::slotted(*) {
        flex: 1;
        min-height: 0;
      }

      /* Narrow screens: side regions become off-canvas drawers (see toggleRegion) */
      .nx-region-backdrop { display: none; }

      @media (max-width: ${this.getProp("breakpoint",768)}px) {
        .nx-region-west,
        .nx-region-east {
          position: fixed;
          top: 0;
          bottom: 0;
          z-index: 60;
          max-width: 85vw;
          background: var(--color-surface);
          box-shadow: var(--shadow-xl);
          visibility: hidden;
          transition: transform 250ms var(--transition-easing), visibility 0s linear 250ms;
        }

        .nx-region-west { inset-inline-start: 0; transform: translateX(calc(-100% * var(--nx-dir))); }
        .nx-region-east { inset-inline-end: 0; transform: translateX(calc(100% * var(--nx-dir))); }

        .nx-region-west.open,
        .nx-region-east.open {
          transform: none;
          visibility: visible;
          transition: transform 250ms var(--transition-easing), visibility 0s;
        }

        .nx-region-backdrop {
          display: block;
          position: fixed;
          inset: 0;
          z-index: 59;
          background: var(--backdrop-bg);
          opacity: 0;
          pointer-events: none;
          transition: opacity 250ms var(--transition-easing);
        }

        .nx-region-backdrop.open {
          opacity: 1;
          pointer-events: auto;
        }
      }

      /* Card Layout */
      .nx-card-container {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        padding: 1rem;
        overflow: auto;
      }

      /* Fit Layout */
      .nx-fit-container {
        width: 100%;
        height: 100%;
        position: relative;
      }

      .nx-fit-container ::slotted(*) {
        position: absolute;
        inset: 0;
      }
    `}afterRender(){this.setupRegions(),this.on(document,"keydown",e=>{e.key==="Escape"&&this.closeRegions()})}isNarrow(){return window.matchMedia(`(max-width: ${this.getProp("breakpoint",768)}px)`).matches}toggleRegion(e="west",t){if(!this.isNarrow()){this.getRegion(e)[0]?.toggle?.();return}const r=this.$(`.nx-region-${e}`),i=t??!r?.classList.contains("open");this.closeRegions(),i&&(r?.classList.add("open"),this.$(".nx-region-backdrop")?.classList.add("open"))}closeRegions(){this.$$(".open").forEach(e=>e.classList.remove("open"))}setupRegions(){(this.shadowRoot?.querySelectorAll("slot")||[]).forEach(t=>{const r=t.getAttribute("name")||"default";(t.assignedElements?.()||[]).forEach(s=>{if(s.hasAttribute("region")){const o=s.getAttribute("region");o&&o!==r&&s.setAttribute("slot",o)}})})}addRegion(e,t){t.setAttribute("slot",e),this.appendChild(t)}removeRegion(e){(this.shadowRoot?.querySelector(`slot[name="${e}"]`)?.assignedElements?.()||[]).forEach(i=>{i.remove()})}getRegion(e){return this.shadowRoot?.querySelector(`slot[name="${e}"]`)?.assignedElements?.()||[]}}class zr extends P{static get observedAttributes(){return["region","title","collapsible","collapsed","split","size"]}initializeState(){this[T].set("collapsed",!1)}constructor(){super(),this.attachShadow({mode:"open"})}render(){const e=this.getProp("title"),t=this.getState("collapsed",!1);return g("div",{class:["nx-region",{collapsed:t}],part:"container",children:[e&&g("div",{class:"nx-region-header",part:"header",children:[c("h3",{class:"nx-region-title",part:"title",children:e}),this.getProp("collapsible",!1)&&c("button",{class:"nx-region-toggle",part:"toggle","aria-label":this.t("region.toggle"),"aria-expanded":String(!t),html:k.get("chevron-down"),onClick:()=>this.toggle()})]}),c("div",{class:"nx-region-body",part:"body",children:c("slot",{})})]})}styles(){return`
      :host { display: block; width: 100%; height: 100%; }

      .nx-region {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        background: var(--color-surface);
        color: var(--color-text);
      }

      .nx-region-header {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-height: 3rem;
        padding-inline: 1rem 0.5rem;
        border-bottom: 1px solid var(--color-border);
        flex-shrink: 0;
      }

      .nx-region-title { flex: 1; margin: 0; font-size: 0.875rem; font-weight: 600; }

      .nx-region-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        padding: 0;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text-secondary);
        cursor: pointer;
        transition: transform var(--transition-duration) var(--transition-easing);
      }

      .nx-region-toggle:hover { background: var(--color-accent); color: var(--color-text); }
      .collapsed .nx-region-toggle { transform: rotate(-90deg); }

      .nx-region-body { flex: 1; min-height: 0; overflow: auto; }
      .collapsed .nx-region-body { display: none; }
    `}toggle(){const e=!this.getState("collapsed",!1);this.setState("collapsed",e),this.emit("toggle",{collapsed:e})}collapse(){this.setState("collapsed",!0),this.emit("collapse")}expand(){this.setState("collapsed",!1),this.emit("expand")}}C("nx-viewport",$r),C("nx-region",zr);let On=0;class Mr extends P{static get observedAttributes(){return["multiple","collapsible"]}observer=null;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}sections(){return Array.from(this.children).filter(e=>e.tagName==="NX-ACCORDION-ITEM").map(e=>{e.hasAttribute("title")&&(e.setAttribute("label",e.getAttribute("title")),e.removeAttribute("title"));const t=e.slot.startsWith("item-")?e.slot.slice(5):e.id||`a${++On}`;e.slot!==`item-${t}`&&(e.slot=`item-${t}`);const r=i=>e.hasAttribute(i)&&e.getAttribute(i)!=="false";return{id:t,el:e,title:e.getAttribute("label")??"",disabled:r("disabled"),expanded:r("expanded")}})}static itemsAreChildren=!0;setItems(e){this.sections().forEach(t=>t.el.remove()),e.forEach(t=>{const r=document.createElement("nx-accordion-item");r.setAttribute("label",t.title),t.id&&(r.id=t.id),t.expanded&&r.setAttribute("expanded",""),t.disabled&&r.setAttribute("disabled",""),t.content&&(r.innerHTML=t.content),this.appendChild(r)}),this.scheduleUpdate()}afterConnect(){this.observer??=new MutationObserver(()=>this.scheduleUpdate()),this.observer.observe(this,{childList:!0,subtree:!0,attributeFilter:["expanded","label","title","disabled"]})}beforeDisconnect(){this.observer?.disconnect()}setExpanded(e,t){this.sections().find(r=>r.id===e)?.el.toggleAttribute("expanded",t),this.scheduleUpdate()}toggleItem(e){const t=this.sections().find(i=>i.id===e);if(!t)return;const r=t.expanded;r&&!this.getProp("collapsible",!0)||(!r&&!this.getProp("multiple",!1)&&this.sections().forEach(i=>i.el.removeAttribute("expanded")),this.setExpanded(e,!r),this.emit("toggle",{itemId:e,expanded:!r}))}onKeyDown(e){const t=Array.from(this.$$(".trigger:not(:disabled)")),r=t.indexOf(e.target);if(r<0)return;const i={ArrowDown:r+1,ArrowUp:r-1,Home:0,End:t.length-1}[e.key];i!==void 0&&(e.preventDefault(),t[(i+t.length)%t.length].focus())}render(){return c("div",{class:"accordion",part:"container",onKeyDown:e=>this.onKeyDown(e),children:this.sections().map(e=>{const t=e.id,r=e.expanded;return g("div",{class:["item",{open:r,disabled:e.disabled}],part:"item",children:[c("h3",{class:"heading",children:g("button",{class:"trigger",part:"header",id:`h-${t}`,"aria-expanded":String(r),"aria-controls":`c-${t}`,disabled:!!e.disabled,onClick:()=>this.toggleItem(t),children:[c("span",{class:"title",children:e.title}),c("span",{class:"chevron",html:k.get("chevron-down")})]})}),c("div",{class:"panel",part:"content",id:`c-${t}`,role:"region","aria-labelledby":`h-${t}`,hidden:!r,children:c("div",{class:"body",part:"body",children:c("slot",{name:`item-${t}`})})})]})})})}styles(){return`
      :host { display: block; }

      .item { border-bottom: 1px solid var(--color-border); }
      .item.disabled { opacity: 0.5; }

      .heading { margin: 0; font: inherit; }

      .trigger {
        display: flex;
        align-items: center;
        gap: 1rem;
        width: 100%;
        padding: 1rem 0;
        border: none;
        background: transparent;
        font-size: 0.875rem;
        font-weight: 500;
        text-align: start;
        cursor: pointer;
      }

      .trigger:hover:not(:disabled) .title { text-decoration: underline; text-underline-offset: 4px; }
      .trigger:disabled { cursor: not-allowed; }
      .trigger:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; border-radius: var(--radius-sm); }

      .title { flex: 1; }

      .chevron {
        display: inline-flex;
        color: var(--color-text-secondary);
        transition: transform 200ms var(--transition-easing);
      }

      .open .chevron { transform: rotate(180deg); }

      .panel[hidden] { display: none; }
      .open .panel { animation: open 200ms var(--transition-easing); }
      @keyframes open { from { opacity: 0; transform: translateY(-4px); } }

      .body {
        padding-bottom: 1rem;
        font-size: 0.875rem;
        color: var(--color-text-secondary);
      }
    `}expand(e){this.getProp("multiple",!1)||this.sections().forEach(t=>t.el.removeAttribute("expanded")),this.setExpanded(e,!0)}collapse(e){this.setExpanded(e,!1)}expandAll(){this.sections().forEach(e=>e.el.setAttribute("expanded","")),this.scheduleUpdate()}collapseAll(){this.sections().forEach(e=>e.el.removeAttribute("expanded")),this.scheduleUpdate()}}class Tr extends HTMLElement{connectedCallback(){this.style.display=this.style.display||"block"}}C("nx-accordion",Mr),C("nx-accordion-item",Tr);const Ln=ee({base:"badge",variants:{variant:{default:"default",secondary:"secondary",outline:"outline",destructive:"destructive",success:"success",warning:"warning",info:"info"}},defaultVariants:{variant:"default"}});class Nr extends P{static get observedAttributes(){return["variant","icon","removable"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}render(){const e=this.getProp("icon");return g("span",{part:"badge",class:Ln({variant:this.getProp("variant")}),children:[e&&c("span",{class:"icon",html:k.get(e)}),c("slot",{}),this.getProp("removable",!1)&&c("button",{class:"remove","aria-label":this.t("remove"),html:k.get("close"),onClick:()=>this.emit("remove")})]})}styles(){return`
      :host { display: inline-flex; vertical-align: middle; }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        height: 1.375rem;
        padding: 0 0.5rem;
        border: 1px solid transparent;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
      }

      .default { background: var(--color-primary); color: var(--color-primary-foreground); }
      .secondary { background: var(--color-secondary); color: var(--color-secondary-foreground); }
      .outline { border-color: var(--color-border); color: var(--color-text); }
      .destructive { background: color-mix(in srgb, var(--color-error) 14%, transparent); color: var(--color-error-text); }
      .success { background: color-mix(in srgb, var(--color-success) 14%, transparent); color: var(--color-success-text); }
      .warning { background: color-mix(in srgb, var(--color-warning) 16%, transparent); color: var(--color-warning-text); }
      .info { background: color-mix(in srgb, var(--color-info) 14%, transparent); color: var(--color-info-text); }

      .icon { display: inline-flex; font-size: 0.875rem; margin-inline-start: -0.125rem; }

      .remove {
        display: inline-flex;
        margin: 0 -0.25rem 0 0;
        padding: 0.125rem;
        border: none;
        border-radius: 9999px;
        background: transparent;
        color: inherit;
        opacity: 0.7;
        cursor: pointer;
      }

      .remove:hover { opacity: 1; background: color-mix(in srgb, currentColor 15%, transparent); }
    `}}C("nx-badge",Nr);class Dr extends P{static get observedAttributes(){return["separator"]}items=[];constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}setItems(e){this.items=e,this.scheduleUpdate()}navigate(e,t){const r=new CustomEvent("navigate",{detail:{href:t.href,item:t},bubbles:!0,composed:!0,cancelable:!0});this.dispatchEvent(r)||e.preventDefault()}render(){const e=this.getProp("separator","chevron-right"),t=k.has(e)?c("span",{class:"sep mirror",part:"separator","aria-hidden":"true",html:k.get(e)}):c("span",{class:"sep",part:"separator","aria-hidden":"true",children:e});return c("nav",{part:"container","aria-label":this.t("breadcrumb.label"),children:c("ol",{part:"list",children:this.items.map((r,i)=>{const s=i===this.items.length-1,o=[r.icon&&c("span",{class:"icon",html:k.get(r.icon)}),r.text];return g("li",{part:"item",children:[r.href&&!s?c("a",{part:"link",href:r.href,onClick:a=>this.navigate(a,r),children:o}):c("span",{part:"text",class:{current:s},"aria-current":s?"page":void 0,children:o}),!s&&t.cloneNode(!0)]})})})})}styles(){return`
      ${fe}

      :host { display: block; font-size: 0.875rem; }

      ol {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.375rem;
        margin: 0;
        padding: 0;
        list-style: none;
        color: var(--color-text-secondary);
      }

      li { display: inline-flex; align-items: center; gap: 0.375rem; }

      a, span[part="text"] { display: inline-flex; align-items: center; gap: 0.375rem; }

      a {
        color: inherit;
        text-decoration: none;
        border-radius: var(--radius-sm);
        transition: color var(--transition-duration);
      }

      a:hover { color: var(--color-text); }
      .current { color: var(--color-text); font-weight: 500; }
      .icon, .sep { display: inline-flex; font-size: 0.875rem; }
    `}}C("nx-breadcrumb",Dr);const Or={top:"bottom",bottom:"top",left:"right",right:"left"},ue=8;function oe(n,e,t="bottom-start",r=4){const i=e instanceof Element?e.getBoundingClientRect():"width"in e?e:new DOMRect(e.x,e.y,0,0),[s,o="center"]=t.split("-"),{innerWidth:a,innerHeight:l}=window,d=getComputedStyle(e instanceof Element?e:n).direction==="rtl",h=n.offsetWidth,u=n.offsetHeight,m=x=>{const A=x==="top"||x==="bottom";let S,E;if(A){E=x==="bottom"?i.bottom+r:i.top-u-r;const $=i.left,N=i.right-h;S=o==="center"?i.left+(i.width-h)/2:o==="start"!==d?$:N}else S=x==="right"?i.right+r:i.left-h-r,E=o==="start"?i.top:o==="end"?i.bottom-u:i.top+(i.height-u)/2;const M=A?E>=ue&&E+u<=l-ue:S>=ue&&S+h<=a-ue;return{x:S,y:E,fits:M}};let f=s,{x:v,y:w,fits:b}=m(s);if(!b){const x=m(Or[s]);x.fits&&({x:v,y:w}=x,f=Or[s])}return v=Math.max(ue,Math.min(v,a-h-ue)),w=Math.max(ue,Math.min(w,l-u-ue)),n.style.left=`${Math.round(v)}px`,n.style.top=`${Math.round(w)}px`,n.dataset.side=f,f}function we(n,e="manual"){n.hasAttribute("popover")||n.setAttribute("popover",e);try{n.showPopover?.()}catch{}}function zt(n){try{n.hidePopover?.()}catch{}}function Fe(n,e){if(!e)return;const t=e.offsetTop-n.clientTop,r=t+e.offsetHeight;t<n.scrollTop?n.scrollTop=t:r>n.scrollTop+n.clientHeight&&(n.scrollTop=r-n.clientHeight)}const me=[],Ie={push(n){this.remove(n),me.push(n)},remove(n){const e=me.indexOf(n);e>=0&&me.splice(e,1)},host(){for(let n=me.length-1;n>=0;n--){if(me[n].isConnected)return me[n];me.splice(n,1)}return document.body}},Mt=n=>n.items??n.submenu,Tt=n=>n.filter(e=>!!e).map(e=>e==="-"?{divider:!0}:e);class Lr extends P{items=[];options={};isOpen=!1;onDocPointer=e=>{!e.composedPath().includes(this)&&!e.composedPath().includes(this.options.returnFocus)&&this.close()};onWindowChange=()=>this.close();initializeState(){}constructor(){super(),this.attachShadow({mode:"open"})}open(e,t,r={}){this.items=Tt(e),this.options=r;const i=Ie.host();this.parentElement!==i&&i.appendChild(this),this.forceUpdate(),this.setAttribute("popover","manual");try{this.showPopover?.()}catch{}this.isOpen=!0,this.position(t,r.placement??"bottom-start"),setTimeout(()=>{document.addEventListener("pointerdown",this.onDocPointer,!0),window.addEventListener("resize",this.onWindowChange),window.addEventListener("blur",this.onWindowChange)}),r.focusFirst?this.focusItem(this.rootList(),0):this.rootList()?.focus({preventScroll:!0})}close(){if(!this.isOpen)return;this.isOpen=!1,document.removeEventListener("pointerdown",this.onDocPointer,!0),window.removeEventListener("resize",this.onWindowChange),window.removeEventListener("blur",this.onWindowChange);try{this.hidePopover?.()}catch{}this.remove();const{returnFocus:e,onClose:t}=this.options;e&&document.activeElement===document.body&&e.focus({preventScroll:!0}),t?.()}get opened(){return this.isOpen}rootList(){return this.$(".list")}position(e,t){oe(this,e,t)}render(){return this.renderList(this.items,"")}renderList(e,t){const r=e.some(i=>i.icon||i.checked!==void 0);return c("div",{class:["list",{sub:t}],part:t?"submenu":"menu",role:"menu",tabindex:-1,"data-parent":t,...t?{}:{onClick:i=>this.onClick(i),onPointerOver:i=>this.onPointerOver(i),onKeyDown:i=>this.onKeyDown(i)},children:e.map((i,s)=>{const o=t?`${t}.${s}`:String(s);if(i.divider)return c("div",{class:"divider",role:"separator"});if(i.heading)return c("div",{class:"heading",role:"presentation",children:i.heading});const a=Mt(i),l=i.checked!==void 0,d=l?i.checked?k.get("check"):"":k.get(i.icon);return g("div",{class:["item",{danger:i.danger}],part:"item",role:l?"menuitemcheckbox":"menuitem","data-path":o,tabindex:-1,"aria-checked":l?String(!!i.checked):void 0,"aria-disabled":i.disabled?"true":void 0,"aria-haspopup":a?"menu":void 0,"aria-expanded":a?"false":void 0,children:[r&&c("span",{class:"icon",html:d}),c("span",{class:"text",children:i.text??""}),i.shortcut&&c("span",{class:"shortcut",children:i.shortcut}),a&&c("span",{class:"chevron mirror",html:k.get("chevron-right")}),a&&this.renderList(Tt(a),o)]})})})}itemAt(e){let t=this.items,r=null;for(const i of e.split(".").map(Number)){if(r=t[i]??null,!r)return null;t=Tt(Mt(r)??[])}return r}itemsOf(e){return Array.from(e.children).filter(t=>t.classList.contains("item")&&t.getAttribute("aria-disabled")!=="true")}focusItem(e,t){if(!e)return;const r=this.itemsOf(e);r.length&&r[(t+r.length)%r.length].focus()}openSub(e,t=!1){e.parentElement?.querySelectorAll(":scope > .item.open").forEach(s=>s!==e&&this.closeSub(s));const r=e.querySelector(":scope > .list");if(!r)return;e.classList.add("open"),e.setAttribute("aria-expanded","true"),r.classList.remove("flip");const i=r.getBoundingClientRect();(i.right>window.innerWidth-8||i.left<8)&&r.classList.add("flip"),t&&this.focusItem(r,0)}closeSub(e){e.classList.remove("open"),e.setAttribute("aria-expanded","false"),e.querySelectorAll(".item.open").forEach(t=>this.closeSub(t))}activate(e){if(e.getAttribute("aria-disabled")==="true")return;const t=this.itemAt(e.dataset.path);if(t){if(Mt(t)){this.openSub(e,!0);return}this.close(),t.href&&(location.href=t.href),t.handler?.(t),t.action?.(),this.options.onSelect?.(t)}}onClick(e){const t=e.target.closest(".item");t&&this.activate(t)}onPointerOver(e){const t=e.target.closest(".item");t&&(t.getAttribute("aria-disabled")!=="true"&&t.focus({preventScroll:!0}),t.parentElement?.querySelectorAll(":scope > .item.open").forEach(r=>r!==t&&this.closeSub(r)),t.getAttribute("aria-haspopup")&&this.openSub(t))}onKeyDown(e){const t=e.key,r=this.shadow.activeElement,i=r?.classList.contains("list")?r:r?.parentElement;if(!i)return;const s=this.itemsOf(i),o=r?s.indexOf(r):-1;switch(t){case"ArrowDown":this.focusItem(i,o+1);break;case"ArrowUp":this.focusItem(i,o<0?-1:o-1);break;case"Home":this.focusItem(i,0);break;case"End":this.focusItem(i,-1);break;case"ArrowRight":case"ArrowLeft":{if(G(t,this)===1){r?.getAttribute("aria-haspopup")&&this.openSub(r,!0);break}const a=i.parentElement?.closest(".item");a&&(this.closeSub(a),a.focus());break}case"Enter":case" ":r?.classList.contains("item")&&this.activate(r);break;case"Escape":case"Tab":if(this.close(),t==="Tab")return;break;default:{if(t.length!==1)return;const a=l=>l.textContent.trim().toLowerCase().startsWith(t.toLowerCase());(s.find((l,d)=>d>o&&a(l))??s.find(a))?.focus()}}e.preventDefault()}styles(){return`
      ${fe}

      :host {
        position: fixed;
        inset: auto;
        margin: 0;
        padding: 0;
        border: none;
        background: transparent;
        overflow: visible;
        z-index: 2147482000;
        color: var(--color-text);
        font-family: var(--font-family);
        font-size: 0.875rem;
      }

      .list {
        min-width: 12rem;
        max-width: 20rem;
        padding: 0.25rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-surface);
        box-shadow: var(--shadow-lg);
        outline: none;
        animation: nx-menu-in 120ms var(--transition-easing);
      }

      @keyframes nx-menu-in {
        from { opacity: 0; transform: translateY(-4px) scale(0.98); }
      }

      .sub {
        position: absolute;
        top: -0.3125rem;
        inset-inline-start: calc(100% + 0.25rem);
        display: none;
      }

      .sub.flip {
        inset-inline-start: auto;
        inset-inline-end: calc(100% + 0.25rem);
      }

      .item.open > .sub { display: block; }

      .item {
        position: relative;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        height: 2rem;
        padding: 0 0.5rem;
        border-radius: var(--radius-sm);
        cursor: default;
        user-select: none;
        outline: none;
        white-space: nowrap;
      }

      .item:focus,
      .item.open {
        background: var(--color-accent);
      }

      .item[aria-disabled="true"] {
        opacity: 0.5;
        pointer-events: none;
      }

      .item.danger { color: var(--color-error-text); }
      .item.danger:focus { background: color-mix(in srgb, var(--color-error) 12%, transparent); }

      .icon {
        display: inline-flex;
        justify-content: center;
        width: 1rem;
        flex-shrink: 0;
        font-size: 1rem;
        color: var(--color-text-secondary);
      }

      .danger .icon { color: inherit; }

      .text {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .shortcut {
        margin-inline-start: 1rem;
        color: var(--color-text-secondary);
        font-size: 0.75rem;
        letter-spacing: 0.05em;
      }

      .chevron {
        display: inline-flex;
        margin-inline-end: -0.25rem;
        color: var(--color-text-secondary);
      }

      .divider {
        height: 1px;
        margin: 0.25rem -0.25rem;
        background: var(--color-border);
      }

      .heading {
        padding: 0.375rem 0.5rem;
        color: var(--color-text-secondary);
        font-size: 0.75rem;
        font-weight: 600;
      }
    `}}C("nx-menu-popup",Lr);function je(n,e,t={}){const r=document.createElement("nx-menu-popup"),i=e instanceof Event?{x:e.clientX,y:e.clientY}:e;return r.open(n,i,{returnFocus:e instanceof HTMLElement?e:document.activeElement,...t}),r}class Rr extends P{static get observedAttributes(){return["text","icon","variant","size","placement","disabled"]}items=[];popup=null;initializeState(){}constructor(){super(),this.attachShadow({mode:"open"})}setItems(e){this.items=e}getItems(){return this.items}render(){const e=this.getProp("text",""),t=this.getProp("icon",e?"":"more");return c("slot",{name:"trigger",children:c("nx-button",{part:"trigger",variant:this.getProp("variant","outline"),size:this.getProp("size","md"),icon:t||void 0,text:e||void 0,"aria-label":e?void 0:this.t("menu.open"),disabled:this.getProp("disabled",!1)})})}styles(){return":host { display: inline-flex; }"}trigger(){return this.querySelector(':scope > [slot="trigger"]')??this.$("nx-button")}afterRender(){const e=this.trigger();e&&(e.setAttribute("aria-haspopup","menu"),e.setAttribute("aria-expanded","false"),this.on(this,"click",t=>{t.composedPath().includes(e)&&this.toggle(!1)}),this.on(this,"keydown",t=>{const r=t.key;(r==="ArrowDown"||r==="Enter"||r===" ")&&t.composedPath().includes(e)&&(t.preventDefault(),this.open(!0))}))}get opened(){return!!this.popup?.opened}open(e=!1){if(this.opened||this.getProp("disabled",!1))return;const t=this.trigger()??this;t.setAttribute("aria-expanded","true"),this.popup=je(this.items,t,{placement:this.getProp("placement","bottom-start"),returnFocus:t,focusFirst:e,onSelect:r=>this.emit("select",{item:r}),onClose:()=>{t.setAttribute("aria-expanded","false"),this.popup=null,this.emit("close")}}),this.emit("open")}close(){this.popup?.close()}toggle(e=!1){this.opened?this.close():this.open(e)}cleanup(){this.close()}}C("nx-menu",Rr);const Rn=["name","value","formaction","formmethod","formenctype","formtarget","formnovalidate"];function Fr(n,e){const t=document.createElement("button");t.type="submit",t.hidden=!0,Rn.forEach(r=>{const i=e?.getAttribute(r);i!=null&&t.setAttribute(r,i)}),n.appendChild(t);try{n.requestSubmit(t)}finally{t.remove()}}let Fn=0,Ir=0;const jr=`
  .nx-tip {
    position: fixed;
    inset: auto;
    margin: 0;
    max-width: min(20rem, calc(100vw - 1rem));
    padding: 0.375rem 0.625rem;
    border: 0;
    border-radius: var(--radius-md);
    background: var(--color-primary);
    color: var(--color-primary-foreground);
    box-shadow: var(--shadow-md);
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.4;
    white-space: normal;
    pointer-events: none;
    overflow: visible;
  }

  .nx-tip:popover-open {
    animation: nx-tooltip-in 120ms var(--transition-easing);
  }

  @keyframes nx-tooltip-in {
    from { opacity: 0; transform: scale(0.96); }
  }
`;class Vr{timer=0;shown=!1;target;constructor(e,t){this.target=t,e.addEventListener("pointerover",()=>this.schedule()),e.addEventListener("pointerout",r=>{e.contains(r.relatedTarget)||this.hide()}),e.addEventListener("focusin",()=>{In()&&this.schedule(0)}),e.addEventListener("focusout",()=>this.hide()),e.addEventListener("pointerdown",()=>this.hide())}schedule(e){if(this.shown||!this.target.enabled())return;clearTimeout(this.timer);const t=e??(Date.now()-Ir<300?0:this.target.delay());this.timer=window.setTimeout(()=>this.show(),t)}show(){const e=this.target.anchor(),t=this.target.surface();!e||!t||!this.target.enabled()||(we(t),oe(t,e,this.target.placement(),6),this.shown=!0,document.addEventListener("keydown",this.onKey,!0),window.addEventListener("scroll",this.hideNow,!0))}hide(){if(clearTimeout(this.timer),!this.shown)return;this.shown=!1,Ir=Date.now();const e=this.target.surface();e&&zt(e),document.removeEventListener("keydown",this.onKey,!0),window.removeEventListener("scroll",this.hideNow,!0)}onKey=e=>{e.key==="Escape"&&this.hide()};hideNow=()=>this.hide()}function In(){let n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;return!!n?.matches(":focus-visible")}class qr extends P{static get observedAttributes(){return["content","placement","delay","disabled"]}bubble=null;ownBubble=!1;controller;initializeState(){}constructor(){super(),this.attachShadow({mode:"open"}),this.controller=new Vr(this,{anchor:()=>this.trigger,surface:()=>this.$(".nx-tip"),placement:()=>this.getProp("placement","top"),delay:()=>Number(this.getProp("delay",400)),enabled:()=>!this.getProp("disabled",!1)&&!!this.bubble&&(!!this.bubble.textContent?.trim()||!!this.bubble.children.length)})}get trigger(){return Array.from(this.children).find(e=>e.slot!=="tooltip"&&e.localName!=="script")??null}afterConnect(){this.ensureBubble()}beforeDisconnect(){this.hide()}onAttributeChange(e){e==="content"&&this.ensureBubble()}ensureBubble(){let e=this.querySelector(':scope > [slot="tooltip"]');e||(e=document.createElement("div"),e.slot="tooltip",e.setAttribute("data-nx-generated",""),this.ownBubble=!0,this.appendChild(e)),e.id||=`nx-tooltip-${++Fn}`,e.setAttribute("role","tooltip");const t=this.getProp("content");(this.ownBubble||t&&!e.children.length)&&(e.textContent=t??""),this.bubble=e;const r=this.trigger;if(r){const i=new Set((r.getAttribute("aria-describedby")??"").split(/\s+/).filter(Boolean));i.add(e.id),r.setAttribute("aria-describedby",Array.from(i).join(" "))}}show(){this.controller.show()}hide(){this.controller.hide()}render(){return g(xe,{children:[c("slot",{}),c("div",{class:"nx-tip",part:"tooltip",popover:"manual",children:c("slot",{name:"tooltip"})})]})}styles(){return`
      :host { display: contents; }
      ${jr}
    `}}C("nx-tooltip",qr);const jn=ee({base:"nx-button",variants:{variant:{primary:"variant-primary",secondary:"variant-secondary",outline:"variant-outline",ghost:"variant-ghost",danger:"variant-danger",link:"variant-link"},size:{sm:"size-sm",md:"size-md",lg:"size-lg",icon:"icon-only"},iconOnly:{true:"icon-only",false:""},loading:{true:"loading",false:""},disabled:{true:"disabled",false:""}},defaultVariants:{variant:"primary",size:"md"}}),Vn='<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.22-8.56"/></svg>';class _r extends P{static formAssociated=!0;internals=null;static get observedAttributes(){return["text","type","variant","size","icon","icon-position","href","tooltip","disabled","loading","full-width","aria-label","tabindex","tooltip-placement"]}initializeState(){}constructor(){super(),this.attachShadow({mode:"open",delegatesFocus:!0}),this.addEventListener("click",e=>{(this.getProp("disabled",!1)||this.getProp("loading",!1))&&(e.stopImmediatePropagation(),e.preventDefault())},{capture:!0}),new Vr(this,{anchor:()=>this,surface:()=>this.$(".nx-tip"),placement:()=>this.getProp("tooltip-placement","top"),delay:()=>400,enabled:()=>!!this.getProp("tooltip")&&!this.menuPopup?.opened});try{this.internals=this.attachInternals()}catch{this.internals=null}this.addEventListener("click",e=>{const t=this.getProp("type","button"),r=this.form;e.defaultPrevented||!r||this.closest("nx-form")||(t==="submit"?Fr(r,this):t==="reset"&&r.reset())}),this.addEventListener("click",()=>{const e=this.getProp("menu");if(Array.isArray(e)){if(this.menuPopup?.opened){this.menuPopup.close();return}this.setAttribute("aria-expanded","true"),this.menuPopup=je(e,this,{returnFocus:this,onSelect:t=>this.emit("menu-select",{item:t}),onClose:()=>{this.setAttribute("aria-expanded","false"),this.menuPopup=null}})}})}menuPopup=null;render(){const e=this.getProp("variant","primary"),t=this.getProp("text",""),r=this.getProp("icon"),i=this.getProp("icon-position","left"),s=this.getProp("disabled",!1),o=this.getProp("loading",!1),a=this.getProp("href"),l=this.getProp("tooltip"),d=!!t||this.hasLabelContent(),h=this.getProp("aria-label")||(d?void 0:l||r),u=l&&h!==l?"tip":void 0,m=jn({variant:e,size:this.getProp("size","md"),iconOnly:!!r&&!d,loading:o,disabled:s}),f=o?c("span",{part:"spinner",class:"icon spinner","aria-hidden":"true",html:Vn}):r?c("span",{part:"icon",class:"icon",html:k.get(r)}):null,v=[i==="left"&&f,c("span",{part:"label",class:["label",{empty:!d}],children:c("slot",{children:t})}),i==="right"&&f,Array.isArray(this.getProp("menu"))&&c("span",{class:"icon caret","aria-hidden":"true",html:k.get("chevron-down")})],w={part:"button",class:m,"aria-label":h,"aria-describedby":u,"aria-busy":o?"true":void 0},b=a&&!s?c("a",{...w,href:a,children:v}):c("button",{...w,type:this.getProp("type","button"),disabled:s||o,children:v});return l?g(xe,{children:[b,c("div",{class:"nx-tip",part:"tooltip",id:"tip",role:"tooltip",popover:"manual",children:l})]}):b}hasLabelContent(){return Array.from(this.childNodes).some(e=>e.nodeType===Node.ELEMENT_NODE?!e.slot:!!e.textContent?.trim())}styles(){return`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      ${jr}

      /* Server-rendered, before JavaScript: an invisible native button posts the form */
      :host(:not(:defined)) { position: relative; }
      ::slotted([${Q}]) {
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        margin: 0 !important;
        opacity: 0 !important;
        cursor: pointer;
      }
      :host(:not(:defined):focus-within) .nx-button {
        box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring);
      }

      :host([full-width]) {
        display: flex;
        width: 100%;
      }

      .nx-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        width: 100%;
        height: 2.25rem;
        padding: 0 1rem;
        border: 1px solid transparent;
        border-radius: var(--radius-md);
        font-family: inherit;
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1;
        white-space: nowrap;
        text-decoration: none;
        cursor: pointer;
        user-select: none;
        transition: background-color var(--transition-duration) var(--transition-easing),
                    color var(--transition-duration) var(--transition-easing),
                    border-color var(--transition-duration) var(--transition-easing),
                    box-shadow var(--transition-duration) var(--transition-easing),
                    transform 80ms var(--transition-easing);
      }

      .nx-button:active:not(:disabled) {
        transform: scale(0.98);
      }

      .nx-button:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring);
      }

      /* Sizes */
      .size-sm { height: 2rem; padding: 0 0.75rem; font-size: 0.8125rem; border-radius: var(--radius-sm); }
      .size-lg { height: 2.75rem; padding: 0 1.5rem; font-size: 0.9375rem; }
      .icon-only { width: 2.25rem; padding: 0; }
      .size-sm.icon-only { width: 2rem; }
      .size-lg.icon-only { width: 2.75rem; }

      /* Variants */
      .variant-primary {
        background: var(--color-primary);
        color: var(--color-primary-foreground);
        box-shadow: var(--shadow-sm);
      }
      .variant-primary:hover:not(:disabled) { background: var(--color-primary-dark); }

      .variant-secondary {
        background: var(--color-secondary);
        color: var(--color-secondary-foreground);
      }
      .variant-secondary:hover:not(:disabled) { background: color-mix(in srgb, var(--color-secondary) 85%, var(--color-text)); }

      .variant-outline {
        background: var(--color-background);
        color: var(--color-text);
        border-color: var(--color-border);
        box-shadow: var(--shadow-sm);
      }
      .variant-outline:hover:not(:disabled) { background: var(--color-accent); }

      .variant-ghost {
        background: transparent;
        color: var(--color-text);
      }
      .variant-ghost:hover:not(:disabled) { background: var(--color-accent); }

      .variant-danger {
        background: color-mix(in srgb, var(--color-error) 72%, #000);
        color: #fff;
        box-shadow: var(--shadow-sm);
      }
      .variant-danger:hover:not(:disabled) { background: color-mix(in srgb, var(--color-error) 62%, #000); }

      .variant-link {
        height: auto;
        padding: 0;
        background: transparent;
        color: var(--color-text);
        text-decoration: underline;
        text-underline-offset: 4px;
      }

      /* States */
      .nx-button:disabled,
      .disabled {
        opacity: 0.5;
        cursor: not-allowed;
        box-shadow: none;
      }

      .loading {
        cursor: progress;
      }

      /* Content */
      .label.empty {
        display: none;
      }

      .icon {
        display: inline-flex;
        flex-shrink: 0;
        font-size: 1rem;
      }

      .icon :is(svg) {
        width: 1em;
        height: 1em;
      }

      .caret {
        margin-inline-end: -0.25rem;
        font-size: 0.875rem;
        opacity: 0.7;
      }

      .spinner {
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `}nativeStandIns(){const e=this.getProp("type","button"),t=this.$("button");if(e!=="submit"&&e!=="reset"||!t||!this.closest("form, nx-form[action]"))return[];const r=document.createElement("button");r.type=e,r.textContent=this.getProp("aria-label")||this.getProp("text")||this.textContent?.trim()||this.getProp("tooltip")||e;const i={};return["name","value","formaction","formmethod","formenctype","formtarget","formnovalidate"].forEach(s=>{const o=this.getAttribute(s);o!==null&&(i[s]=o)}),this.getProp("disabled",!1)&&(i.disabled=!0),[{original:t,fallback:r,attrs:i,mode:"overlay"}]}hydrateState(){this.querySelectorAll(`:scope > [${Q}]`).forEach(e=>e.remove())}get form(){return this.internals?.form??null}formDisabledCallback(e){this.toggleAttribute("disabled",e)}click(){!this.getProp("disabled",!1)&&!this.getProp("loading",!1)&&super.click()}setText(e){this.setAttribute("text",e)}setLoading(e){this.toggleAttribute("loading",e)}setDisabled(e){this.toggleAttribute("disabled",e)}}C("nx-button",_r);const Nt=6,qn=/^(https?:\/\/|mailto:)/i;function Br(n){const e=n.trim().replace(/[\u0000-\u001F\u007F\s]+/g,"");return qn.test(e)?e:null}const _n=[{re:/`([^`\n]+)`/,make:(n,e)=>Object.assign(e.createElement("code"),{textContent:n[1]})},{re:/!\[([^\]\n]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/,make:(n,e)=>e.createTextNode(n[1]?`[${n[1]}]`:"")},{re:/\[([^\]\n]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/,make:(n,e,t)=>{const r=Br(n[2]);if(!r)return e.createTextNode(n[1]);const i=e.createElement("a");return i.setAttribute("href",r),i.setAttribute("target","_blank"),i.setAttribute("rel","noopener noreferrer nofollow"),i.append(...t(n[1])),i}},{re:/\*\*([^*\n]+?)\*\*|__([^_\n]+?)__/,make:(n,e,t)=>Dt(e,"strong",t(n[1]??n[2]))},{re:/~~([^~\n]+?)~~/,make:(n,e,t)=>Dt(e,"del",t(n[1]))},{re:new RegExp("(?<![*\\w])\\*([^*\\s][^*\\n]*?)\\*(?![*\\w])|(?<![_\\w])_([^_\\s][^_\\n]*?)_(?![_\\w])"),make:(n,e,t)=>Dt(e,"em",t(n[1]??n[2]))}];function Dt(n,e,t){const r=n.createElement(e);return r.append(...t),r}function ge(n,e,t=0){const r=[];let i=n;const s=o=>t<4?ge(o,e,t+1):[e.createTextNode(o)];for(;i;){let o=null;for(const l of _n){const d=l.re.exec(i);d&&(!o||d.index<o.at)&&(o={at:d.index,m:d,rule:l})}if(!o){r.push(e.createTextNode(i));break}o.at>0&&r.push(e.createTextNode(i.slice(0,o.at)));const a=o.rule.make(o.m,e,s);r.push(a??e.createTextNode(o.m[0])),i=i.slice(o.at+o.m[0].length)}return r}function Bn(n,e){return n.split(`
`).flatMap((t,r)=>r?[e.createElement("br"),...ge(t,e)]:ge(t,e))}const Ur=/^\s{0,3}(`{3,}|~{3,})\s*([\w+#.-]*)[^\n]*$/,Kr=/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/,rt=/^\s{0,3}[-*+]\s+(.*)$/,ke=/^\s{0,3}(\d{1,9})[.)]\s+(.*)$/,it=/^\s{0,3}>\s?(.*)$/,Xr=/^\s{0,3}([-*_])(\s*\1){2,}\s*$/;function Ot(n){return n.trim().replace(/^\|/,"").replace(new RegExp("(?<!\\\\)\\|$"),"").split(new RegExp("(?<!\\\\)\\|")).map(e=>e.trim().replace(/\\\|/g,"|"))}function st(n,e={},t=0){const r=e.doc??document,i=r.createDocumentFragment(),s=n.replace(/\r\n?/g,`
`).split(`
`);let o=0;for(;o<s.length;){const a=s[o];if(!a.trim()){o++;continue}const l=Ur.exec(a);if(l){const f=l[1],v=[];for(o++;o<s.length&&!new RegExp(`^\\s{0,3}${f[0]}{${f.length},}\\s*$`).test(s[o]);)v.push(s[o++]);o++;const w=v.join(`
`),b=l[2]||"",x=r.createElement("div");x.className="md-code";const A=r.createElement("div");A.className="md-code-head";const S=r.createElement("span");S.className="md-lang",S.textContent=b,A.append(S);const E=e.codeActions?.(w,b);E&&A.append(E);const M=r.createElement("pre"),$=r.createElement("code");b&&($.className=`language-${b.replace(/[^\w+#.-]/g,"")}`),$.textContent=w,M.append($),x.append(A,M),i.append(x);continue}const d=Kr.exec(a);if(d){const f=r.createElement(`h${Math.min(6,d[1].length+2)}`);f.append(...ge(d[2],r)),i.append(f),o++;continue}if(Xr.test(a)){i.append(r.createElement("hr")),o++;continue}if(a.includes("|")&&s[o+1]?.includes("|")){const f=Ot(a),v=Ot(s[o+1]);if(v.length===f.length&&v.every(w=>/^:?-{3,}:?$/.test(w))){const w=r.createElement("div");w.className="md-table";const b=r.createElement("table"),x=b.createTHead().insertRow();for(const S of f){const E=r.createElement("th");E.scope="col",E.append(...ge(S,r)),x.append(E)}const A=b.createTBody();for(o+=2;o<s.length&&s[o].includes("|");){const S=Ot(s[o++]),E=A.insertRow();for(let M=0;M<f.length;M++)E.insertCell().append(...ge(S[M]??"",r))}w.append(b),i.append(w);continue}}if(rt.test(a)||ke.test(a)){const f=ke.test(a),v=r.createElement(f?"ol":"ul");if(f){const b=Number(ke.exec(a)[1]);b!==1&&v.setAttribute("start",String(b))}const w=a.length-a.trimStart().length;for(;o<s.length&&s[o].length-s[o].trimStart().length===w;){const b=(f?ke:rt).exec(s[o]);if(!b)break;const x=r.createElement("li");x.append(...ge(b[f?2:1],r)),v.append(x),o++;const A=s[o]?s[o].length-s[o].trimStart().length:0;if(t<Nt&&A>w&&(rt.test(s[o].trimStart())||ke.test(s[o].trimStart()))){const S=[];for(;o<s.length&&s[o].trim()&&s[o].length-s[o].trimStart().length>=A;)S.push(s[o++].slice(A));x.append(st(S.join(`
`),e,t+1))}}i.append(v);continue}if(t<Nt&&it.test(a)){const f=[];for(;o<s.length&&it.test(s[o]);)f.push(it.exec(s[o++])[1]);const v=r.createElement("blockquote");v.append(st(f.join(`
`),e,t+1)),i.append(v);continue}const h=[s[o++]],u=t<Nt;for(;o<s.length&&s[o].trim()&&!Ur.test(s[o])&&!Kr.test(s[o])&&!rt.test(s[o])&&!ke.test(s[o])&&!(u&&it.test(s[o]))&&!Xr.test(s[o]);)h.push(s[o++]);const m=r.createElement("p");m.append(...Bn(h.join(`
`),r)),i.append(m)}return i}let Un=0;const Kn=n=>typeof n=="object"&&n!==null&&(Symbol.asyncIterator in n||Symbol.iterator in n);class Hr extends P{static get observedAttributes(){return["placeholder","disabled","busy","suggestions","markdown","label","user-name","assistant-name","max-length"]}items=[];draft="";stick=!0;controller=null;dirty=new Set;frame=0;copiedTimer=0;announcement="";scrolled=0;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}getMessages(){return this.items.map(e=>({...e}))}setMessages(e){this.items=(e??[]).map(t=>this.prepare(t)),this.stick=!0,this.scheduleUpdate()}prepare(e){return{status:e.role==="assistant"?"done":void 0,...e,id:e.id??`m${++Un}`,content:String(e.content??"")}}addMessage(e){const t=this.prepare(e);return this.items.push(t),this.draw(),t}append(e,t){const r=this.items.find(i=>i.id===e);!r||!t||(r.content+=t,this.dirty.add(e),this.frame||(this.frame=requestAnimationFrame(()=>this.flush())))}updateMessage(e,t){const r=this.items.find(i=>i.id===e);r&&(Object.assign(r,t,{id:e}),this.draw())}clear(){this.abort(),this.items=[],this.stick=!0,this.draw()}isBusy(){return!!this.getProp("busy",!1)}abort(){this.controller?.abort()}async respond(e,t={}){this.abort();const r=this.controller=new AbortController,i=this.addMessage({id:t.id,role:"assistant",content:"",status:"streaming"}),s=i.id;this.setAttribute("busy",""),this.announce(this.t("chat.responding"));try{const o=e(r.signal),a=Kn(o)?o:await o;if(typeof a=="string")this.append(s,a);else for await(const l of a){if(r.signal.aborted)break;this.append(s,l)}this.settle(s,r.signal.aborted?"stopped":"done")}catch(o){r.signal.aborted?this.settle(s,"stopped"):(this.settle(s,"error",o instanceof Error?o.message:String(o)),this.dispatchEvent(new CustomEvent("error",{detail:{error:o},bubbles:!0,composed:!0})))}finally{this.controller===r&&(this.controller=null,this.removeAttribute("busy"))}return this.items.find(o=>o.id===s)??i}settle(e,t,r){this.flush(),this.updateMessage(e,{status:t,error:r}),this.announce(t==="done"?this.t("chat.complete"):t==="stopped"?this.t("chat.stopped"):this.t("chat.error"))}send(e){const t=e.trim();if(!t||this.getProp("disabled",!1)||this.isBusy())return!1;const r=this.addMessage({role:"user",content:t});if(!this.dispatchEvent(new CustomEvent("send",{detail:{text:t,message:r},bubbles:!0,composed:!0,cancelable:!0})))return this.items=this.items.filter(o=>o!==r),this.draw(),!1;this.draft="";const s=this.box();return s&&(s.value="",this.grow(s)),this.syncSend(),!0}box(){return this.$("textarea")}log(){return this.$(".log")}announce(e){this.announcement=e;const t=this.$(".announce");t&&(t.textContent=e)}grow(e){e.style.height="auto",e.style.height=`${Math.min(e.scrollHeight,168)}px`}syncSend(){const e=this.$(".send");e&&(e.disabled=!this.draft.trim()||!!this.getProp("disabled",!1))}nearBottom(){const e=this.log();return!e||e.scrollHeight-e.scrollTop-e.clientHeight<48}scrollToEnd(){const e=this.log();e&&(e.scrollTop=e.scrollHeight),this.$(".latest")?.setAttribute("hidden","")}flush(){this.frame&&cancelAnimationFrame(this.frame),this.frame=0;const e=this.stick=this.nearBottom();for(const t of this.dirty){const r=this.items.find(s=>s.id===t),i=this.nodeFor(t)?.querySelector(".body");r&&i&&(i.replaceChildren(...this.content(r)),this.nodeFor(t)?.classList.toggle("empty",!r.content))}this.dirty.clear(),e?this.scrollToEnd():this.$(".latest")?.removeAttribute("hidden")}nodeFor(e){return Array.from(this.shadow?.querySelectorAll(".msg")??[]).find(t=>t.dataset.id===e)??null}draw(){this.scheduleUpdate()}update(){const e=this.log();e&&(this.stick=this.nearBottom(),this.scrolled=e.scrollTop),super.update()}afterRender(){const e=this.box();e&&(e.value=this.draft,this.grow(e)),this.syncSend();const t=this.$(".announce");t&&this.announcement&&(t.textContent=this.announcement);const r=this.log();this.stick?this.scrollToEnd():r&&(r.scrollTop=this.scrolled,this.$(".latest")?.removeAttribute("hidden"))}content(e){return e.role==="assistant"&&!!this.getProp("markdown",!0)?Array.from(st(e.content,{codeActions:()=>this.copyCodeButton()}).childNodes):[document.createTextNode(e.content)]}copyCodeButton(){const e=document.createElement("button");return e.type="button",e.className="md-copy",e.setAttribute("data-copy-code",""),e.setAttribute("aria-label",this.t("chat.copyCode")),e.innerHTML=k.get("copy"),e}async copy(e,t){try{await navigator.clipboard.writeText(e)}catch{const r=document.createElement("textarea");r.value=e,r.style.cssText="position:fixed;opacity:0",document.body.appendChild(r),r.select();try{document.execCommand("copy")}finally{r.remove()}}t.classList.add("copied"),this.announce(this.t("chat.copied")),clearTimeout(this.copiedTimer),this.copiedTimer=setTimeout(()=>t.classList.remove("copied"),1500)}onClick(e){const t=e.target,r=t.closest("[data-copy-code]");if(r){const a=r.closest(".md-code")?.querySelector("pre code")?.textContent??"";this.copy(a,r);return}const i=t.closest("[data-action]"),s=i?this.items.find(a=>a.id===i.closest(".msg")?.dataset.id):void 0;if(i&&s){const a=i.dataset.action;a==="copy"?this.copy(s.content,i):a==="regenerate"?this.dispatchEvent(new CustomEvent("regenerate",{detail:{message:s},bubbles:!0,composed:!0})):a==="retry"&&this.dispatchEvent(new CustomEvent("retry",{detail:{message:s},bubbles:!0,composed:!0}));return}const o=t.closest("[data-suggestion]");if(o){const a=o.dataset.suggestion??"";this.dispatchEvent(new CustomEvent("suggestion",{detail:{text:a},bubbles:!0,composed:!0})),this.send(a)}}suggestions(){const e=this.getProp("suggestions","");return(Array.isArray(e)?e:String(e).split("|")).map(t=>String(t).trim()).filter(Boolean)}renderMessage(e,t){const r=e.role==="user"?this.getProp("user-name")||this.t("chat.you"):e.role==="assistant"?this.getProp("assistant-name")||this.t("chat.assistant"):"",i=e.status==="streaming",s=this.isBusy();return g("article",{class:["msg",e.role,e.status??"",{empty:!e.content}],"data-id":e.id,"aria-busy":i?"true":void 0,"aria-label":r||void 0,children:[e.role!=="system"&&c("div",{class:"avatar","aria-hidden":"true",children:e.role==="user"?r.slice(0,1).toUpperCase():c("span",{html:k.get("zap")})}),g("div",{class:"content",children:[r&&c("div",{class:"who",children:r}),c("div",{class:"body",part:"body",children:this.content(e)}),i&&!e.content&&g("div",{class:"typing","aria-hidden":"true",children:[c("i",{}),c("i",{}),c("i",{})]}),e.status==="error"&&g("div",{class:"error",role:"alert",children:[c("span",{children:e.error?`${this.t("chat.error")}: ${e.error}`:this.t("chat.error")}),c("button",{type:"button",class:"link","data-action":"retry",children:this.t("chat.retry")})]}),e.status==="stopped"&&c("div",{class:"note",children:this.t("chat.stopped")}),!i&&e.content&&e.role!=="system"&&g("div",{class:"actions",children:[c("button",{type:"button",class:"icon","data-action":"copy","aria-label":this.t("chat.copy"),title:this.t("chat.copy"),html:k.get("copy")}),e.role==="assistant"&&t&&!s&&c("button",{type:"button",class:"icon","data-action":"regenerate","aria-label":this.t("chat.regenerate"),title:this.t("chat.regenerate"),html:k.get("refresh")})]})]})]})}render(){const e=!!this.getProp("disabled",!1),t=this.isBusy(),r=this.suggestions(),i=Number(this.getProp("max-length",0))||void 0;return g("section",{class:"chat",part:"chat",onClick:s=>this.onClick(s),children:[c("div",{class:"log",part:"log",role:"log","aria-live":"polite","aria-relevant":"additions",tabindex:"0","aria-label":this.getProp("label")||this.t("chat.label"),onScroll:()=>{this.stick=this.nearBottom(),this.scrolled=this.log()?.scrollTop??0,this.stick?this.$(".latest")?.setAttribute("hidden",""):this.items.length&&this.$(".latest")?.removeAttribute("hidden")},children:this.items.length===0?g("div",{class:"empty-state",children:[c("p",{children:this.t("chat.empty")}),r.length>0&&c("div",{class:"suggestions",children:r.map(s=>c("button",{type:"button",class:"chip","data-suggestion":s,disabled:e,children:s}))})]}):this.items.map((s,o)=>this.renderMessage(s,o===this.items.length-1))}),g("button",{type:"button",class:"latest",hidden:!0,onClick:()=>{this.stick=!0,this.scrollToEnd()},children:[c("span",{html:k.get("chevron-down"),"aria-hidden":"true"}),this.t("chat.latest")]}),g("form",{class:"composer",part:"composer",onSubmit:s=>{s.preventDefault(),this.send(this.draft)},children:[c("textarea",{rows:1,placeholder:this.getProp("placeholder")||this.t("chat.placeholder"),"aria-label":this.t("chat.inputLabel"),disabled:e,maxlength:i,onInput:s=>{const o=s.target;this.draft=o.value,this.grow(o),this.syncSend()},onKeyDown:s=>{s.key==="Enter"&&!s.shiftKey&&!s.isComposing&&s.keyCode!==229&&(s.preventDefault(),this.send(this.draft))}}),t?c("button",{type:"button",class:"stop","aria-label":this.t("chat.stop"),title:this.t("chat.stop"),onClick:()=>{this.dispatchEvent(new CustomEvent("stop",{bubbles:!0,composed:!0})),this.abort()},children:c("span",{html:k.get("square"),"aria-hidden":"true"})}):c("button",{type:"submit",class:"send","aria-label":this.t("chat.send"),title:this.t("chat.send"),disabled:!this.draft.trim()||e,children:c("span",{html:k.get("send"),"aria-hidden":"true"})})]}),c("div",{class:"announce",role:"status","aria-live":"polite"})]})}styles(){return`
      :host { display: flex; flex-direction: column; min-height: 12rem; min-width: 0; font-size: 0.9375rem; }
      .chat { position: relative; display: flex; flex: 1; flex-direction: column; min-height: 0; border: 1px solid var(--color-border); border-radius: var(--radius-lg); background: var(--color-background); color: var(--color-text); overflow: hidden; }

      .log { flex: 1; min-height: 0; overflow-y: auto; padding: 1rem; display: flex; flex-direction: column; gap: 1.25rem; }
      .log:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--color-ring); }

      .empty-state { margin: auto; text-align: center; color: var(--color-text-secondary); display: grid; gap: 0.75rem; }
      .empty-state p { margin: 0; }
      .suggestions { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; }
      .chip { padding: 0.375rem 0.75rem; border: 1px solid var(--color-border); border-radius: var(--radius-full); background: var(--color-background); color: var(--color-text); font: inherit; font-size: 0.8125rem; cursor: pointer; transition: background-color var(--transition-duration); }
      .chip:hover:not(:disabled) { background: var(--color-accent); }
      .chip:focus-visible, .composer button:focus-visible, .actions button:focus-visible, .link:focus-visible, .latest:focus-visible, .md-copy:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring); }

      .msg { display: flex; gap: 0.75rem; max-width: 100%; }
      .msg.user { flex-direction: row-reverse; }
      .msg.system { justify-content: center; color: var(--color-text-secondary); font-size: 0.8125rem; }
      .avatar { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 1.75rem; height: 1.75rem; border-radius: var(--radius-full); background: var(--color-secondary); color: var(--color-secondary-foreground); font-size: 0.75rem; font-weight: 600; }
      .assistant .avatar { background: var(--color-primary); color: var(--color-primary-foreground); }
      .avatar [class] , .avatar span { display: inline-flex; font-size: 0.875rem; }
      .content { min-width: 0; display: flex; flex-direction: column; gap: 0.25rem; max-width: min(100%, 44rem); }
      .user .content { align-items: flex-end; max-width: min(85%, 36rem); }
      .who { color: var(--color-text-secondary); font-size: 0.75rem; font-weight: 500; }
      .user .body { padding: 0.5rem 0.75rem; border-radius: var(--radius-lg); background: var(--color-secondary); color: var(--color-secondary-foreground); white-space: pre-wrap; overflow-wrap: anywhere; }
      .system .body { white-space: pre-wrap; text-align: center; }
      .assistant .body { overflow-wrap: anywhere; line-height: 1.6; }
      .msg.empty .body { display: none; }

      /* Markdown */
      .body > :first-child { margin-top: 0; }
      .body > :last-child { margin-bottom: 0; }
      .body p { margin: 0.5rem 0; }
      .body h3, .body h4, .body h5, .body h6 { margin: 0.875rem 0 0.375rem; font-size: 1rem; line-height: 1.3; }
      .body ul, .body ol { margin: 0.5rem 0; padding-inline-start: 1.5rem; }
      .body li { margin: 0.125rem 0; }
      .body a { color: var(--color-primary); text-decoration: underline; text-underline-offset: 2px; }
      .body blockquote { margin: 0.5rem 0; padding-inline-start: 0.875rem; border-inline-start: 3px solid var(--color-border); color: var(--color-text-secondary); }
      .body hr { border: none; border-top: 1px solid var(--color-border); margin: 0.875rem 0; }
      .body code { padding: 0.125rem 0.3125rem; border-radius: var(--radius-sm); background: var(--color-muted); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.85em; }
      .md-table { overflow-x: auto; margin-block: 0.75rem; }
      .md-table table { border-collapse: collapse; font-size: 0.9em; }
      .md-table :is(th, td) { border: 1px solid var(--color-border); padding: 0.4rem 0.65rem; }
      .md-table th { background: var(--color-accent); }
      .md-code { margin: 0.625rem 0; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-muted); overflow: hidden; }
      .md-code-head { display: flex; align-items: center; justify-content: space-between; min-height: 1.75rem; padding: 0 0.5rem 0 0.75rem; border-bottom: 1px solid var(--color-border); color: var(--color-text-secondary); font-size: 0.75rem; }
      .md-code pre { margin: 0; padding: 0.75rem; overflow-x: auto; }
      .md-code pre code { padding: 0; background: none; font-size: 0.8125rem; line-height: 1.55; white-space: pre; }
      .md-copy, .actions .icon { display: inline-flex; padding: 0.25rem; border: none; border-radius: var(--radius-sm); background: transparent; color: var(--color-text-secondary); cursor: pointer; }
      .md-copy:hover, .actions .icon:hover { background: var(--color-accent); color: var(--color-text); }
      .copied { color: var(--color-success-text) !important; }

      .actions { display: flex; gap: 0.125rem; margin-inline-start: -0.25rem; opacity: 0; transition: opacity var(--transition-duration); }
      .msg:hover .actions, .msg:focus-within .actions { opacity: 1; }
      @media (hover: none) { .actions { opacity: 1; } }

      .typing { display: inline-flex; gap: 0.25rem; padding: 0.5rem 0; }
      .typing i { width: 0.4rem; height: 0.4rem; border-radius: 50%; background: var(--color-text-secondary); animation: nx-chat-dot 1.2s infinite ease-in-out; }
      .typing i:nth-child(2) { animation-delay: 0.15s; }
      .typing i:nth-child(3) { animation-delay: 0.3s; }
      @keyframes nx-chat-dot { 0%, 80%, 100% { opacity: 0.25; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1); } }
      @media (prefers-reduced-motion: reduce) { .typing i { animation: none; opacity: 0.6; } }

      .error { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; color: var(--color-error-text); font-size: 0.8125rem; }
      .note { color: var(--color-text-secondary); font-size: 0.75rem; font-style: italic; }
      .link { padding: 0; border: none; background: none; color: var(--color-primary); font: inherit; text-decoration: underline; cursor: pointer; border-radius: var(--radius-sm); }

      .latest { position: absolute; inset-inline: 0; margin-inline: auto; bottom: 4.75rem; width: max-content; display: inline-flex; align-items: center; gap: 0.25rem; padding: 0.25rem 0.75rem; border: 1px solid var(--color-border); border-radius: var(--radius-full); background: var(--color-background); color: var(--color-text); box-shadow: var(--shadow-md); font: inherit; font-size: 0.8125rem; cursor: pointer; }
      .latest[hidden] { display: none; }
      .latest span { display: inline-flex; }

      .composer { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.75rem; border-top: 1px solid var(--color-border); }
      textarea { flex: 1; min-width: 0; max-height: 10.5rem; padding: 0.5rem 0.75rem; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-background); color: inherit; font: inherit; line-height: 1.5; resize: none; }
      textarea:focus-visible { outline: none; border-color: var(--color-ring); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-ring) 25%, transparent); }
      textarea:disabled { background: var(--color-muted); cursor: not-allowed; }
      .send, .stop { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 2.375rem; height: 2.375rem; border: none; border-radius: var(--radius-md); background: var(--color-primary); color: var(--color-primary-foreground); cursor: pointer; }
      .stop { background: var(--color-secondary); color: var(--color-secondary-foreground); border: 1px solid var(--color-border); }
      .send:disabled { opacity: 0.5; cursor: not-allowed; }
      .send span, .stop span { display: inline-flex; }

      .announce { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    `}}C("nx-chat",Hr);const Xn=ee({base:"card",variants:{elevation:{0:"e0",1:"e1",2:"e2",3:"e3"}},defaultVariants:{elevation:1}});class Wr extends P{static get observedAttributes(){return["title","subtitle","icon","elevation","padding"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}hasSlotted(e){return!!this.querySelector(`:scope > [slot="${e}"]`)}render(){const e=this.getProp("title"),t=this.getProp("subtitle"),r=this.getProp("icon"),i=e||t||r||this.hasSlotted("header-actions");return g("div",{part:"container",class:Xn({elevation:this.getProp("elevation")}),children:[i&&g("div",{class:"header",part:"header",children:[r&&c("span",{class:"icon",part:"icon",html:k.get(r)}),g("div",{class:"heading",children:[e&&c("h3",{class:"title",part:"title",children:e}),t&&c("p",{class:"subtitle",part:"subtitle",children:t})]}),c("div",{class:"actions",part:"header-actions",children:c("slot",{name:"header-actions"})})]}),c("div",{part:"content",class:["content",{padded:this.getProp("padding",!0)}],children:c("slot",{})}),this.hasSlotted("footer")&&c("div",{class:"footer",part:"footer",children:c("slot",{name:"footer"})})]})}styles(){return`
      :host { display: block; min-width: 0; }

      .card {
        display: flex;
        flex-direction: column;
        height: 100%;
        background: var(--color-surface);
        color: var(--color-text);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        overflow: hidden;
      }

      .e0 { box-shadow: none; }
      .e1 { box-shadow: var(--shadow-sm); }
      .e2 { box-shadow: var(--shadow-md); }
      .e3 { box-shadow: var(--shadow-lg); }

      .header {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 1.25rem 1.25rem 0;
      }

      .icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2.25rem;
        height: 2.25rem;
        flex-shrink: 0;
        border-radius: var(--radius-md);
        background: var(--color-muted);
        font-size: 1.125rem;
      }

      .heading { flex: 1; min-width: 0; }

      .title {
        margin: 0;
        font-size: 1rem;
        font-weight: 600;
        letter-spacing: -0.01em;
        line-height: 1.4;
      }

      .subtitle {
        margin: 0.125rem 0 0;
        color: var(--color-text-secondary);
        font-size: 0.875rem;
      }

      .actions { display: flex; gap: 0.25rem; }

      .content { flex: 1; min-height: 0; font-size: 0.875rem; }
      .padded { padding: 1.25rem; }

      .footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.5rem;
        padding: 0 1.25rem 1.25rem;
      }
    `}}C("nx-card",Wr);const Hn=ee({base:"sheet",variants:{position:{left:"left",right:"right",start:"start",end:"end",top:"top",bottom:"bottom"}},defaultVariants:{position:"right"}});class Yr extends P{static get observedAttributes(){return["open","position","size","title","description","backdrop","close-on-backdrop","close-on-escape","persistent"]}isOpen=!1;closeTimer=0;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}get dialog(){return this.$("dialog")}render(){const e=this.getProp("size"),t=this.getProp("title"),r=this.getProp("description"),i=this.getProp("persistent",!1),s=!!this.querySelector(':scope > [slot="footer"]');return g("dialog",{part:"drawer",class:Hn({position:this.getProp("position")}),"aria-label":t||this.t("drawer.label"),style:e?{"--drawer-size":typeof e=="number"||/^\d+$/.test(String(e))?`${e}px`:String(e)}:void 0,onCancel:o=>{o.preventDefault(),!i&&this.getProp("close-on-escape",!0)&&this.close()},onClick:o=>{if(o.target!==this.dialog||i||!this.getProp("close-on-backdrop",!0))return;const a=this.dialog.getBoundingClientRect();(o.clientX<a.left||o.clientX>a.right||o.clientY<a.top||o.clientY>a.bottom)&&this.close()},children:[(t||r||!i)&&g("header",{class:"header",part:"header",children:[g("div",{class:"heading",children:[t&&c("h2",{class:"title",part:"title",children:t}),r&&c("p",{class:"description",part:"description",children:r})]}),!i&&c("button",{class:"close",part:"close",type:"button","aria-label":this.t("close"),html:k.get("close"),onClick:()=>this.close()})]}),c("div",{class:"content",part:"content",children:c("slot",{})}),s&&c("footer",{class:"footer",part:"footer",children:c("slot",{name:"footer"})})]})}afterRender(){this.isOpen&&this.show(this.dialog)}show(e){e.open||(this.getProp("backdrop",!0)?(e.showModal(),Ie.push(e)):e.show())}open(){if(this.isOpen)return;window.clearTimeout(this.closeTimer),this.isOpen=!0,this.hasAttribute("open")||this.setAttribute("open","");const e=this.dialog;e&&(e.classList.remove("closing"),this.show(e)),this.emit("open")}close(){if(!this.isOpen)return;this.isOpen=!1,this.hasAttribute("open")&&this.removeAttribute("open");const e=this.dialog,t=()=>{e?.classList.remove("closing"),e?.close(),e&&Ie.remove(e),this.emit("close")};e?.open&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(e.classList.add("closing"),this.closeTimer=window.setTimeout(t,200)):t()}toggle(){this.isOpen?this.close():this.open()}get opened(){return this.isOpen}onAttributeChange(e,t,r){if(e!=="open")return;const i=r!==null&&r!=="false";i!==this.isOpen&&queueMicrotask(()=>i?this.open():this.close())}styles(){return`
      ${Ge}

      :host { display: contents; }

      .sheet {
        --drawer-size: 24rem;
        position: fixed;
        margin: 0;
        padding: 0;
        max-width: 100vw;
        max-height: 100dvh;
        border: 0 solid var(--color-border);
        background: var(--color-surface);
        color: var(--color-text);
        box-shadow: var(--shadow-xl);
        flex-direction: column;
        overflow: hidden;
      }

      .sheet[open] { display: flex; }

      .left, .right, .start, .end { top: 0; bottom: 0; height: 100dvh; width: min(var(--drawer-size), 90vw); }
      .top, .bottom { left: 0; right: 0; width: 100vw; height: min(var(--drawer-size), 90dvh); }
      .left { left: 0; right: auto; border-right-width: 1px; --from: translateX(-100%); }
      .right { right: 0; left: auto; border-left-width: 1px; --from: translateX(100%); }
      .start { inset-inline: 0 auto; border-inline-end-width: 1px; --from: translateX(calc(-100% * var(--nx-dir))); }
      .end { inset-inline: auto 0; border-inline-start-width: 1px; --from: translateX(calc(100% * var(--nx-dir))); }
      .top { top: 0; bottom: auto; border-bottom-width: 1px; --from: translateY(-100%); }
      .bottom { bottom: 0; top: auto; border-top-width: 1px; --from: translateY(100%); }

      .sheet[open] { animation: slide-in 250ms var(--transition-easing); }
      .sheet.closing { animation: slide-out 200ms var(--transition-easing) forwards; }
      @keyframes slide-in { from { transform: var(--from); } }
      @keyframes slide-out { to { transform: var(--from); } }

      .sheet::backdrop {
        background: var(--backdrop-bg);
        animation: fade-in 250ms var(--transition-easing);
      }
      .sheet.closing::backdrop { animation: fade-out 200ms var(--transition-easing) forwards; }
      @keyframes fade-in { from { opacity: 0; } }
      @keyframes fade-out { to { opacity: 0; } }

      .header {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding-block: 1.25rem 0;
        padding-inline: 1.5rem 1.25rem;
      }

      .heading { flex: 1; padding-top: 0.25rem; }
      .title { margin: 0; font-size: 1.0625rem; font-weight: 600; letter-spacing: -0.01em; }
      .description { margin: 0.375rem 0 0; color: var(--color-text-secondary); font-size: 0.875rem; }

      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        margin-inline-start: auto;
        padding: 0;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text-secondary);
        font-size: 1rem;
        cursor: pointer;
      }

      .close:hover { background: var(--color-accent); color: var(--color-text); }

      .content {
        flex: 1;
        min-height: 0;
        padding: 1rem 1.5rem 1.5rem;
        overflow: auto;
        font-size: 0.875rem;
      }

      .footer {
        display: flex;
        justify-content: flex-end;
        gap: 0.5rem;
        padding: 1rem 1.5rem;
        border-top: 1px solid var(--color-border);
      }
    `}}C("nx-drawer",Yr);const Wn=ee({base:"loader",variants:{size:{sm:"sm",md:"md",lg:"lg"}},defaultVariants:{size:"md"}});class Gr extends P{static get observedAttributes(){return["type","size","color","overlay","fullscreen","text","active"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}indicator(e){const t=r=>Array.from({length:r},()=>c("span",{}));switch(e){case"dots":return c("div",{class:"dots",children:t(3)});case"bars":return c("div",{class:"bars",children:t(5)});case"pulse":return c("div",{class:"pulse",children:t(2)});default:return c("nx-spinner",{size:this.getProp("size","md")})}}render(){if(!this.getProp("active",!0))return"";const e=this.getProp("color"),t=this.getProp("text"),r=this.getProp("fullscreen",!1),i=g("div",{part:"loader",class:Wn({size:this.getProp("size")}),role:"status","aria-live":"polite",style:e?{"--loader-color":e,"--spinner-color":e}:void 0,children:[this.indicator(this.getProp("type","spinner")),t&&c("div",{class:"text",part:"text",children:t})]});return this.getProp("overlay",!1)||r?c("div",{part:"overlay",class:["overlay",{fullscreen:r}],children:i}):i}styles(){return`
      :host { display: inline-block; }
      :host([overlay]), :host([fullscreen]) { display: contents; }

      .loader {
        --loader-size: 1.5rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.75rem;
        color: var(--loader-color, var(--color-primary));
      }

      .sm { --loader-size: 1rem; font-size: 0.75rem; }
      .md { font-size: 0.8125rem; }
      .lg { --loader-size: 2.5rem; font-size: 0.875rem; }

      .overlay {
        position: absolute;
        inset: 0;
        z-index: 50;
        display: flex;
        align-items: center;
        justify-content: center;
        background: color-mix(in srgb, var(--color-background) 80%, transparent);
        backdrop-filter: blur(1px);
      }

      .overlay.fullscreen { position: fixed; z-index: 2147481000; }

      .text { color: var(--color-text-secondary); }

      .dots { display: flex; gap: calc(var(--loader-size) / 5); }
      .dots span {
        width: calc(var(--loader-size) / 3);
        height: calc(var(--loader-size) / 3);
        border-radius: 9999px;
        background: currentColor;
        animation: dots 1.4s ease-in-out infinite both;
      }
      .dots span:nth-child(1) { animation-delay: -0.32s; }
      .dots span:nth-child(2) { animation-delay: -0.16s; }
      @keyframes dots {
        0%, 80%, 100% { transform: scale(0); opacity: 0.5; }
        40% { transform: scale(1); opacity: 1; }
      }

      .bars { display: flex; gap: calc(var(--loader-size) / 10); height: var(--loader-size); }
      .bars span {
        width: calc(var(--loader-size) / 8);
        border-radius: 9999px;
        background: currentColor;
        animation: bars 1.2s ease-in-out infinite;
      }
      .bars span:nth-child(1) { animation-delay: -0.4s; }
      .bars span:nth-child(2) { animation-delay: -0.3s; }
      .bars span:nth-child(3) { animation-delay: -0.2s; }
      .bars span:nth-child(4) { animation-delay: -0.1s; }
      @keyframes bars {
        0%, 40%, 100% { transform: scaleY(0.4); }
        20% { transform: scaleY(1); }
      }

      .pulse { position: relative; width: var(--loader-size); height: var(--loader-size); }
      .pulse span {
        position: absolute;
        inset: 0;
        border-radius: 9999px;
        background: currentColor;
        animation: pulse 2s ease-out infinite;
      }
      .pulse span:nth-child(2) { animation-delay: -1s; }
      @keyframes pulse {
        0% { transform: scale(0); opacity: 0.7; }
        100% { transform: scale(1); opacity: 0; }
      }
    `}show(){this.set("active",!0)}hide(){this.set("active",!1)}toggle(){this.set("active",!this.getProp("active",!0))}static showFullscreen(e={}){const t=O.build({xtype:"loader",...e,fullscreen:!0});return document.body.appendChild(t),t}}C("nx-loader",Gr);class Jr extends P{items=[];popup=null;openIndex=-1;initializeState(){}constructor(){super(),this.attachShadow({mode:"open"})}setItems(e){this.items=e,this.scheduleUpdate()}render(){return c("nav",{class:"bar",part:"container",role:"menubar",onKeyDown:e=>this.onKeyDown(e),children:this.items.map((e,t)=>g("button",{class:"entry",part:"item",role:"menuitem","data-index":t,"aria-haspopup":"menu","aria-expanded":"false",tabindex:t===0?0:-1,disabled:!!e.disabled,onClick:()=>this.openIndex===t?this.closeMenu():this.openAt(t),onPointerEnter:()=>this.openIndex>=0&&this.openIndex!==t&&this.openAt(t),children:[e.icon&&c("span",{class:"icon",html:k.get(e.icon)}),e.text??""]}))})}entries(){return Array.from(this.$$(".entry"))}openAt(e,t=!1){const i=this.entries()[e],s=this.items[e];!i||!s||(this.closeMenu(),this.openIndex=e,i.classList.add("active"),i.setAttribute("aria-expanded","true"),i.focus(),this.popup=je(s.items??s.submenu??[],i,{returnFocus:i,focusFirst:t,onSelect:o=>this.emit("select",{item:o,menu:s}),onClose:()=>{i.classList.remove("active"),i.setAttribute("aria-expanded","false"),this.openIndex===e&&(this.openIndex=-1,this.popup=null)}}))}closeMenu(){const e=this.popup;this.popup=null,this.openIndex=-1,e?.close()}onKeyDown(e){const t=this.entries(),r=t.indexOf(this.shadow.activeElement);if(r<0)return;const i=s=>{const o=(s+t.length)%t.length;t.forEach((a,l)=>a.tabIndex=l===o?0:-1),this.openIndex>=0?this.openAt(o):t[o].focus()};switch(e.key){case"ArrowRight":case"ArrowLeft":i(r+G(e.key,this));break;case"ArrowDown":case"Enter":case" ":this.openAt(r,!0);break;default:return}e.preventDefault()}cleanup(){this.closeMenu()}styles(){return`
      :host { display: block; }

      .bar {
        display: flex;
        align-items: center;
        gap: 0.125rem;
        padding: 0.25rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-surface);
      }

      .entry {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        height: 2rem;
        padding: 0 0.75rem;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        font-size: 0.875rem;
        font-weight: 500;
        cursor: default;
      }

      .entry:hover,
      .entry:focus-visible,
      .entry.active {
        background: var(--color-accent);
        outline: none;
      }

      .entry:disabled { opacity: 0.5; }
      .icon { display: inline-flex; font-size: 1rem; }
    `}}C("nx-menubar",Jr);let Yn=0;const Lt="nx-textfield, nx-input, nx-textarea, nx-select, nx-checkbox, nx-switch, nx-radio-group, nx-combobox, nx-slider, nx-datepicker, nx-file-upload, nx-tag-input, nx-code-editor";class B extends P{static formAssociated=!0;internals=null;touched=!1;fieldId=`f${++Yn}`;serverState=null;constructor(){super(),this.attachShadow({mode:"open",delegatesFocus:!0});try{const e=this.attachInternals();this.internals=typeof e.setFormValue=="function"?e:null}catch{this.internals=null}this.addEventListener("invalid",()=>{this.touched=!0,this.showError(this.validationMessage())})}get form(){return this.internals?.form??null}initializeState(){}nativeStandIns(){const e=this.getProp("label")||this.getProp("placeholder")||this.name||void 0;return Array.from(this.shadowRoot?.querySelectorAll("input, select, textarea")??[]).filter(r=>!["button","submit","reset","hidden"].includes(r.type)).map(r=>{const i=r.type,s=i==="checkbox"||i==="radio"?r.closest("label")?.textContent?.trim():"";return{original:r,attrs:{name:this.name||null,"aria-label":s||e||null}}})}hydrateState(){const e=Array.from(this.querySelectorAll(`:scope > [${Q}]`));if(!e.length)return;const t=e[0];t.type==="radio"?this.serverState={value:e.find(r=>r.checked)?.value??""}:t.type==="checkbox"?this.serverState={checked:t.checked}:t instanceof HTMLSelectElement&&t.multiple?this.serverState={value:Array.from(t.selectedOptions).map(r=>r.value)}:this.serverState={value:t.value},e.forEach(r=>r.remove())}initialize(){this.serverState?.value!==void 0&&(this.value=this.serverState.value),super.initialize()}control(){return this.$("input, select, textarea")}get name(){return this.getAttribute("name")??""}getValue(){return this.value}setValue(e){this.value=e}setValidator(e){this.setProp("validator",e)}validate(){this.touched=!0;const e=this.validationMessage();return this.showError(e),!e}validationMessage(){const e=this.control(),t=this.getProp("validator"),r=typeof t=="function"?t(this.value,this):null,i=typeof r=="string"?r:"";if(e){if(e.setCustomValidity(i),!e.checkValidity())return this.internals?.setValidity({customError:!0},e.validationMessage,e),e.validationMessage||"Invalid value"}else if(i)return i;return this.internals?.setValidity({}),""}reset(){this.touched=!1,this.value=this.defaultValue(),this.showError("")}defaultValue(){return""}focus(e){this.control()?.focus(e)}blur(){this.control()?.blur()}formResetCallback(){this.reset()}formDisabledCallback(e){this.toggleAttribute("disabled",e)}formStateRestoreCallback(e){typeof e=="string"&&(this.value=e)}formValue(){const e=this.value;if(e==null)return null;if(!Array.isArray(e))return String(e);const t=new FormData;return e.forEach(r=>t.append(this.name,String(r))),t}syncFormValue(){this.internals&&(this.internals.setFormValue(this.formValue()),this.validationMessage())}implicitSubmit(){const e=this.closest("nx-form");e?e.dispatchEvent(new CustomEvent("nx-field-enter",{bubbles:!1})):this.form?.requestSubmit()}changed(){this.syncFormValue(),this.touched&&this.showError(this.validationMessage()),this.emit("change",{value:this.value})}showError(e){const t=this.$(".nx-field-helper"),r=this.$(".nx-field"),i=this.getProp("helper-text",""),s=this.getProp("error-text",""),o=s||e||i;r?.classList.toggle("invalid",!!(s||e)),this.control()?.setAttribute("aria-invalid",String(!!(s||e))),t&&(t.textContent=o,t.hidden=!o)}renderField(e,t={}){const r=this.getProp("label"),i=this.getProp("helper-text",""),s=this.getProp("error-text",""),o=s||i;return g("div",{part:"field",class:["nx-field",{invalid:s,disabled:this.getProp("disabled",!1)}],onFocusOut:()=>{this.touched=!0,this.showError(this.validationMessage())},children:[r&&!t.inlineLabel&&g("label",{class:"nx-field-label",part:"label",for:this.fieldId,children:[r,this.getProp("required",!1)&&c("span",{class:"required","aria-hidden":"true",children:"*"})]}),e,c("div",{class:"nx-field-helper",part:"helper",id:`${this.fieldId}-help`,hidden:!o,children:o})]})}afterRender(){this.syncFormValue();const e=this.control();this.getProp("error-text","")?e?.setAttribute("aria-invalid","true"):e?.getAttribute("aria-invalid")==="true"&&this.showError(this.touched?this.validationMessage():"")}fieldStyles(){return`
      :host {
        display: block;
        font-size: 0.875rem;
      }

      .nx-field {
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
      }

      .nx-field-label {
        font-weight: 500;
        color: var(--color-text);
        line-height: 1.25;
      }

      .required {
        margin-inline-start: 0.125rem;
        color: var(--color-error);
      }

      .nx-field-helper {
        font-size: 0.8125rem;
        color: var(--color-text-secondary);
      }

      .nx-field-helper[hidden] {
        display: none;
      }

      .invalid .nx-field-helper {
        color: var(--color-error-text);
      }

      .disabled {
        opacity: 0.6;
      }

      .nx-control {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-height: 2.25rem;
        padding: 0 0.75rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-background);
        color: var(--color-text);
        box-shadow: var(--shadow-sm);
        transition: border-color var(--transition-duration), box-shadow var(--transition-duration);
      }

      .nx-control:focus-within {
        border-color: var(--color-ring);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-ring) 25%, transparent);
      }

      .invalid .nx-control {
        border-color: var(--color-error);
      }

      .invalid .nx-control:focus-within {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-error) 20%, transparent);
      }

      .disabled .nx-control {
        cursor: not-allowed;
        background: var(--color-muted);
      }

      .nx-control input,
      .nx-control select,
      .nx-control textarea {
        flex: 1;
        min-width: 0;
        height: 100%;
        min-height: 2.125rem;
        padding: 0;
        border: none;
        outline: none;
        background: transparent;
        color: inherit;
        font: inherit;
      }

      .nx-control :disabled {
        cursor: not-allowed;
      }

      /* Native stand-ins in server-rendered HTML, until the component upgrades */
      ::slotted([${Q}]) {
        flex: 1 !important;
        width: 100% !important;
        min-width: 0 !important;
        min-height: 2.125rem !important;
        margin: 0 !important;
        padding: 0 !important;
        border: 0 !important;
        outline: none !important;
        background: transparent !important;
        box-shadow: none !important;
        color: inherit !important;
        font: inherit !important;
        appearance: none;
      }

      ::slotted(textarea[${Q}]) {
        min-height: 4rem !important;
        line-height: 1.5 !important;
        resize: vertical;
      }

      ::slotted(input[type="checkbox"][${Q}]),
      ::slotted(input[type="radio"][${Q}]) {
        appearance: auto !important;
        flex: none !important;
        width: 1.125rem !important;
        height: 1.125rem !important;
        min-height: 0 !important;
        margin: 0.0625rem 0 0 !important;
        accent-color: var(--color-primary);
      }

      ::slotted(input[type="range"][${Q}]) {
        appearance: auto !important;
        min-height: 1.25rem !important;
        accent-color: var(--color-primary);
      }

      :host(:not(:defined)) .indicator { display: none; }

      .nx-control-icon {
        display: inline-flex;
        flex-shrink: 0;
        color: var(--color-text-secondary);
        font-size: 1rem;
      }

      .size-sm .nx-control { min-height: 2rem; font-size: 0.8125rem; }
      .size-sm .nx-control :is(input, select) { min-height: 1.875rem; }
      .size-lg .nx-control { min-height: 2.75rem; font-size: 0.9375rem; }
      .size-lg .nx-control :is(input, select) { min-height: 2.625rem; }
    `}}class Rt extends P{static get observedAttributes(){return["title","label","flush","description","size","closable","close-on-backdrop","close-on-escape"]}buttons=[];resolvers=[];isOpen=!1;initializeState(){}constructor(){super(),this.attachShadow({mode:"open"})}setButtons(e){this.buttons=e,this.scheduleUpdate()}get dialog(){return this.$("dialog")}render(){const e=this.getProp("title",""),t=this.getProp("description",""),r=this.getProp("closable",!0),i=this.buttons.length>0||!!this.querySelector(':scope > [slot="footer"]');return g("dialog",{class:["nx-modal",`size-${this.getProp("size","md")}`],part:"dialog","aria-labelledby":e?"title":void 0,"aria-label":e?void 0:this.getProp("label")||this.t("dialog.label"),onCancel:s=>{s.preventDefault(),this.getProp("close-on-escape",!0)&&this.close()},onClick:s=>this.onDialogClick(s),children:[(e||r)&&g("header",{class:"nx-modal-header",part:"header",children:[g("div",{class:"nx-modal-heading",children:[e&&c("h2",{id:"title",class:"nx-modal-title",part:"title",children:e}),t&&c("p",{class:"nx-modal-description",part:"description",children:t})]}),r&&c("button",{type:"button",class:"nx-modal-close",part:"close","aria-label":this.t("close"),html:k.get("close"),onClick:()=>this.close()})]}),c("div",{class:["nx-modal-body",{flush:this.getProp("flush",!1)}],part:"body",children:c("slot",{})}),i&&g("footer",{class:"nx-modal-footer",part:"footer",children:[c("slot",{name:"footer"}),c("span",{class:"nx-modal-buttons",children:this.buttons.map(s=>c("nx-button",{text:s.text,icon:s.icon,variant:s.variant??"outline",onClick:async()=>{await s.handler?.(this)===!1||this.close(s.value)}}))})]})]})}onDialogClick(e){const t=this.dialog;if(!t||e.target!==t||!this.getProp("close-on-backdrop",!0))return;const r=t.getBoundingClientRect();(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)&&this.close()}afterRender(){const e=this.dialog;this.isOpen&&!e.open&&e.showModal()}open(){this.pendingClose&&this.pendingClose(),this.isConnected||document.body.appendChild(this);const e=new Promise(t=>this.resolvers.push(t));if(!this.isOpen){this.isOpen=!0;const t=this.dialog;t&&!t.open&&t.showModal(),t&&Ie.push(t),this.setAttribute("open",""),this.emit("open"),requestAnimationFrame(()=>this.focusFirst())}return e}close(e){if(!this.isOpen)return;this.isOpen=!1,this.removeAttribute("open");const t=this.dialog,r=this.resolvers.splice(0);let i=0;const s=()=>{window.clearTimeout(i),this.pendingClose=null,t?.close(),t?.classList.remove("closing"),t&&Ie.remove(t),this.emit("close",{value:e}),r.forEach(o=>o(e)),this.getProp("destroy-on-close",!1)&&!this.isOpen&&this.remove()};t&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(t.classList.add("closing"),this.pendingClose=s,i=window.setTimeout(s,150)):s()}pendingClose=null;show(e){return e&&this.configure(e),this.open()}confirm(){this.emit("confirm"),this.close(!0)}focusFirst(){const e=this.querySelector(`[autofocus], input, textarea, select, ${Lt}`);if(e){e.focus();return}this.$(".nx-modal-buttons")?.lastElementChild?.focus()}styles(){return`
      :host { display: contents; }

      .nx-modal {
        width: calc(100% - 2rem);
        max-height: calc(100% - 2rem);
        padding: 0;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background: var(--color-surface);
        color: var(--color-text);
        box-shadow: var(--shadow-xl);
        overflow: hidden;
        flex-direction: column;
      }

      .nx-modal[open] {
        display: flex;
        animation: nx-modal-in 180ms var(--transition-easing);
      }

      .nx-modal.closing {
        animation: nx-modal-out 150ms var(--transition-easing) forwards;
      }

      .nx-modal::backdrop {
        background: var(--backdrop-bg);
        backdrop-filter: blur(2px);
        animation: nx-fade-in 180ms var(--transition-easing);
      }

      .nx-modal.closing::backdrop {
        animation: nx-fade-out 150ms var(--transition-easing) forwards;
      }

      @keyframes nx-modal-in { from { opacity: 0; transform: translateY(8px) scale(0.97); } }
      @keyframes nx-modal-out { to { opacity: 0; transform: translateY(4px) scale(0.98); } }
      @keyframes nx-fade-in { from { opacity: 0; } }
      @keyframes nx-fade-out { to { opacity: 0; } }

      .size-sm { max-width: 24rem; }
      .size-md { max-width: 32rem; }
      .size-lg { max-width: 48rem; }
      .size-xl { max-width: 64rem; }
      .size-full { max-width: none; height: calc(100% - 2rem); }

      .nx-modal-header {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding-block: 1.25rem 0;
        padding-inline: 1.5rem 1.25rem;
      }

      .nx-modal-heading { flex: 1; padding-top: 0.25rem; }

      .nx-modal-title {
        margin: 0;
        font-size: 1.0625rem;
        font-weight: 600;
        letter-spacing: -0.01em;
      }

      .nx-modal-description {
        margin: 0.375rem 0 0;
        color: var(--color-text-secondary);
        font-size: 0.875rem;
      }

      .nx-modal-close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        margin: -0.25rem -0.25rem 0 auto;
        padding: 0;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text-secondary);
        font-size: 1rem;
        cursor: pointer;
      }

      .nx-modal-close:hover {
        background: var(--color-accent);
        color: var(--color-text);
      }

      .nx-modal-body {
        flex: 1;
        min-height: 0;
        padding: 1rem 1.5rem 1.5rem;
        overflow: auto;
        font-size: 0.875rem;
        line-height: 1.6;
      }

      .nx-modal-body.flush { padding: 0; }

      .nx-modal-footer {
        display: flex;
        justify-content: flex-end;
        gap: 0.5rem;
        padding: 0 1.5rem 1.5rem;
      }

      .nx-modal-buttons {
        display: contents;
      }

      @media (max-width: 480px) {
        .nx-modal-footer { flex-direction: column-reverse; }
        .nx-modal-footer ::slotted(*), .nx-modal-buttons > * { width: 100%; }
      }
    `}}C("nx-modal",Rt);class Zr extends Rt{}C("nx-dialog",Zr);function Se(n){const{items:e,html:t,...r}=n,i=O.build({xtype:"modal",destroyOnClose:!0,...r});return t&&(i.innerHTML=t),e&&O.appendItems(i,e),i.open()}const be=n=>se.t(n,void 0,se.localeOf(typeof document<"u"?document.body:null));function Qr(n,e={}){return Se({title:e.title??be("dialog.notice"),items:[c("p",{style:"margin: 0",children:n})],size:"sm",buttons:[{text:e.okText??be("ok"),variant:"primary"}]})}async function ei(n,e={}){return await Se({title:e.title??be("dialog.confirmTitle"),description:n,size:"sm",buttons:[{text:e.cancelText??be("cancel"),variant:"outline",value:!1},{text:e.confirmText??be("confirm"),variant:e.danger?"danger":"primary",value:!0}]})===!0}async function ti(n,e={}){return await Se({title:e.title??n,description:e.title?n:void 0,size:"sm",items:[{xtype:"textfield",value:e.defaultValue??"",placeholder:e.placeholder??"",listeners:{enter:r=>{const i=r.currentTarget;i.closest("nx-modal")?.close(i.value)}}}],buttons:[{text:be("cancel"),variant:"outline",value:null},{text:e.okText??be("ok"),variant:"primary",handler:r=>{const i=r.querySelector("nx-textfield");return r.close(i?.value??""),!1}}]})??null}const Ft=(n,e)=>n>e?[]:Array.from({length:e-n+1},(t,r)=>n+r);function ri(n,e,t=1,r=1){const i=Ft(1,Math.min(r,e)),s=Ft(Math.max(e-r+1,r+1),e),o=Math.max(Math.min(n-t,e-r-t*2-1),r+2),a=Math.min(Math.max(n+t,r+t*2+2),s.length?s[0]-2:e-1);return[...i,...o>r+2?["gap-start"]:r+1<e-r?[r+1]:[],...Ft(o,a),...a<e-r-1?["gap-end"]:e-r>r?[e-r]:[],...s]}class ii extends P{static get observedAttributes(){return["total","page-size","page","siblings","boundary","sizes","show-total","compact","label","disabled"]}refocus=!1;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}count(e,t,r=0){const i=Number(this.getProp(e,t));return Number.isFinite(i)?Math.max(r,Math.floor(i)):t}getPageSize(){return this.count("page-size",10,1)}pageCount(){return Math.max(1,Math.ceil(this.count("total",0)/this.getPageSize()))}getPage(){return Math.min(this.count("page",1,1),this.pageCount())}goTo(e){const t=Math.max(1,Math.min(Math.floor(e)||1,this.pageCount()));t===this.getPage()||this.getProp("disabled",!1)||(this.refocus=!!this.shadow?.activeElement,this.setAttribute("page",String(t)),this.emit("page-change",{page:t,pageSize:this.getPageSize()}))}changePageSize(e){if(!(e>0)||e===this.getPageSize())return;const t=(this.getPage()-1)*this.getPageSize();this.setAttribute("page-size",String(e)),this.setAttribute("page",String(Math.floor(t/e)+1)),this.emit("page-size-change",{pageSize:e}),this.emit("page-change",{page:this.getPage(),pageSize:e})}sizes(){const e=this.getProp("sizes",""),r=(Array.isArray(e)?e:String(e).split(",")).map(i=>Number(String(i).trim())).filter(i=>i>0);return r.length&&!r.includes(this.getPageSize())?[...r,this.getPageSize()].sort((i,s)=>i-s):r}afterRender(){this.refocus&&(this.refocus=!1,this.$(".page.current")?.focus({preventScroll:!0}))}render(){const e=this.getPage(),t=this.pageCount(),r=this.count("total",0),i=this.getPageSize(),s=this.getProp("disabled",!1),o=this.getProp("compact",!1),a=this.sizes(),l=r?(e-1)*i+1:0,d=Math.min(r,e*i),h=(u,m,f,v)=>c("li",{children:c("button",{type:"button",class:"page step mirror","aria-label":u,disabled:s||v,onClick:()=>this.goTo(m),html:k.get(f)})});return g("nav",{part:"pagination",class:"pagination","aria-label":this.getProp("label")||this.t("pagination.label"),children:[this.getProp("show-total",!1)&&c("span",{class:"range",part:"range",children:this.t("pagination.range",{from:l,to:d,total:r})}),g("ul",{class:"pages",part:"pages",children:[h(this.t("pagination.previous"),e-1,"chevron-left",e<=1),o?c("li",{class:"status","aria-live":"polite",children:this.t("pagination.status",{page:e,pages:t})}):ri(e,t,this.count("siblings",1),this.count("boundary",1)).map(u=>typeof u=="number"?c("li",{class:"num",children:c("button",{type:"button",class:["page",{current:u===e}],part:u===e?"page current":"page","aria-current":u===e?"page":void 0,"aria-label":this.t("pagination.page",{page:u}),disabled:s,onClick:()=>this.goTo(u),children:u.toLocaleString(this.locale())})}):c("li",{class:"gap","aria-hidden":"true",children:"…"})),!o&&c("li",{class:"status responsive","aria-live":"polite",children:this.t("pagination.status",{page:e,pages:t})}),h(this.t("pagination.next"),e+1,"chevron-right",e>=t)]}),a.length>0&&g("label",{class:"size",children:[c("span",{children:this.t("pagination.perPage")}),c("select",{disabled:s,onChange:u=>this.changePageSize(Number(u.target.value)),children:a.map(u=>c("option",{value:String(u),selected:u===i,children:u.toLocaleString(this.locale())}))})]})]})}styles(){return`
      ${fe}
      :host { display: block; font-size: 0.875rem; }

      /* The pager sizes itself to the space it is in: container queries, not the screen, so it works in a narrow card too */
      :host { container-type: inline-size; }
      .pagination { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1rem; }
      .range { color: var(--color-text-secondary); margin-inline-end: auto; }
      .pages { display: flex; align-items: center; gap: 0.25rem; margin: 0; padding: 0; list-style: none; }
      .pages > li { display: flex; }

      .page {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 2.25rem;
        height: 2.25rem;
        padding: 0 0.5rem;
        border: 1px solid transparent;
        border-radius: var(--radius-md);
        background: transparent;
        color: var(--color-text);
        font: inherit;
        cursor: pointer;
        transition: background-color var(--transition-duration), border-color var(--transition-duration);
      }

      .page:hover:not(:disabled):not(.current) { background: var(--color-accent); }
      .page:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring); }
      .page:disabled { opacity: 0.5; cursor: not-allowed; }
      .page.current { border-color: var(--color-border); background: var(--color-background); font-weight: 600; box-shadow: var(--shadow-sm); }
      .responsive { display: none; }
      @container (max-width: 25rem) {
        /* Too narrow for the numbered window: previous, "Page 4 of 25", next */
        .pages > li.num, .pages > li.gap { display: none; }
        .responsive { display: inline-flex; }
      }
      .gap, .status { display: inline-flex; align-items: center; justify-content: center; min-width: 2.25rem; color: var(--color-text-secondary); }
      .status { min-width: 0; padding: 0 0.5rem; color: var(--color-text); }

      .size { display: inline-flex; align-items: center; gap: 0.5rem; color: var(--color-text-secondary); }
      .size select {
        height: 2.25rem;
        padding: 0 0.5rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-background);
        color: var(--color-text);
        font: inherit;
      }
      .size select:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring); }
    `}}C("nx-pagination",ii);const si='a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"]), nx-button, nx-input, nx-textfield, nx-select, nx-checkbox, nx-switch, nx-combobox';class ni extends P{static get observedAttributes(){return["placement","label","width"]}isOpen=!1;openAtPointerDown=null;initializeState(){}constructor(){super(),this.attachShadow({mode:"open"})}get opened(){return this.isOpen}get trigger(){return this.querySelector(':scope > [slot="trigger"]')}panel(){return this.$(".content")}open(){const e=this.panel();if(!e||this.isOpen)return;try{e.showPopover()}catch{return}this.isOpen=!0,this.position(),this.trigger?.setAttribute("aria-expanded","true"),window.addEventListener("resize",this.onViewportChange),window.addEventListener("scroll",this.onViewportChange,!0),(Array.from(this.children).filter(r=>r.slot!=="trigger").flatMap(r=>[r,...Array.from(r.querySelectorAll(si))]).find(r=>r.matches(si))??e).focus({preventScroll:!0}),this.emit("open")}close(){if(this.isOpen)try{this.panel()?.hidePopover()}catch{}}toggle(){this.isOpen?this.close():this.open()}onClosed(){if(!this.isOpen)return;this.isOpen=!1,this.trigger?.setAttribute("aria-expanded","false"),window.removeEventListener("resize",this.onViewportChange),window.removeEventListener("scroll",this.onViewportChange,!0);const e=document.activeElement;(!e||e===document.body||this.contains(e))&&this.trigger?.focus({preventScroll:!0}),this.emit("close")}onViewportChange=()=>this.position();position(){const e=this.panel(),t=this.trigger??this;e&&this.isOpen&&oe(e,t,this.getProp("placement","bottom-start"),6)}afterConnect(){const e=this.trigger;e?.setAttribute("aria-haspopup","dialog"),e?.setAttribute("aria-expanded",String(this.isOpen))}beforeDisconnect(){this.close()}render(){const e=this.getProp("width"),t=this.getProp("label")||this.trigger?.textContent?.trim()||void 0;return g(xe,{children:[c("span",{part:"trigger",class:"trigger",onPointerDown:()=>this.openAtPointerDown=this.isOpen,onClick:()=>{const r=this.openAtPointerDown??this.isOpen;this.openAtPointerDown=null,r?this.close():this.open()},children:c("slot",{name:"trigger"})}),c("div",{part:"content",class:"content",popover:"auto",role:"dialog","aria-label":t,tabindex:-1,style:e!==void 0?{width:typeof e=="number"?`${e}px`:e}:void 0,onToggle:r=>{r.newState==="closed"&&this.onClosed()},children:c("slot",{})})]})}styles(){return`
      :host { display: inline-block; }

      .trigger { display: contents; }

      .content {
        position: fixed;
        inset: auto;
        margin: 0;
        width: 18rem;
        max-width: calc(100vw - 1rem);
        padding: 1rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-surface);
        color: var(--color-text);
        box-shadow: var(--shadow-lg);
        font-size: 0.875rem;
      }

      .content:focus { outline: none; }

      .content:popover-open {
        animation: nx-popover-in 140ms var(--transition-easing);
      }

      @keyframes nx-popover-in {
        from { opacity: 0; transform: translateY(-4px) scale(0.98); }
      }
    `}}C("nx-popover",ni);const Gn=ee({base:"avatar",variants:{size:{sm:"sm",md:"md",lg:"lg",xl:"xl"},shape:{circle:"circle",square:"square"}},defaultVariants:{size:"md",shape:"circle"}});function oi(n){const e=n.trim().split(/\s+/).filter(Boolean);return e.length?(e.length===1?e[0].slice(0,2):e[0][0]+e[e.length-1][0]).toUpperCase():""}class ai extends P{static get observedAttributes(){return["src","alt","fallback","size","shape","status"]}failed=null;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}render(){const e=this.getProp("src"),t=this.getProp("alt",""),r=this.getProp("status"),i=!!e&&this.failed!==e,s=[t,r].filter(Boolean).join(", ")||void 0;return g("span",{part:"avatar",class:Gn({size:this.getProp("size"),shape:this.getProp("shape")}),role:"img","aria-label":s,children:[c("span",{class:"fallback",part:"fallback","aria-hidden":"true",children:this.getProp("fallback",oi(t))}),i&&c("img",{part:"image",src:e,alt:"",loading:"lazy",onError:()=>{this.failed=e,this.scheduleUpdate()}}),r&&c("span",{class:["status",r],part:"status","aria-hidden":"true"})]})}styles(){return`
      :host { display: inline-flex; vertical-align: middle; }

      .avatar {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        border-radius: var(--radius-full);
        background: var(--color-muted);
        color: var(--color-text-secondary);
        font-weight: 500;
        user-select: none;
      }

      .square { border-radius: var(--radius-md); }
      .sm { width: 1.75rem; height: 1.75rem; font-size: 0.6875rem; }
      .md { width: 2.5rem; height: 2.5rem; font-size: 0.875rem; }
      .lg { width: 3.25rem; height: 3.25rem; font-size: 1.0625rem; }
      .xl { width: 4.5rem; height: 4.5rem; font-size: 1.375rem; }

      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        border-radius: inherit;
        object-fit: cover;
      }

      .status {
        position: absolute;
        inset-inline-end: 0;
        bottom: 0;
        width: 28%;
        height: 28%;
        min-width: 0.5rem;
        min-height: 0.5rem;
        border: 2px solid var(--color-background);
        border-radius: var(--radius-full);
      }

      .online { background: var(--color-success); }
      .away { background: var(--color-warning); }
      .busy { background: var(--color-error); }
      .offline { background: var(--color-border); }
    `}}C("nx-avatar",ai);const Jn=ee({base:"alert",variants:{variant:{default:"default",info:"info",success:"success",warning:"warning",destructive:"destructive"}},defaultVariants:{variant:"default"}}),Zn={default:"info",info:"info",success:"success",warning:"warning",destructive:"error"};class li extends P{static get observedAttributes(){return["variant","title","icon","dismissible"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}dismiss(){this.dispatchEvent(new CustomEvent("dismiss",{bubbles:!0,composed:!0,cancelable:!0}))&&this.remove()}render(){const e=this.getProp("variant","default"),t=this.getProp("title"),r=this.getProp("icon"),i=r===!1||r==="none"?null:typeof r=="string"&&r||Zn[e],s=e==="destructive"||e==="warning";return g("div",{part:"alert",class:Jn({variant:e}),role:s?"alert":"status",children:[i&&c("span",{class:"icon",part:"icon","aria-hidden":"true",html:k.get(i)}),g("div",{class:"body",children:[t&&c("div",{class:"title",part:"title",children:t}),c("div",{class:"description",part:"description",children:c("slot",{})})]}),this.getProp("dismissible",!1)&&c("button",{type:"button",class:"close",part:"close","aria-label":this.t("dismiss"),html:k.get("close"),onClick:()=>this.dismiss()})]})}styles(){return`
      :host { display: block; }

      .alert {
        display: flex;
        gap: 0.75rem;
        padding: 0.875rem 1rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background: var(--color-surface);
        color: var(--color-text);
        font-size: 0.875rem;
      }

      .icon { display: inline-flex; flex-shrink: 0; margin-top: 0.0625rem; font-size: 1rem; }
      .body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.25rem; }
      .title { font-weight: 600; line-height: 1.3; }
      .description { color: var(--color-text-secondary); line-height: 1.5; }

      .info { border-color: color-mix(in srgb, var(--color-info) 35%, var(--color-border)); }
      .info .icon, .info .title { color: var(--color-info-text); }
      .success { border-color: color-mix(in srgb, var(--color-success) 35%, var(--color-border)); }
      .success .icon, .success .title { color: var(--color-success-text); }
      .warning {
        border-color: color-mix(in srgb, var(--color-warning) 45%, var(--color-border));
        background: color-mix(in srgb, var(--color-warning) 6%, var(--color-surface));
      }
      .warning .icon, .warning .title { color: var(--color-warning-text); }
      .destructive {
        border-color: color-mix(in srgb, var(--color-error) 45%, var(--color-border));
        background: color-mix(in srgb, var(--color-error) 6%, var(--color-surface));
      }
      .destructive .icon, .destructive .title { color: var(--color-error-text); }

      .close {
        display: inline-flex;
        align-self: flex-start;
        margin: -0.25rem -0.375rem 0 0;
        padding: 0.25rem;
        border: 0;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text-secondary);
        font-size: 1rem;
        cursor: pointer;
      }

      .close:hover { background: var(--color-accent); color: var(--color-text); }
    `}}C("nx-alert",li);function ci(n,e){const t=e.trim().toLowerCase();if(!t)return 1;const r=n.text.toLowerCase();if(r.startsWith(t))return 5;if(r.split(/[\s\-_/.]+/).some(s=>s.startsWith(t)))return 4;if(r.includes(t))return 3;if(n.keywords?.some(s=>s.toLowerCase().includes(t)))return 2;let i=0;for(const s of r)s===t[i]&&i++;return i===t.length?1:0}class di extends P{static get observedAttributes(){return["placeholder","empty-text"]}items=[];visible=[];active=0;query="";constructor(){super(),this.attachShadow({mode:"open",delegatesFocus:!0})}initializeState(){}setItems(e){this.items=e??[],this.filter(this.query),this.scheduleUpdate()}getItems(){return this.items}focus(e){this.$("input")?.focus(e)}filter(e){this.query=e,this.visible=this.items.map((t,r)=>({item:t,index:r,score:ci(t,e)})).filter(t=>t.score>0).sort((t,r)=>(e.trim()?r.score-t.score:0)||t.index-r.index).map(t=>t.item),this.visible=this.groups().flatMap(([,t])=>t),this.active=Math.max(0,this.visible.findIndex(t=>!t.disabled))}run(e){!e||e.disabled||(e.handler?.(e),this.emit("select",{item:e}))}move(e){const t=this.visible.length;if(!t)return;let r=this.active;for(let i=0;i<t&&(r=(r+e+t)%t,!!this.visible[r].disabled);i++);this.active=r,this.renderList()}onKeyDown(e){const t={ArrowDown:()=>this.move(1),ArrowUp:()=>this.move(-1),Home:()=>{this.active=-1,this.move(1)},End:()=>{this.active=0,this.move(-1)},Enter:()=>this.run(this.visible[this.active])};t[e.key]&&(e.preventDefault(),t[e.key]())}groups(){const e=new Map;return this.visible.forEach(t=>{const r=t.group??"";e.has(r)||e.set(r,[]),e.get(r).push(t)}),Array.from(e)}renderList(){const e=this.$(".list"),t=this.$("input");if(!e||!t)return;const r=s=>`cmd-${s}`;let i=0;e.replaceChildren(...this.visible.length?this.groups().map(([s,o])=>g("div",{role:"group",class:"group",part:"group","aria-label":s||void 0,children:[s&&c("div",{class:"heading",part:"heading","aria-hidden":"true",children:s}),o.map(a=>{const l=i++;return g("div",{role:"option",id:r(l),part:"item",class:["item",{active:l===this.active}],"aria-selected":String(l===this.active),"aria-disabled":a.disabled?"true":void 0,onPointerDown:d=>d.preventDefault(),onPointerMove:()=>{this.active!==l&&!a.disabled&&(this.active=l,this.renderList())},onClick:()=>this.run(a),children:[a.icon&&c("span",{class:"icon","aria-hidden":"true",html:k.get(a.icon)}),c("span",{class:"text",children:a.text}),a.shortcut&&c("kbd",{class:"shortcut",part:"shortcut",children:a.shortcut})]})})]})):[c("div",{class:"empty",part:"empty",role:"status",children:this.getProp("empty-text")||this.t("command.empty")})]),this.visible[this.active]?(t.setAttribute("aria-activedescendant",r(this.active)),Fe(e,e.querySelector(`#${r(this.active)}`))):t.removeAttribute("aria-activedescendant")}render(){return g("div",{class:"command",part:"command",children:[g("div",{class:"search",part:"search",children:[c("span",{class:"icon","aria-hidden":"true",html:k.get("search")}),c("input",{type:"text",part:"input",role:"combobox","aria-expanded":"true","aria-controls":"list","aria-autocomplete":"list",autocomplete:"off",spellcheck:!1,"aria-label":this.getProp("placeholder")||this.t("command.placeholder"),placeholder:this.getProp("placeholder")||this.t("command.placeholder"),value:this.query,onInput:e=>{this.filter(e.target.value),this.renderList()},onKeyDown:e=>this.onKeyDown(e)})]}),c("div",{class:"list",id:"list",part:"list",role:"listbox","aria-label":this.t("command.commands")})]})}afterRender(){this.renderList()}styles(){return`
      :host { display: block; }

      .command {
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border-radius: inherit;
        background: var(--color-surface);
        color: var(--color-text);
        font-size: 0.875rem;
      }

      .search {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0 0.875rem;
        border-bottom: 1px solid var(--color-border);
        color: var(--color-text-secondary);
      }

      input {
        flex: 1;
        height: 2.875rem;
        border: 0;
        outline: none;
        background: transparent;
        color: var(--color-text);
        font: inherit;
      }

      input::placeholder { color: var(--color-text-secondary); }
      input:focus-visible { outline: none; box-shadow: none; }

      .list {
        position: relative; /* offsetTop of items is relative to the list (keepInView) */
        max-height: min(22rem, 60vh);
        overflow-y: auto;
        padding: 0.25rem;
      }

      .group + .group { border-top: 1px solid var(--color-border); margin-top: 0.25rem; padding-top: 0.25rem; }

      .heading {
        padding: 0.375rem 0.5rem;
        color: var(--color-text-secondary);
        font-size: 0.75rem;
        font-weight: 500;
      }

      .item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem;
        border-radius: var(--radius-sm);
        cursor: pointer;
        user-select: none;
      }

      .item.active { background: var(--color-accent); }
      .item[aria-disabled="true"] { opacity: 0.5; cursor: not-allowed; }
      .icon { display: inline-flex; font-size: 1rem; color: var(--color-text-secondary); }
      .text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

      .shortcut {
        color: var(--color-text-secondary);
        font-family: inherit;
        font-size: 0.75rem;
        letter-spacing: 0.08em;
      }

      .empty { padding: 1.5rem 0.5rem; color: var(--color-text-secondary); text-align: center; }
    `}}C("nx-command",di);function nt(n,e={}){const t=O.build({xtype:"modal",destroyOnClose:!0,closable:!1,flush:!0,size:"md",label:e.label??"Command palette"}),r=O.build({xtype:"command",placeholder:e.placeholder,emptyText:e.emptyText,items:n});r.addEventListener("select",s=>t.close(s.detail.item)),t.appendChild(r);const i=t.open().then(s=>s??null);return requestAnimationFrame(()=>r.focus()),i}function Qn(n,e){const t=e.toLowerCase().split("+"),r=t.pop(),i=/mac|iphone|ipad/i.test(navigator.platform||navigator.userAgent),s={meta:t.includes("meta")||t.includes("mod")&&i,ctrl:t.includes("ctrl")||t.includes("mod")&&!i,alt:t.includes("alt"),shift:t.includes("shift")};return n.key.toLowerCase()===r&&n.metaKey===s.meta&&n.ctrlKey===s.ctrl&&n.altKey===s.alt&&n.shiftKey===s.shift}let It=!1;nt.bind=(n,e,t={})=>{const r=i=>{!Qn(i,n)||It||(i.preventDefault(),It=!0,nt(typeof e=="function"?e():e,t).finally(()=>It=!1))};return document.addEventListener("keydown",r),()=>document.removeEventListener("keydown",r)};const eo=ee({base:"progress",variants:{variant:{default:"",success:"success",warning:"warning",error:"error",info:"info"},size:{sm:"sm",md:"md",lg:"lg"}},defaultVariants:{variant:"default",size:"md"}});class hi extends P{static get observedAttributes(){return["value","max","label","show-label","show-value","variant","size","striped","animated","indeterminate"]}constructor(e){super(),this.attachShadow({mode:"open"}),e&&this.configure(e)}initializeState(){}render(){const e=this.getValue(),t=this.getMax(),r=this.getProp("label",""),i=this.getProp("show-value",!1),s=this.getProp("indeterminate",!1),o=this.getPercentage();return g("div",{part:"progress",class:eo({variant:this.getProp("variant"),size:this.getProp("size")}),children:[(r||i&&!s)&&g("div",{class:"meta",part:"label",children:[c("span",{children:r}),i&&!s&&g("span",{class:"value",children:[Math.round(o),"%"]})]}),c("div",{class:"track",part:"track",role:"progressbar","aria-label":r||this.t("progress.label"),"aria-valuemin":"0","aria-valuemax":t,"aria-valuenow":s?void 0:e,children:c("div",{part:"bar",class:["bar",{striped:this.getProp("striped",!1),animated:this.getProp("animated",!1),indeterminate:s}],style:s?void 0:{width:`${o}%`}})})]})}styles(){return`
      :host { display: block; }

      .progress {
        --progress-height: 0.5rem;
        --progress-color: var(--color-primary);
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
      }

      .sm { --progress-height: 0.375rem; }
      .lg { --progress-height: 0.75rem; }

      .success { --progress-color: var(--color-success); }
      .warning { --progress-color: var(--color-warning); }
      .error { --progress-color: var(--color-error); }
      .info { --progress-color: var(--color-info); }

      .meta {
        display: flex;
        justify-content: space-between;
        font-size: 0.8125rem;
      }

      .value { color: var(--color-text-secondary); font-variant-numeric: tabular-nums; }

      .track {
        position: relative;
        height: var(--progress-height);
        overflow: hidden;
        border-radius: 9999px;
        background: var(--color-muted);
      }

      .bar {
        height: 100%;
        border-radius: inherit;
        background: var(--progress-color);
        transition: width 0.4s var(--transition-easing);
      }

      .striped {
        background-image: linear-gradient(45deg,
          color-mix(in srgb, var(--color-background) 25%, transparent) 25%, transparent 25%, transparent 50%,
          color-mix(in srgb, var(--color-background) 25%, transparent) 50%, color-mix(in srgb, var(--color-background) 25%, transparent) 75%,
          transparent 75%, transparent);
        background-size: 1rem 1rem;
      }

      .animated { animation: stripes 1s linear infinite; }
      @keyframes stripes { from { background-position: 1rem 0; } to { background-position: 0 0; } }

      .indeterminate {
        width: 40%;
        animation: indeterminate 1.4s var(--transition-easing) infinite;
      }

      @keyframes indeterminate {
        from { transform: translateX(-100%); }
        to { transform: translateX(250%); }
      }
    `}setValue(e){this.setAttribute("value",String(e))}getValue(){return Number(this.getProp("value",0))||0}setMax(e){this.setAttribute("max",String(e))}getMax(){return Number(this.getProp("max",100))||100}getPercentage(){return Math.max(0,Math.min(100,this.getValue()/this.getMax()*100))}increment(e=1){this.setValue(this.getValue()+e)}complete(){this.setValue(this.getMax())}reset(){this.setValue(0)}}C("nx-progress",hi);const to=ee({base:"skeleton",variants:{variant:{text:"text",circular:"circle",circle:"circle",rectangular:"rect"},animation:{pulse:"pulse",wave:"wave",none:""}},defaultVariants:{variant:"text",animation:"pulse"}}),ui=n=>n==null||n===""?void 0:typeof n=="number"?`${n}px`:String(n);class pi extends P{static get observedAttributes(){return["variant","width","height","animation","count"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}render(){const e=Math.max(1,Number(this.getProp("count",1))||1),t=to({variant:this.getProp("variant"),animation:this.getProp("animation")}),r={width:ui(this.getProp("width")),height:ui(this.getProp("height"))};return c("div",{class:"stack","aria-hidden":"true",children:Array.from({length:e},(i,s)=>c("div",{part:"skeleton",class:t,style:{...r,width:r.width??(e>1&&s===e-1?"60%":void 0)}}))})}styles(){return`
      :host { display: block; }
      /* Fill the line, also inside flex rows (a % width of a shrink-to-fit host is 0) */
      :host(:not([variant="circle"]):not([variant="circular"])) { width: 100%; min-width: 0; }

      .stack {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .skeleton {
        position: relative;
        overflow: hidden;
        background: var(--color-muted);
      }

      .text { height: 0.875rem; border-radius: var(--radius-sm); }
      .circle { width: 2.5rem; height: 2.5rem; border-radius: 9999px; }
      .rect { height: 5rem; border-radius: var(--radius-md); }

      .pulse { animation: skeleton-pulse 1.8s ease-in-out infinite; }

      .wave::after {
        content: '';
        position: absolute;
        inset: 0;
        transform: translateX(-100%);
        background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--color-surface) 60%, transparent), transparent);
        animation: skeleton-wave 1.5s linear infinite;
      }

      @keyframes skeleton-pulse {
        50% { opacity: 0.5; }
      }

      @keyframes skeleton-wave {
        to { transform: translateX(100%); }
      }
    `}}C("nx-skeleton",pi);const ro=ee({base:"spinner",variants:{size:{sm:"sm",md:"md",lg:"lg",xl:"xl"}},defaultVariants:{size:"md"}});class fi extends P{static get observedAttributes(){return["size","color","thickness","speed","label","text"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}render(){const e=this.getProp("color"),t=this.getProp("thickness",4),r=this.getProp("text");return g("div",{part:"container",class:ro({size:this.getProp("size")}),role:"status","aria-label":this.getProp("label")||this.t("loading"),style:e?{"--spinner-color":e}:void 0,children:[g("svg",{class:"ring",viewBox:"0 0 50 50",style:{animationDuration:`${this.getProp("speed",.8)}s`},children:[c("circle",{class:"track",cx:"25",cy:"25",r:"20",fill:"none","stroke-width":t}),c("circle",{class:"arc",cx:"25",cy:"25",r:"20",fill:"none","stroke-width":t})]}),r&&c("span",{class:"text",part:"text",children:r})]})}styles(){return`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }

      .spinner {
        --spinner-size: 1.5rem;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        color: var(--spinner-color, var(--color-primary));
      }

      .sm { --spinner-size: 1rem; font-size: 0.75rem; }
      .md { --spinner-size: 1.5rem; font-size: 0.8125rem; }
      .lg { --spinner-size: 2.5rem; font-size: 0.875rem; }
      .xl { --spinner-size: 3.5rem; font-size: 1rem; }

      .ring {
        width: var(--spinner-size);
        height: var(--spinner-size);
        animation: spin linear infinite;
      }

      .track { stroke: var(--color-muted); }

      .arc {
        stroke: currentColor;
        stroke-linecap: round;
        stroke-dasharray: 90 126;
        animation: dash 1.4s ease-in-out infinite;
      }

      .text { color: var(--color-text-secondary); }

      @keyframes spin { to { transform: rotate(360deg); } }

      @keyframes dash {
        0% { stroke-dasharray: 1 126; stroke-dashoffset: 0; }
        50% { stroke-dasharray: 90 126; stroke-dashoffset: -35; }
        100% { stroke-dasharray: 90 126; stroke-dashoffset: -124; }
      }
    `}}C("nx-spinner",fi);class mi extends P{static get observedAttributes(){return["current","orientation","clickable","label"]}observer=null;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}steps(){return Array.from(this.children).filter(e=>e.localName==="nx-step")}getCurrent(){const e=Math.floor(Number(this.getProp("current",0)));return Math.min(Math.max(Number.isFinite(e)?e:0,0),Math.max(0,this.steps().length-1))}goTo(e){const t=Math.min(Math.max(Math.floor(e)||0,0),Math.max(0,this.steps().length-1));t!==this.getCurrent()&&(this.setAttribute("current",String(t)),this.emit("step-change",{index:t}))}next(){this.goTo(this.getCurrent()+1)}previous(){this.goTo(this.getCurrent()-1)}afterConnect(){this.observer?.disconnect(),this.observer=new MutationObserver(()=>this.scheduleUpdate()),this.observer.observe(this,{childList:!0,attributes:!0,subtree:!0,attributeFilter:["title","description","status"]})}cleanup(){this.observer?.disconnect(),this.observer=null}render(){const e=this.steps(),t=this.getCurrent(),r=!!this.getProp("clickable",!1);return c("ol",{part:"stepper",class:"stepper","aria-label":this.getProp("label")||this.t("stepper.label"),children:e.map((i,s)=>{const a=i.getAttribute("status")==="error"?"error":s<t?"complete":s===t?"current":"upcoming",l=i.getAttribute("title")??"",d=i.getAttribute("description"),h=!!(r&&s<=t&&s!==t),u=c("span",{class:"marker",part:"marker","aria-hidden":"true",children:a==="complete"?c("span",{class:"icon",html:k.get("check")}):a==="error"?"!":String(s+1)}),m=g("span",{class:"text",children:[c("span",{class:"title",part:"title",children:l}),d&&c("span",{class:"description",part:"description",children:d}),c("span",{class:"sr-only",children:`. ${this.t("stepper.step",{n:s+1,total:e.length})}, ${this.t(`stepper.${a}`)}`})]});return c("li",{class:["step",a],part:`step ${a}`,"aria-current":s===t?"step":void 0,children:h?g("button",{type:"button",class:"step-button",onClick:()=>this.goTo(s),children:[u,m]}):g("span",{class:"step-static",children:[u,m]})})})})}styles(){const e=t=>`
      ${t} .stepper { flex-direction: column; gap: 0; }
      ${t} .step { flex: none; padding-bottom: 1.25rem; }
      ${t} .step:last-child { padding-bottom: 0; }
      ${t} .step:not(:last-child)::after {
        position: absolute;
        flex: none;
        min-width: 0;
        inset-block: 1.75rem 0;
        inset-inline-start: calc(0.875rem - 1px);
        width: 2px;
        height: auto;
        margin: 0;
      }
      ${t} .step:not(:last-child) .text { padding-inline-end: 0; }
    `;return`
      :host { display: block; font-size: 0.875rem; container-type: inline-size; }

      .stepper { display: flex; margin: 0; padding: 0; list-style: none; }
      .step { position: relative; display: flex; align-items: flex-start; flex: 1 1 0; min-width: 0; }
      .step:last-child { flex: 0 1 auto; }
      .step-button, .step-static { display: flex; align-items: flex-start; gap: 0.75rem; min-width: 0; padding: 0; border: none; background: transparent; color: inherit; font: inherit; text-align: start; }
      .step-button { cursor: pointer; border-radius: var(--radius-md); }
      .step-button:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring); }

      .marker {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 1.75rem;
        height: 1.75rem;
        border: 2px solid var(--color-border);
        border-radius: var(--radius-full);
        background: var(--color-background);
        color: var(--color-text-secondary);
        font-size: 0.8125rem;
        font-weight: 600;
        transition: background-color var(--transition-duration), border-color var(--transition-duration);
      }

      .icon { display: inline-flex; font-size: 0.875rem; }
      .complete .marker { border-color: var(--color-primary); background: var(--color-primary); color: var(--color-primary-foreground); }
      .current .marker { border-color: var(--color-primary); color: var(--color-text); }
      .error .marker { border-color: var(--color-error); background: color-mix(in srgb, var(--color-error) 12%, var(--color-background)); color: var(--color-error-text); }

      .text { display: flex; flex-direction: column; min-width: 0; padding-top: 0.125rem; }
      .title { font-weight: 500; color: var(--color-text); overflow-wrap: break-word; }
      .upcoming .title { color: var(--color-text-secondary); }
      .error .title { color: var(--color-error-text); }
      .description { color: var(--color-text-secondary); font-size: 0.8125rem; overflow-wrap: break-word; }

      /* The connector is a flex item after the text, so it never runs through it */
      .step:not(:last-child)::after {
        content: '';
        flex: 1 1 1rem;
        min-width: 1rem;
        height: 2px;
        margin: 0.8125rem 0.75rem 0;
        background: var(--color-border);
      }

      .step.complete:not(:last-child)::after { background: var(--color-primary); }

      ${e(':host([orientation="vertical"])')}
      @container (max-width: 34rem) {
        ${e(":host")}
      }

      .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    `}}C("nx-stepper",mi);const ot=600,at=300,ae={top:16,right:16,bottom:32,left:48},io="http://www.w3.org/2000/svg",Ae=["--color-primary","--color-info","--color-success","--color-warning","--color-error"],gi=500;function J(n,e={},t){const r=document.createElementNS(io,n);for(const[i,s]of Object.entries(e))r.setAttribute(i,String(s));return t!==void 0&&(r.textContent=t),r}function bi(n,e,t=5){if(!Number.isFinite(n)||!Number.isFinite(e))return{min:0,max:1,step:.2};n=Math.min(n,0),e=Math.max(e,0),n===e&&(e=n+1);const r=(e-n)/t,i=10**Math.floor(Math.log10(r)),s=r/i,o=(s<=1?1:s<=2?2:s<=5?5:10)*i;return{min:Math.floor(n/o)*o,max:Math.ceil(e/o)*o,step:o}}class vi extends P{static get observedAttributes(){return["type","labels","series","data","label","hide-legend"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}json(e){const t=this.getProp(e);if(!(t==null||t==="")){if(typeof t!="string")return t;try{return JSON.parse(t)}catch{return}}}model(){const e=l=>typeof l=="number"&&Number.isFinite(l)?l:Number.isFinite(Number(l))&&l!==""&&l!=null?Number(l):0,t=this.json("data");if(Array.isArray(t)){const l=t.slice(0,gi).filter(d=>d&&typeof d=="object");return{labels:l.map(d=>String(d.label??"")),series:[{name:this.getProp("label","")||this.t("chart.value"),data:l.map(d=>e(d.value))}]}}const r=this.json("labels"),i=this.json("series");if(!Array.isArray(i))return{labels:[],series:[]};const s=i.filter(l=>l&&Array.isArray(l.data)).slice(0,12),o=Math.min(gi,Math.max(Array.isArray(r)?r.length:0,...s.map(l=>l.data.length),0));return{labels:Array.from({length:o},(l,d)=>String((Array.isArray(r)?r[d]:void 0)??d+1)),series:s.map(l=>({name:String(l.name??""),data:Array.from({length:o},(d,h)=>e(l.data[h]))}))}}fmt(e,t=Math.abs(e)>=1e4){try{return new Intl.NumberFormat(this.locale(),{maximumFractionDigits:2,notation:t?"compact":"standard"}).format(e)}catch{return String(e)}}render(){const{labels:e,series:t}=this.model(),r=this.getProp("type","bar"),i=this.getProp("label",""),s=r==="donut",o=e.length===0||t.length===0,a=!this.getProp("hide-legend",!1)&&!o&&(s||t.length>1),l=J("svg",{viewBox:`0 0 ${ot} ${at}`,class:"plot","aria-hidden":"true",focusable:"false"});return o||(s?this.drawDonut(l,e,t[0]):this.drawAxes(l,r,e,t)),g("figure",{part:"chart",class:"chart",children:[i&&c("figcaption",{class:"caption",part:"caption",children:i}),o?c("p",{class:"empty",part:"empty",children:this.t("chart.empty")}):c("div",{class:"figure",role:"img","aria-label":i||this.t("chart.label"),children:l}),a&&c("ul",{class:"legend",part:"legend",children:(s?e.map((d,h)=>({name:d,i:h})):t.map((d,h)=>({name:d.name,i:h}))).map(({name:d,i:h})=>g("li",{children:[c("span",{class:"swatch",style:{background:`var(${Ae[h%Ae.length]})`},"aria-hidden":"true"}),d]}))}),!o&&g("table",{class:"sr-only",children:[c("caption",{children:i||this.t("chart.label")}),c("thead",{children:g("tr",{children:[c("th",{scope:"col"}),(s?[t[0]]:t).map(d=>c("th",{scope:"col",children:d.name}))]})}),c("tbody",{children:e.map((d,h)=>g("tr",{children:[c("th",{scope:"row",children:d}),(s?[t[0]]:t).map(u=>c("td",{children:this.fmt(u.data[h])}))]}))})]})]})}drawAxes(e,t,r,i){const s=i.flatMap(x=>x.data),o=bi(Math.min(...s),Math.max(...s)),a=ot-ae.left-ae.right,l=at-ae.top-ae.bottom,d=x=>ae.top+l-(x-o.min)/(o.max-o.min)*l,h=r.length,u=a/h,m=Math.max(Math.abs(o.min),Math.abs(o.max))>=1e4,f=x=>ae.left+u*x+u/2;for(let x=o.min;x<=o.max+o.step/2;x+=o.step)e.append(J("line",{x1:ae.left,x2:ot-ae.right,y1:d(x),y2:d(x),class:x===0?"zero":"grid"})),e.append(J("text",{x:ae.left-8,y:d(x),class:"tick","text-anchor":"end","dominant-baseline":"middle"},this.fmt(Math.round(x*1e6)/1e6,m)));const v=Math.ceil(h/Math.max(1,Math.floor(a/56)));r.forEach((x,A)=>{A%v===0&&e.append(J("text",{x:f(A),y:at-ae.bottom+18,class:"tick","text-anchor":"middle"},x))});const w=t==="bar",b=Math.min(u*.8,56*i.length);i.forEach((x,A)=>{const S=`var(${Ae[A%Ae.length]})`,E=x.data.map(($,N)=>[f(N),d($)]);if(w){const $=b/i.length;x.data.forEach((N,z)=>{const R=f(z)-b/2+$*A,ie=Math.min(d(N),d(0));e.append(this.mark(J("rect",{x:R+1,y:ie,width:Math.max(1,$-2),height:Math.max(1,Math.abs(d(N)-d(0))),rx:2,fill:S,class:"mark"}),`${r[z]}, ${x.name}: ${this.fmt(N)}`))});return}const M=E.map(([$,N],z)=>`${z?"L":"M"}${$.toFixed(1)} ${N.toFixed(1)}`).join("");t==="area"&&e.append(J("path",{d:`${M}L${E[h-1][0].toFixed(1)} ${d(0)}L${E[0][0].toFixed(1)} ${d(0)}Z`,fill:S,opacity:.18})),e.append(J("path",{d:M,fill:"none",stroke:S,"stroke-width":2.5,"stroke-linejoin":"round","stroke-linecap":"round"})),E.forEach(([$,N],z)=>{if(h>60)return;const R=A%3===0?J("circle",{cx:$,cy:N,r:4}):A%3===1?J("rect",{x:$-4,y:N-4,width:8,height:8}):J("path",{d:`M${$} ${N-5}L${$+5} ${N+4}L${$-5} ${N+4}Z`});R.setAttribute("fill",S),R.setAttribute("class","mark point"),e.append(this.mark(R,`${r[z]}, ${x.name}: ${this.fmt(x.data[z])}`))})})}mark(e,t){return e.append(J("title",{},t)),e}drawDonut(e,t,r){const i=r.data.map(u=>Math.max(0,u)),s=i.reduce((u,m)=>u+m,0),o=ot/2,a=at/2,l=120,d=74;if(s<=0)return;let h=-Math.PI/2;i.forEach((u,m)=>{if(u<=0)return;const f=Math.min(u/s,.9999)*Math.PI*2,v=h+f,w=(A,S)=>`${(o+A*Math.cos(S)).toFixed(2)} ${(a+A*Math.sin(S)).toFixed(2)}`,b=f>Math.PI?1:0,x=`M${w(l,h)}A${l} ${l} 0 ${b} 1 ${w(l,v)}L${w(d,v)}A${d} ${d} 0 ${b} 0 ${w(d,h)}Z`;e.append(this.mark(J("path",{d:x,fill:`var(${Ae[m%Ae.length]})`,class:"mark slice",stroke:"var(--color-background)","stroke-width":2}),`${t[m]}: ${this.fmt(r.data[m])} (${Math.round(u/s*100)}%)`)),h=v}),e.append(J("text",{x:o,y:a,class:"total","text-anchor":"middle","dominant-baseline":"middle"},this.fmt(s)))}styles(){return`
      :host { display: block; }
      .chart { margin: 0; }
      .caption { margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9375rem; color: var(--color-text); }
      .figure { width: 100%; }
      .plot { display: block; width: 100%; height: auto; overflow: visible; }
      .grid { stroke: var(--color-border); stroke-width: 1; stroke-dasharray: 3 4; }
      .zero { stroke: var(--color-text-secondary); stroke-width: 1; }
      .tick { fill: var(--color-text-secondary); font-size: 14px; font-variant-numeric: tabular-nums; }
      .total { fill: var(--color-text); font-size: 28px; font-weight: 600; }
      .mark { transition: opacity var(--transition-duration); }
      .mark:hover { opacity: 0.75; }
      .legend { display: flex; flex-wrap: wrap; gap: 0.25rem 1rem; margin: 0.5rem 0 0; padding: 0; list-style: none; font-size: 0.8125rem; color: var(--color-text-secondary); }
      .legend li { display: inline-flex; align-items: center; gap: 0.375rem; }
      .swatch { width: 0.75rem; height: 0.75rem; border-radius: 2px; }
      .empty { margin: 0; padding: 2rem 0; text-align: center; color: var(--color-text-secondary); }
      .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    `}}C("nx-chart",vi);const so={success:"check",error:"x",warning:"warning",info:"info"};class yi extends P{static get observedAttributes(){return["label","reverse"]}observer=null;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}items(){return Array.from(this.children).filter(e=>e.localName==="nx-timeline-item")}afterConnect(){this.observer?.disconnect(),this.observer=new MutationObserver(()=>this.scheduleUpdate()),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["title","time","status","icon"]})}cleanup(){this.observer?.disconnect(),this.observer=null}when(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return e;const r=/[T ]\d{1,2}:\d{2}/.test(e);try{return new Intl.DateTimeFormat(this.locale(),r?{dateStyle:"medium",timeStyle:"short"}:{dateStyle:"medium"}).format(t)}catch{return e}}render(){const e=this.items();return this.getProp("reverse",!1)&&e.reverse(),c("ol",{part:"timeline",class:"timeline","aria-label":this.getProp("label")||this.t("timeline.label"),children:e.map(t=>{const r=t.getAttribute("status")||"default",i=t.getAttribute("time"),s=t.getAttribute("icon")||so[r],o=(t.textContent??"").trim();return g("li",{class:["item",r],part:`item ${r}`,children:[c("span",{class:"marker",part:"marker","aria-hidden":"true",children:s&&c("span",{class:"icon",html:k.get(s)})}),g("div",{class:"content",children:[g("div",{class:"head",children:[c("span",{class:"title",part:"title",children:t.getAttribute("title")??""}),r!=="default"&&c("span",{class:"sr-only",children:`(${this.t(`timeline.${r}`)})`}),i&&c("time",{class:"time",part:"time",datetime:i,children:this.when(i)})]}),o&&c("p",{class:"body",part:"body",children:o})]})]})})})}styles(){return`
      :host { display: block; font-size: 0.875rem; }
      .timeline { margin: 0; padding: 0; list-style: none; }
      .item { --dot: var(--color-border); position: relative; display: flex; gap: 0.875rem; padding-bottom: 1.25rem; }
      .item:last-child { padding-bottom: 0; }
      .success { --dot: var(--color-success); }
      .warning { --dot: var(--color-warning); }
      .error { --dot: var(--color-error); }
      .info { --dot: var(--color-info); }

      .marker { position: relative; z-index: 1; display: inline-flex; flex: none; align-items: center; justify-content: center; width: 1.25rem; height: 1.25rem; margin-top: 0.0625rem; border: 2px solid var(--dot); border-radius: var(--radius-full); background: var(--color-background); color: var(--dot); }
      .icon { display: inline-flex; width: 0.75rem; height: 0.75rem; }
      .icon svg { width: 100%; height: 100%; }
      .item:not(.default) .marker { background: var(--dot); color: var(--color-background); }

      /* The line joining one marker to the next */
      .item:not(:last-child)::before { content: ''; position: absolute; inset-block: 1.375rem 0; inset-inline-start: calc(0.625rem - 1px); width: 2px; background: var(--color-border); }

      .content { min-width: 0; flex: 1; }
      .head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.125rem 0.75rem; }
      .title { font-weight: 500; color: var(--color-text); overflow-wrap: anywhere; }
      .time { color: var(--color-text-secondary); font-size: 0.8125rem; font-variant-numeric: tabular-nums; }
      .body { margin: 0.125rem 0 0; color: var(--color-text-secondary); overflow-wrap: anywhere; }
      .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    `}}C("nx-timeline",yi);const xi=n=>String(n).padStart(2,"0"),j=n=>`${n.getFullYear()}-${xi(n.getMonth()+1)}-${xi(n.getDate())}`,K=(n,e)=>new Date(n.getFullYear(),n.getMonth(),n.getDate()+e);function pe(n,e){const t=new Date(n.getFullYear(),n.getMonth()+e,1),r=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();return new Date(t.getFullYear(),t.getMonth(),Math.min(n.getDate(),r))}function X(n){const e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(n??"");if(!e)return null;const t=new Date(Number(e[1]),Number(e[2])-1,Number(e[3]));return j(t)===n?t:null}function wi(n){try{const e=new Intl.Locale(n),t=typeof e.getWeekInfo=="function"?e.getWeekInfo():e.weekInfo;if(t?.firstDay)return t.firstDay%7}catch{}return/-(US|CA|JP|BR|MX|IL|KR|TW|PH|IN)$/i.test(n)||n==="en"?0:1}const no=2e3;class ki extends P{static get observedAttributes(){return["value","month","events","min","max","first-day","label","hide-agenda"]}focusDate=null;uid=`c${Math.random().toString(36).slice(2,8)}`;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}get value(){return X(this.getProp("value",""))?String(this.getProp("value")):""}set value(e){e?this.setAttribute("value",String(e)):this.removeAttribute("value")}showMonth(e){const t=X(e);t&&(this.focusDate=t,this.draw(),this.emit("month-change",{month:e.slice(0,7)}))}onAttributeChange(e){e==="value"&&(this.focusDate=X(this.value)??this.focusDate),e==="month"&&(this.focusDate=X(this.getProp("month"))??this.focusDate)}firstDay(){const e=this.getProp("first-day");return e!=null&&String(e)!==""&&Number.isFinite(Number(e))?(Math.floor(Number(e))%7+7)%7:wi(this.locale())}format(e,t){try{return new Intl.DateTimeFormat(this.locale(),t).format(e)}catch{return j(e)}}eventsByDay(){let e=this.getProp("events");if(typeof e=="string")try{e=JSON.parse(e)}catch{e=[]}const t=new Map;if(!Array.isArray(e))return t;for(const r of e.slice(0,no)){if(!r||typeof r!="object"||!X(r.date))continue;const i=t.get(r.date)??[];i.push(r),t.set(r.date,i)}return t}outOfRange(e){const t=this.getProp("min"),r=this.getProp("max");return!!t&&e<String(t)||!!r&&e>String(r)}select(e){const t=j(e);this.outOfRange(t)||(this.focusDate=e,this.setAttribute("value",t),this.draw(),this.focusDay(),this.emit("select",{value:t,events:this.eventsByDay().get(t)??[]}))}move(e){const t=this.focusDate;this.focusDate=e,this.draw(),this.focusDay(),(!t||t.getMonth()!==e.getMonth()||t.getFullYear()!==e.getFullYear())&&this.emit("month-change",{month:j(e).slice(0,7)})}focusDay(){this.focusDate&&this.$(`.day[data-date="${j(this.focusDate)}"]`)?.focus({preventScroll:!0})}onKey(e){const t=this.focusDate;if(!t)return;const r=(t.getDay()-this.firstDay()+7)%7,i={ArrowLeft:()=>K(t,G("ArrowLeft",this)),ArrowRight:()=>K(t,G("ArrowRight",this)),ArrowUp:()=>K(t,-7),ArrowDown:()=>K(t,7),Home:()=>K(t,-r),End:()=>K(t,6-r),PageUp:()=>pe(t,e.shiftKey?-12:-1),PageDown:()=>pe(t,e.shiftKey?12:1)};i[e.key]?(e.preventDefault(),this.move(i[e.key]())):(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.select(t))}render(){return g("div",{part:"calendar",class:"calendar",role:"group","aria-label":this.getProp("label")||this.t("calendar.label"),children:[c("div",{class:"grid-host"}),c("div",{class:"agenda-host"})]})}update(){const e=this.shadowRoot?.activeElement;this.refocus=!!e&&e.classList.contains("day"),super.update()}refocus=!1;afterRender(){this.focusDate??=X(this.value)??X(this.getProp("month"))??new Date,this.draw(),this.refocus&&this.focusDay(),this.refocus=!1}draw(){const e=this.$(".grid-host"),t=this.$(".agenda-host");if(!e||!t||!this.focusDate)return;const r=this.focusDate,i=r.getFullYear(),s=r.getMonth(),o=this.firstDay(),a=K(new Date(i,s,1),-((new Date(i,s,1).getDay()-o+7)%7)),l=j(new Date),d=j(r),h=this.value,u=this.eventsByDay(),m=this.getProp("min"),f=this.getProp("max"),v=Array.from({length:6},(A,S)=>Array.from({length:7},(E,M)=>K(a,S*7+M))),w=v[0].map(A=>({short:this.format(A,{weekday:"short"}).slice(0,2),long:this.format(A,{weekday:"long"})}));e.replaceChildren(g("div",{class:"head",children:[c("button",{type:"button",class:"nav mirror",part:"nav","aria-label":this.t("datepicker.previousMonth"),html:k.get("chevron-left"),disabled:!!m&&j(new Date(i,s,0))<String(m),onClick:()=>this.move(pe(r,-1))}),c("div",{class:"month",part:"month",id:`${this.uid}-m`,"aria-live":"polite",children:this.format(r,{month:"long",year:"numeric"})}),c("button",{type:"button",class:"nav mirror",part:"nav","aria-label":this.t("datepicker.nextMonth"),html:k.get("chevron-right"),disabled:!!f&&j(new Date(i,s+1,1))>String(f),onClick:()=>this.move(pe(r,1))})]}),g("table",{role:"grid",part:"grid","aria-labelledby":`${this.uid}-m`,onKeyDown:A=>this.onKey(A),children:[c("thead",{children:c("tr",{children:w.map(A=>c("th",{scope:"col",abbr:A.long,children:A.short}))})}),c("tbody",{children:v.map(A=>c("tr",{children:A.map(S=>{const E=j(S),M=u.get(E)??[],$=this.format(S,{dateStyle:"full"})+(M.length?`, ${this.t("calendar.events",{count:M.length})}`:"");return c("td",{role:"gridcell","aria-selected":String(E===h),children:g("button",{type:"button",part:"day","data-date":E,tabindex:E===d?0:-1,class:["day",{outside:S.getMonth()!==s,today:E===l,selected:E===h,busy:M.length>0}],"aria-label":$,"aria-current":E===l?"date":void 0,"aria-disabled":this.outOfRange(E)?"true":void 0,onClick:()=>this.select(S),children:[c("span",{class:"num",children:S.getDate()}),M.length>0&&c("span",{class:"dots","aria-hidden":"true",children:M.slice(0,3).map(N=>c("span",{class:["dot",N.status||"default"]}))})]})})})}))})]}));const b=X(h),x=b?u.get(h)??[]:[];if(this.getProp("hide-agenda",!1)||!b){t.replaceChildren();return}t.replaceChildren(g("section",{class:"agenda",part:"agenda","aria-live":"polite",children:[c("h3",{class:"agenda-title",part:"agenda-title",children:this.format(b,{dateStyle:"full"})}),x.length===0?c("p",{class:"none",children:this.t("calendar.none")}):c("ul",{class:"list",children:x.map(A=>g("li",{class:["ev",A.status||"default"],children:[A.time&&c("span",{class:"ev-time",children:String(A.time)}),c("span",{class:"ev-title",children:String(A.title??"")}),A.status&&A.status!=="default"&&c("span",{class:"sr-only",children:`(${this.t(`timeline.${A.status}`)})`})]}))})]}))}styles(){return`
      :host { display: block; font-size: 0.875rem; }
      .head { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.5rem; }
      .month { font-weight: 600; }
      .nav { display: inline-flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; border: none; border-radius: var(--radius-md); background: transparent; color: var(--color-text); cursor: pointer; }
      .nav:hover:not(:disabled) { background: var(--color-accent); }
      .nav:disabled { opacity: 0.4; cursor: not-allowed; }
      .nav:focus-visible, .day:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring); }
      .nav svg { width: 1rem; height: 1rem; }

      table { width: 100%; border-collapse: collapse; table-layout: fixed; }
      th { padding: 0.25rem 0; font-size: 0.75rem; font-weight: 500; color: var(--color-text-secondary); }
      td { padding: 1px; text-align: center; }

      .day { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; width: 100%; min-height: 2.75rem; padding: 0.125rem 0; border: none; border-radius: var(--radius-md); background: transparent; color: var(--color-text); font: inherit; cursor: pointer; }
      .day:hover { background: var(--color-accent); }
      /* Days of the neighbouring months: quieter, but never below the contrast a reader needs (no opacity on top of the colour) */
      .day.outside .num { color: var(--color-text-secondary); }
      .day.today .num { font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
      .day.selected { background: var(--color-primary); color: var(--color-primary-foreground); }
      .day.selected .num { color: inherit; opacity: 1; }
      .day[aria-disabled="true"] { opacity: 0.4; cursor: not-allowed; }

      .dots { display: inline-flex; gap: 2px; height: 6px; }
      .dot { --dot: var(--color-text-secondary); width: 5px; height: 5px; border-radius: 50%; background: var(--dot); }
      .dot.success { --dot: var(--color-success); }
      .dot.warning { --dot: var(--color-warning); }
      .dot.error { --dot: var(--color-error); }
      .dot.info { --dot: var(--color-info); }
      .day.selected .dot { background: var(--color-primary-foreground); }

      .agenda { margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid var(--color-border); }
      .agenda-title { margin: 0 0 0.375rem; font-size: 0.8125rem; font-weight: 600; color: var(--color-text-secondary); }
      .none { margin: 0; color: var(--color-text-secondary); }
      .list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 0.375rem; }
      .ev { display: flex; align-items: baseline; gap: 0.625rem; padding-inline-start: 0.625rem; border-inline-start: 3px solid var(--color-border); }
      .ev.success { border-color: var(--color-success); }
      .ev.warning { border-color: var(--color-warning); }
      .ev.error { border-color: var(--color-error); }
      .ev.info { border-color: var(--color-info); }
      .ev-time { color: var(--color-text-secondary); font-variant-numeric: tabular-nums; }
      .ev-title { overflow-wrap: anywhere; }
      .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    `}}C("nx-calendar",ki);const oo=["id","title","icon","closable","disabled","content"];let ao=0;class jt extends P{static get observedAttributes(){return["active-tab","position","variant"]}initializeState(){this[T].set("tabs",[]),this[T].set("activeTab",0)}constructor(){super(),this.attachShadow({mode:"open"})}observer=null;initialize(){this.syncTabs(),super.initialize()}afterConnect(){this.observer??=new MutationObserver(()=>this.syncTabs()),this.observer.observe(this,{childList:!0})}beforeDisconnect(){this.observer?.disconnect()}tabElements(){return Array.from(this.children).filter(e=>e.tagName==="NX-TAB")}syncTabs(){const e=this.tabElements(),t=this.getState("tabs",[]),r=t[this.getState("activeTab",0)]?.id,i=e.map(a=>{a.hasAttribute("title")&&(a.setAttribute("label",a.getAttribute("title")),a.removeAttribute("title"));const l=a.slot.startsWith("tab-")?a.slot.slice(4):a.id||`t${++ao}`;a.slot=`tab-${l}`;const d=h=>a.hasAttribute(h)&&a.getAttribute(h)!=="false";return{id:l,title:a.getAttribute("label")??"",icon:a.getAttribute("icon")??void 0,closable:d("closable"),disabled:d("disabled")}});if(i.length===t.length&&i.every((a,l)=>a.id===t[l].id&&a.title===t[l].title&&a.icon===t[l].icon&&a.closable===t[l].closable&&a.disabled===t[l].disabled))return;let o=i.findIndex(a=>a.id===r);o<0&&(o=e.findIndex(a=>a.hasAttribute("active"))),this.updateState({tabs:i,activeTab:Math.max(0,Math.min(o,i.length-1))}),this.reflectActive()}reflectActive(){const e=this.getState("activeTab",0);this.tabElements().forEach((t,r)=>t.toggleAttribute("active",r===e))}applyItems(e){e.forEach(t=>{t&&typeof t=="object"&&!(t instanceof Node)&&this.addTab(t,!1)})}setTabs(e){this.tabElements().forEach(t=>t.remove()),e.forEach(t=>this.addTab(t,!1))}addTab(e,t=!0){const r=document.createElement("nx-tab"),i={};if(Object.entries(e).forEach(([s,o])=>{oo.includes(s)||(i[s]=o)}),r.setAttribute("label",e.title??""),e.id&&(r.id=e.id),e.icon&&r.setAttribute("icon",e.icon),e.closable&&r.setAttribute("closable",""),e.disabled&&r.setAttribute("disabled",""),e.content&&(r.innerHTML=e.content),Object.keys(i).length){const s=O.build(i.xtype?i:{xtype:"container",...i});s&&r.appendChild(s)}this.appendChild(r),this.syncTabs(),t&&this.selectTab(this.getState("tabs",[]).length-1)}render(){const e=this.getState("tabs",[]),t=this.getState("activeTab",0),r=this.getProp("position","top"),s=g("div",{class:"nx-tabs",part:"tabs",role:"tablist","aria-orientation":r==="left"||r==="right"?"vertical":"horizontal",onKeyDown:o=>this.onTabKeyDown(o),children:[e.map((o,a)=>{const l=a===t;return g("div",{class:["nx-tab-item",{active:l,disabled:o.disabled,closable:o.closable}],role:"presentation",children:[g("div",{class:["nx-tab",{active:l,disabled:o.disabled}],part:l?"tab tab-active":"tab",role:"tab",id:`tab-${o.id}`,"data-index":a,"aria-selected":String(l),"aria-controls":`panel-${o.id}`,"aria-disabled":String(!!o.disabled),tabindex:l?0:-1,"aria-description":o.closable?"Press Delete to close":void 0,onClick:()=>this.selectTab(a),children:[o.icon&&c("span",{class:"nx-tab-icon",html:k.get(o.icon)}),c("span",{class:"nx-tab-title",children:o.title})]}),o.closable&&c("button",{class:"nx-tab-close",tabindex:-1,"aria-hidden":"true",html:k.get("close"),onClick:()=>this.closeTab(a)})]})}),c("slot",{name:"tabs-end"})]});return g("div",{part:"container",class:["nx-tabpanel",`position-${r}`,`variant-${this.getProp("variant","default")}`],children:[s,c("div",{class:"nx-panels",part:"panels",children:e.map((o,a)=>c("div",{class:["nx-tab-panel",{active:a===t}],part:"panel",role:"tabpanel",id:`panel-${o.id}`,"aria-labelledby":`tab-${o.id}`,hidden:a!==t,children:c("slot",{name:`tab-${o.id}`})}))})]})}onTabKeyDown(e){const t=e.target;if(!t.classList.contains("nx-tab"))return;const r=Number(t.dataset.index);if(e.key==="Enter"||e.key===" "){e.preventDefault(),this.selectTab(r);return}if(e.key==="Delete"){e.preventDefault(),this.closeTab(r);return}const i=Array.from(this.$$(".nx-tab:not(.disabled)")),s=i.indexOf(t),o={ArrowRight:s+G("ArrowRight",this),ArrowDown:s+1,ArrowLeft:s+G("ArrowLeft",this),ArrowUp:s-1,Home:0,End:i.length-1}[e.key];if(o===void 0)return;e.preventDefault();const a=Number(i[(o+i.length)%i.length].dataset.index);this.selectTab(a),requestAnimationFrame(()=>this.$(`.nx-tab[data-index="${a}"]`)?.focus())}styles(){return`
      :host {
        display: flex;
        flex-direction: column;
        min-height: 0;
      }

      .nx-tabpanel {
        display: flex;
        flex: 1;
        min-height: 0;
        flex-direction: column;
      }

      .position-bottom { flex-direction: column-reverse; }
      .position-left { flex-direction: row; }
      .position-right { flex-direction: row-reverse; }

      /* Tab strip */
      .nx-tabs {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0 1rem;
        border-bottom: 1px solid var(--color-border);
        overflow-x: auto;
        scrollbar-width: none;
        flex-shrink: 0;
      }

      .position-bottom .nx-tabs {
        border-bottom: none;
        border-top: 1px solid var(--color-border);
      }

      .position-left .nx-tabs,
      .position-right .nx-tabs {
        flex-direction: column;
        align-items: stretch;
        padding: 0.5rem;
        border-bottom: none;
        overflow-x: hidden;
        overflow-y: auto;
      }

      .position-left .nx-tabs { border-right: 1px solid var(--color-border); }
      .position-right .nx-tabs { border-left: 1px solid var(--color-border); }

      /* Tab */
      .nx-tab-item {
        position: relative;
        display: inline-flex;
        align-items: center;
      }

      .nx-tab-item.closable .nx-tab { padding-inline-end: 0.25rem; }
      .nx-tab-item.closable .nx-tab-close { margin-inline-end: 0.5rem; }

      .nx-tab {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        height: 2.75rem;
        padding: 0 0.75rem;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--color-text-secondary);
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        border-radius: var(--radius-sm);
        transition: color var(--transition-duration), background var(--transition-duration);
      }

      .nx-tab:hover:not(.disabled) {
        color: var(--color-text);
      }

      .nx-tab.active {
        color: var(--color-text);
      }

      .nx-tab.disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      /* default: underline indicator */
      .variant-default .nx-tab-item::after,
      .variant-underlined .nx-tab-item::after {
        content: '';
        position: absolute;
        left: 0.5rem;
        right: 0.5rem;
        bottom: -1px;
        height: 2px;
        border-radius: 2px;
        background: transparent;
        transition: background var(--transition-duration);
      }

      .variant-default .nx-tab-item.active::after,
      .variant-underlined .nx-tab-item.active::after {
        background: var(--color-primary);
      }

      .position-left .nx-tab-item::after,
      .position-right .nx-tab-item::after { display: none; }

      .position-left .nx-tab-item,
      .position-right .nx-tab-item { display: flex; }

      .position-left .nx-tab-item .nx-tab,
      .position-right .nx-tab-item .nx-tab { flex: 1; }

      .position-left .nx-tab.active,
      .position-right .nx-tab.active {
        background: var(--color-accent);
      }

      /* pills */
      .variant-pills .nx-tabs {
        border-bottom: none;
        padding: 0.75rem 1rem 0;
      }

      .variant-pills .nx-tab {
        height: 2rem;
        border-radius: 9999px;
      }

      .variant-pills .nx-tab.active {
        background: var(--color-primary);
        color: var(--color-primary-foreground);
      }

      .nx-tab-icon {
        display: inline-flex;
        font-size: 1rem;
      }

      .nx-tab-close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.25rem;
        height: 1.25rem;
        padding: 0;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text-secondary);
        font-size: 0.875rem;
        opacity: 0.6;
        cursor: pointer;
      }

      .nx-tab-close:hover {
        opacity: 1;
        background: var(--color-accent);
      }

      /* Panels */
      .nx-panels {
        flex: 1;
        min-width: 0;
        min-height: 0;
        overflow: auto;
      }

      .nx-tab-panel {
        height: 100%;
        padding: 1.25rem;
        animation: nx-tab-in 180ms var(--transition-easing);
      }

      .nx-tab-panel[hidden] {
        display: none;
      }

      @keyframes nx-tab-in {
        from { opacity: 0; transform: translateY(4px); }
        to { opacity: 1; transform: none; }
      }
    `}getActiveTab(){return this.getState("activeTab",0)}selectTab(e){const t=this.getState("tabs",[]);e>=0&&e<t.length&&!t[e].disabled&&e!==this.getActiveTab()&&(this.setState("activeTab",e),this.reflectActive(),this.emit("tab-change",{index:e,tab:t[e]}))}closeTab(e){const t=[...this.getState("tabs",[])],r=this.getState("activeTab",0),i=t[e];i?.closable&&(this.emit("tab-close",{index:e,tab:i}),this.querySelectorAll(`:scope > [slot="tab-${i.id}"]`).forEach(s=>s.remove()),t.splice(e,1),this.updateState({tabs:t,activeTab:r>e||r>=t.length?Math.max(0,r-1):r}),this.reflectActive())}onAttributeChange(e,t,r){e==="active-tab"&&r!==null&&this[T].set("activeTab",parseInt(r)||0)}}class Si extends HTMLElement{connectedCallback(){this.style.display=this.style.display||"block"}}C("nx-tabpanel",jt);class Ai extends jt{}C("nx-tabs",Ai),C("nx-tab",Si);let lo=0;class Ci extends P{static get observedAttributes(){return["position"]}initializeState(){}constructor(){super(),this.attachShadow({mode:"open"})}show(e,t={},r){const i=typeof t=="string"?{type:t,duration:r}:t,s=i.type??"default",o=++lo,a=this.$(".list");let l=0;const d=()=>{window.clearTimeout(l),!u.classList.contains("leaving")&&(u.classList.add("leaving"),setTimeout(()=>u.remove(),180))},h=()=>{const m=i.duration??4e3;m>0&&(l=window.setTimeout(d,m))},u=g("div",{class:["toast",`type-${s}`],"data-id":o,role:s==="error"?"alert":"status",onMouseEnter:()=>window.clearTimeout(l),onMouseLeave:h,children:[s!=="default"&&c("span",{class:"icon",html:k.get(s)}),g("div",{class:"content",children:[c("div",{class:"message",children:e}),i.description&&c("div",{class:"description",children:i.description})]}),i.action&&c("button",{class:"action",type:"button",onClick:()=>{i.action.handler(),d()},children:i.action.text}),c("button",{class:"close",type:"button","aria-label":this.t("dismiss"),html:k.get("close"),onClick:d})]});return a?.appendChild(u),h(),{close:d}}clear(){this.$$(".toast").forEach(e=>e.remove())}render(){return c("div",{class:"list",part:"list","aria-live":"polite"})}styles(){const e=this.getProp("position","bottom-right"),[t,r]=e.split("-");return`
      .list {
        position: fixed;
        ${t==="top"?"top":"bottom"}: 1rem;
        ${r==="left"?"left: 1rem;":r==="start"?"inset-inline-start: 1rem;":r==="end"?"inset-inline-end: 1rem;":r==="center"?"left: 50%; transform: translateX(-50%);":"right: 1rem;"}
        z-index: 2147483000;
        display: flex;
        flex-direction: ${t==="top"?"column":"column-reverse"};
        gap: 0.5rem;
        width: min(22rem, calc(100vw - 2rem));
        pointer-events: none;
      }

      .toast {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding-block: 0.875rem;
        padding-inline: 1rem 0.875rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background: var(--color-surface);
        color: var(--color-text);
        box-shadow: var(--shadow-lg);
        font-size: 0.875rem;
        pointer-events: auto;
        animation: in 220ms var(--transition-easing);
      }

      .toast.leaving {
        animation: out 180ms var(--transition-easing) forwards;
      }

      @keyframes in {
        from { opacity: 0; transform: translateY(${t==="top"?"-":""}0.5rem) scale(0.97); }
      }

      @keyframes out {
        to { opacity: 0; transform: scale(0.96); }
      }

      .icon {
        display: inline-flex;
        margin-top: 0.0625rem;
        font-size: 1.125rem;
      }

      .type-success .icon { color: var(--color-success); }
      .type-error .icon { color: var(--color-error); }
      .type-warning .icon { color: var(--color-warning); }
      .type-info .icon { color: var(--color-info); }

      .content {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
        padding-top: 0.0625rem;
      }

      .message { font-weight: 500; }

      .description {
        margin-top: 0.125rem;
        color: var(--color-text-secondary);
      }

      button {
        font: inherit;
        cursor: pointer;
      }

      .action {
        align-self: center;
        height: 1.75rem;
        padding: 0 0.625rem;
        border: none;
        border-radius: var(--radius-sm);
        background: var(--color-primary);
        color: var(--color-primary-foreground);
        font-size: 0.8125rem;
        font-weight: 500;
      }

      .close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.5rem;
        height: 1.5rem;
        padding: 0;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text-secondary);
        opacity: 0.7;
      }

      .close:hover {
        opacity: 1;
        background: var(--color-accent);
      }
    `}}C("nx-toast",Ci);function Ce(){let n=document.querySelector("nx-toast");return n||(n=document.createElement("nx-toast"),document.body.appendChild(n)),n}const Vt=Object.assign((n,e={})=>Ce().show(n,e),{success:(n,e={})=>Ce().show(n,{...e,type:"success"}),error:(n,e={})=>Ce().show(n,{...e,type:"error"}),warning:(n,e={})=>Ce().show(n,{...e,type:"warning"}),info:(n,e={})=>Ce().show(n,{...e,type:"info"}),clear:()=>Ce().clear()});class Ei extends P{static get observedAttributes(){return["variant","title"]}initializeState(){}constructor(){super(),this.attachShadow({mode:"open"})}applyItems(e,t){e.forEach(r=>{const i=t(Pi(r));i&&this.appendChild(i)})}addItem(e){const t=O.build(Pi(e));return t&&this.appendChild(t),t}render(){const e=this.getProp("title");return g("div",{part:"container",role:"toolbar",class:["nx-toolbar",`variant-${this.getProp("variant","default")}`],children:[e&&c("span",{class:"nx-toolbar-title",part:"title",children:e}),c("slot",{})]})}styles(){return`
      :host {
        display: block;
      }

      .nx-toolbar {
        display: flex;
        flex-wrap: wrap; /* on a narrow screen the items go to a second line instead of overflowing */
        align-items: center;
        gap: 0.25rem;
        min-height: 3.5rem;
        padding: 0 0.75rem;
        background: var(--color-surface);
      }

      .variant-compact {
        min-height: 2.5rem;
        padding: 0 0.25rem;
      }

      .variant-plain {
        background: transparent;
        padding: 0;
        min-height: 0;
      }

      .nx-toolbar-title {
        font-weight: 600;
        font-size: 0.9375rem;
        letter-spacing: -0.01em;
        margin: 0 0.5rem;
        white-space: nowrap;
      }
    `}afterConnect(){const e=()=>this.querySelectorAll(":scope > nx-button:not([variant])").forEach(t=>{t.get?.("variant")||t.setAttribute("variant","ghost")});e(),this.childObserver??=new MutationObserver(e),this.childObserver.observe(this,{childList:!0})}beforeDisconnect(){this.childObserver?.disconnect()}childObserver=null;afterRender(){this.on(this,"keydown",e=>{const t=e;if(t.key!=="ArrowRight"&&t.key!=="ArrowLeft")return;const r=t.target;if(r.matches(`input, textarea, select, ${Lt}`))return;const i=Array.from(this.children).filter(a=>a.matches("nx-button:not([disabled]), button:not(:disabled), a[href]")),s=i.indexOf(r);if(s<0)return;t.preventDefault(),(G(t.key,this)===1?i[(s+1)%i.length]:i[(s-1+i.length)%i.length]).focus()})}}function Pi(n){if(n&&typeof n=="object"&&!(n instanceof Node)){const e=n.xtype;if((e==="button"||e==="btn")&&!n.variant)return{...n,variant:"ghost"}}return n}C("nx-toolbar",Ei);class ve extends P{static get observedAttributes(){return["multi-select","checkboxes","expand-on-click","icons"]}initializeState(){this[T].set("data",[]),this[T].set("selectedNodes",new Set),this[T].set("checkedNodes",new Set),this[T].set("expandedNodes",new Set)}constructor(e){super(),this.attachShadow({mode:"open"}),e?.data&&this.setData(e.data)}static nodeId(e){return String(e.id??e.text)}setData(e){const t=new Set,r=new Set,i=new Set,s=o=>{o.forEach(a=>{const l=ve.nodeId(a);a.expanded&&t.add(l),a.selected&&r.add(l),a.checked&&i.add(l),a.children&&s(a.children)})};s(e),this.updateState({data:e,expandedNodes:t,selectedNodes:r,checkedNodes:i})}findNode(e){const t=String(e),r=i=>{for(const s of i){if(ve.nodeId(s)===t)return s;const o=s.children?r(s.children):null;if(o)return o}return null};return r(this.getState("data",[]))}select(e){this.setState("selectedNodes",new Set([String(e)]))}getSelected(){return Array.from(this.getState("selectedNodes",new Set)).map(e=>this.findNode(e)).filter(e=>!!e)}expandAll(){const e=new Set,t=r=>r.forEach(i=>{(i.children?.length||i.lazy)&&(e.add(ve.nodeId(i)),t(i.children??[]))});t(this.getState("data",[])),this.setState("expandedNodes",e)}collapseAll(){this.setState("expandedNodes",new Set)}render(){return c("div",{class:"nx-tree",part:"container",role:"tree",onKeyDown:e=>this.handleKeyboard(e),children:this.renderNodes(this.getState("data",[]),0)})}renderNodes(e,t){const r=this.getState("expandedNodes",new Set),i=this.getState("selectedNodes",new Set),s=this.getState("checkedNodes",new Set),o=this.getProp("checkboxes",!1),a=this.getProp("icons",!0);return e.map(l=>{const d=ve.nodeId(l),h=!!l.children&&l.children.length>0||l.lazy===!0,u=h&&r.has(d),m=i.has(d),f=a&&l.icon?k.get(l.icon):"";return g("div",{class:["nx-tree-node",{disabled:l.disabled}],"data-node-id":d,"data-level":t,children:[g("div",{class:["nx-tree-node-content",{selected:m}],part:m?"node node-selected":"node",role:"treeitem","aria-expanded":h?String(u):void 0,"aria-selected":String(m),"aria-level":t+1,style:{paddingLeft:`${.5+t}rem`},tabindex:l.disabled?-1:0,onClick:v=>this.onNodeClick(v,d,h),children:[h?c("span",{class:["nx-tree-toggle",{expanded:u}],part:"toggle","aria-hidden":"true",html:k.get("chevron-right")}):c("span",{class:"nx-tree-toggle-placeholder"}),o&&c("input",{type:"checkbox",class:"nx-tree-checkbox",tabindex:-1,checked:s.has(d),disabled:!!l.disabled,onClick:v=>v.stopPropagation(),onChange:v=>this.toggleChecked(d,v.target.checked)}),a&&l.icon&&(f?c("span",{class:"nx-tree-icon",part:"icon",html:f}):c("span",{class:"nx-tree-icon",part:"icon",children:l.icon})),c("span",{class:"nx-tree-text",part:"text",children:l.text})]}),u&&c("div",{class:"nx-tree-children",part:"children",role:"group",children:this.renderNodes(l.children??[],t+1)})]})})}onNodeClick(e,t,r){if(e.target.closest(".nx-tree-toggle")){this.toggleNode(t);return}this.selectNode(t,e),r&&this.getProp("expand-on-click",!0)&&this.toggleNode(t)}styles(){return`
      :host {
        display: block;
        font-size: 0.875rem;
      }

      .nx-tree {
        display: flex;
        flex-direction: column;
        gap: 1px;
        user-select: none;
      }

      .nx-tree-children {
        display: flex;
        flex-direction: column;
        gap: 1px;
        margin-top: 1px;
        animation: nx-tree-open 160ms var(--transition-easing);
      }

      @keyframes nx-tree-open {
        from { opacity: 0; transform: translateY(-2px); }
        to { opacity: 1; transform: none; }
      }

      .nx-tree-node.disabled {
        opacity: 0.5;
        pointer-events: none;
      }

      .nx-tree-node-content {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        height: 2rem;
        padding-inline-end: 0.5rem;
        color: var(--color-text-secondary);
        cursor: pointer;
        border-radius: var(--radius-sm);
        transition: background-color var(--transition-duration), color var(--transition-duration);
      }

      .nx-tree-node-content:hover {
        background-color: var(--color-accent);
        color: var(--color-text);
      }

      .nx-tree-node-content.selected {
        background-color: var(--color-accent);
        color: var(--color-text);
        font-weight: 500;
      }

      .nx-tree-node-content:focus-visible {
        outline: 2px solid var(--color-ring);
        outline-offset: -2px;
      }

      .nx-tree-toggle,
      .nx-tree-toggle-placeholder {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1rem;
        flex-shrink: 0;
        font-size: 0.875rem;
      }

      .nx-tree-toggle {
        transition: transform var(--transition-duration) var(--transition-easing);
      }

      .nx-tree-toggle.expanded {
        transform: rotate(90deg);
      }

      /* A collapsed node points along the reading direction; an expanded one points down either way */
      :host(:dir(rtl)) .nx-tree-toggle:not(.expanded) {
        transform: scaleX(-1);
      }

      .nx-tree-checkbox {
        margin: 0;
        accent-color: var(--color-primary);
      }

      .nx-tree-icon {
        display: inline-flex;
        flex-shrink: 0;
        font-size: 1rem;
      }

      .nx-tree-text {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `}hadFocus=!1;update(){this.hadFocus=!!this.shadowRoot?.activeElement,super.update()}afterRender(){const e=this.getState("focusId",null);e!==null&&this.hadFocus&&Array.from(this.$$(".nx-tree-node")).find(r=>r.dataset.nodeId===e)?.querySelector(":scope > .nx-tree-node-content")?.focus()}toggleNode(e,t){const r=String(e),i=new Set(this.getState("expandedNodes",new Set)),s=t??!i.has(r);s!==i.has(r)&&(s?i.add(r):i.delete(r),this.setState("expandedNodes",i),this.emit("toggle",{nodeId:r,node:this.findNode(r),expanded:s}))}selectNode(e,t){const r=this.getProp("multi-select",!1),i=new Set(this.getState("selectedNodes",new Set));r&&t&&(t.ctrlKey||t.metaKey)?i.has(e)?i.delete(e):i.add(e):(i.clear(),i.add(e)),this.updateState({selectedNodes:i,focusId:e}),this.emit("select",{nodeId:e,node:this.findNode(e),selected:Array.from(i)})}toggleChecked(e,t){const r=new Set(this.getState("checkedNodes",new Set));t?r.add(e):r.delete(e),this.setState("checkedNodes",r),this.emit("check",{nodeId:e,node:this.findNode(e),checked:t})}handleKeyboard(e){const t=e.target;if(!t.classList.contains("nx-tree-node-content"))return;const r=t.closest(".nx-tree-node"),i=r.dataset.nodeId,s=this.findNode(i),o=Array.from(this.$$('.nx-tree-node-content[tabindex="0"]')),a=o.indexOf(t),l=d=>{d&&(this[T].set("focusId",d.closest(".nx-tree-node").dataset.nodeId),d.focus())};switch(e.key){case"ArrowUp":e.preventDefault(),l(o[a-1]);break;case"ArrowDown":e.preventDefault(),l(o[a+1]);break;case"ArrowLeft":case"ArrowRight":if(e.preventDefault(),G(e.key,this)===1)(s?.children?.length||s?.lazy)&&(this[T].set("focusId",i),this.toggleNode(i,!0));else if((s?.children?.length||s?.lazy)&&this.getState("expandedNodes",new Set).has(i))this[T].set("focusId",i),this.toggleNode(i,!1);else{const d=r.parentElement?.closest(".nx-tree-node");l(d?.querySelector(":scope > .nx-tree-node-content"))}break;case"Home":e.preventDefault(),l(o[0]);break;case"End":e.preventDefault(),l(o[o.length-1]);break;case"Enter":case" ":e.preventDefault(),this.selectNode(i,e);break;default:if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const d=e.key.toLowerCase(),u=[...o.slice(a+1),...o.slice(0,a+1)].find(m=>m.textContent?.trim().toLowerCase().startsWith(d));u&&(e.preventDefault(),l(u))}}}}C("nx-tree",ve);class lt{events=new Map;on(e,t){return this.events.has(e)||this.events.set(e,new Set),this.events.get(e).add(t),()=>this.off(e,t)}off(e,t){const r=this.events.get(e);r&&r.delete(t)}emit(e,t){const r=this.events.get(e);r&&[...r].forEach(i=>{try{i(t)}catch(s){console.error(`Error in a "${e}" handler:`,s)}})}once(e,t){const r=i=>{this.off(e,r),t(i)};return this.on(e,r)}removeAllListeners(e){e?this.events.delete(e):this.events.clear()}}const ce=n=>typeof n=="string"&&n.trim()?n.trim():void 0;function Ee(n,e,t,r){const i=ce(r);if(!i)return;const s=ce(t);s?(n[s]??=[]).includes(i)||n[s].push(i):e.includes(i)||e.push(i)}function ct(n){const e=n,t=!!e&&typeof e=="object"&&("response"in e||"status"in e||n instanceof Error),r=t?e.response:n,i={},s=[];let o="";if(typeof r=="string")o=ce(r.length>300?`${r.slice(0,300)}…`:r)??"";else if(r&&typeof r=="object"){o=ce(r.detail)??ce(r.message)??ce(r.title)??ce(r.error_description)??ce(typeof r.error=="string"?r.error:void 0)??"";const l=r.errors??r.violations??r.fieldErrors;if(Array.isArray(l))for(const d of l)typeof d=="string"?Ee(i,s,void 0,d):d&&typeof d=="object"&&Ee(i,s,d.field??d.property??d.path??d.name??d.propertyPath,d.defaultMessage??d.message??d.reason??d.detail??d.msg);else if(l&&typeof l=="object")for(const[d,h]of Object.entries(l))Array.isArray(h)?h.forEach(u=>Ee(i,s,d,typeof u=="string"?u:u?.message)):Ee(i,s,d,typeof h=="string"?h:h?.message);if(Array.isArray(r["invalid-params"]))for(const d of r["invalid-params"])Ee(i,s,d?.name,d?.reason);if(Array.isArray(r.invalidParams))for(const d of r.invalidParams)Ee(i,s,d?.name,d?.reason)}o||(o=ce(t?e.message:typeof n=="string"?n:void 0)??"");const a=Object.values(i)[0]?.[0];if((!o||/^(validation (failed|error)|bad request|unprocessable)/i.test(o))&&(a||s[0])){const l=Object.keys(i)[0];o=l?`${l}: ${a}`:s[0]}return{status:t?Number(e.status??0):0,message:o||"The request failed",fields:i,details:s}}class ye extends Error{status;response;get info(){return ct(this)}get fields(){return this.info.fields}constructor(e,t=0,r){super(e),this.name="AjaxError",this.status=t,this.response=r}}async function Ve(n,e={}){const{method:t="GET",params:r,body:i,headers:s={},timeout:o,signal:a,as:l="json"}=e,d=new URL(n,typeof location<"u"?location.href:"http://localhost");Object.entries(r??{}).forEach(([w,b])=>{if(b!=null){if(Array.isArray(b)&&b.every(x=>x===null||["string","number","boolean"].includes(typeof x))){b.forEach(x=>x!==null&&d.searchParams.append(w,String(x)));return}d.searchParams.append(w,typeof b=="object"?JSON.stringify(b):String(b))}});const h=new AbortController,u=()=>h.abort();a?.addEventListener("abort",u,{once:!0}),a?.aborted&&h.abort();const m=o?setTimeout(()=>h.abort(new DOMException("Timed out","TimeoutError")),o):null,f=typeof i=="string"||i instanceof FormData||i instanceof URLSearchParams,v={method:t,headers:{...i!==void 0&&!f?{"Content-Type":"application/json"}:{},...s},body:i===void 0?void 0:f?i:JSON.stringify(i),signal:h.signal};try{let w;try{w=await fetch(d.toString(),v)}catch(x){const A=m!==null&&h.signal.aborted&&!a?.aborted;throw new ye(A?`The request timed out after ${o} ms`:x?.message||"The request failed")}let b;if(l!=="none"){const x=await w.text();if(l==="text")b=x;else if(x.trim()==="")b=void 0;else try{b=JSON.parse(x)}catch{if(w.ok)throw new ye("The answer is not valid JSON",w.status,x);b=x}}if(!w.ok){const x=`${w.status} ${w.statusText}`.trim(),A=b!=null&&b!==""&&typeof b=="object"?ct({status:w.status,response:b}):null;throw new ye(A&&A.message!=="The request failed"?A.message:x,w.status,b)}return b}finally{m&&clearTimeout(m),a?.removeEventListener("abort",u)}}class dt{config;constructor(e){this.config=e}get idProperty(){return this.config.idProperty||"id"}async find(e){const t=await this.read({}),r=this.config.reader?.rootProperty,i=Array.isArray(t)?t:(r?t?.[r]:t?.data)??[];return(Array.isArray(i)?i:[]).find(s=>String(s?.[this.idProperty])===String(e))}}function qe(n,e){const t=n.writer?.rootProperty;return t?{[t]:e}:e}function _e(n,e){const t=n.reader?.rootProperty;return t&&e&&typeof e=="object"&&t in e?e[t]:e}const ht=n=>Array.isArray(n)?n:n&&typeof n=="object"?[n]:[];class $i extends dt{urlFor(e,t){const r=this.config.api?.[e]||this.config.url;if(!r)throw new Error(`The proxy has no URL for "${e}"`);return t!==void 0&&this.config.type==="rest"&&!this.config.api?.[e]?`${r.replace(/\/+$/,"")}/${encodeURIComponent(String(t))}`:r}request(e,t){return(this.config.request??Ve)(e,{headers:this.config.headers,timeout:this.config.timeout,...t})}async read(e){return this.request(this.urlFor("read"),{params:{...this.config.extraParams,...e}})}async find(e){try{const t=this.config.type==="rest"?await this.request(this.urlFor("read",e),{params:this.config.extraParams}):await this.request(this.urlFor("read"),{params:{...this.config.extraParams,[this.idProperty]:e}}),r=_e(this.config,t);return(Array.isArray(r)?r[0]:r)??void 0}catch(t){if(t instanceof ye&&t.status===404)return;throw t}}async create(e){if(this.config.type==="rest"){const t=[];for(const r of e)t.push(...ht(_e(this.config,await this.request(this.urlFor("create"),{method:"POST",body:qe(this.config,r)}))));return t}return ht(_e(this.config,await this.request(this.urlFor("create"),{method:"POST",body:qe(this.config,e)})))}async update(e){if(this.config.type==="rest"){const t=[];for(const r of e)t.push(...ht(_e(this.config,await this.request(this.urlFor("update",r[this.idProperty]),{method:"PUT",body:qe(this.config,r)}))));return t}return ht(_e(this.config,await this.request(this.urlFor("update"),{method:"PUT",body:qe(this.config,e)})))}async destroy(e){if(this.config.type==="rest"){for(const t of e)await this.request(this.urlFor("destroy",t),{method:"DELETE",as:"none"});return}await this.request(this.urlFor("destroy"),{method:"DELETE",body:qe(this.config,{ids:e}),as:"none"})}}class qt extends dt{rows;constructor(e){super(e),this.rows=(e.data??[]).map(t=>({...t}))}load(){return this.rows}save(e){this.rows=e}async read(e){return{data:this.load().map(t=>({...t})),total:this.load().length,success:!0}}async create(e){return this.save([...this.load(),...e.map(t=>({...t}))]),e}async update(e){const t=this.idProperty,r=new Map(e.map(i=>[String(i[t]),i]));return this.save(this.load().map(i=>r.has(String(i[t]))?{...i,...r.get(String(i[t]))}:i)),e}async destroy(e){const t=new Set(e.map(String));this.save(this.load().filter(r=>!t.has(String(r[this.idProperty]))))}}class zi extends qt{key;constructor(e){super({...e,data:[]}),this.key=e.url||"nx-store-data"}load(){try{const e=JSON.parse(localStorage.getItem(this.key)??"[]");return Array.isArray(e)?e:[]}catch{return[]}}save(e){localStorage.setItem(this.key,JSON.stringify(e))}}const Mi=new Map;function co(n,e){Mi.set(n,e)}function Be(n){const e=Mi.get(n.type);if(e)return e(n);switch(n.type){case"rest":case"ajax":return new $i(n);case"memory":return new qt(n);case"localstorage":return new zi(n);default:throw new Error(`Unknown proxy type: ${n.type}`)}}const ho=5e3;class F extends lt{static registry=new Map;static register(e,t){return F.registry.set(e,t),t}static lookup(e){return typeof e=="string"?F.registry.get(e):e}config;source=[];records=[];removedRecords=[];proxy=null;loading=!1;totalCount=0;currentPage=1;pageSize;lastOptions={};pages=new Map;pending=new Map;failedPages=new Map;generation=0;sorters=[];filters=[];snapshotData=null;groupField=null;groupDirection="ASC";constructor(e={}){super(),this.config=e,this.pageSize=e.pageSize||(e.buffered?100:25),e.proxy&&(this.proxy=this.createProxy(e.proxy)),e.sorters&&(this.sorters=[...e.sorters]),e.filters&&(this.filters=[...e.filters]),this.groupField=e.groupField??null,e.data?this.loadData(e.data):e.autoLoad&&this.load()}loadData(e,t=!1){t||(this.source=[]);const r=e.map(i=>this.createRecord(i));this.source.push(...r),this.applyState(),this.emit("load",{records:this.records}),this.emit("datachanged",{records:this.records})}async load(e={}){if(this.config.buffered&&this.proxy)return this.loadBuffered(e);if(!this.proxy){if(this.config.data){this.loadData(this.config.data);return}throw new Error("No proxy configured")}this.loading=!0,this.lastOptions=e,this.emit("beforeload",{options:e});try{const t=this.buildParams(e),r=await this.proxy.read(t),{data:i,total:s,success:o,message:a}=this.parseResponse(r);if(!o)throw new Error(a||"Load failed");this.totalCount=s||i.length,this.loadData(i),this.loading=!1,this.emit("load",{records:this.records,total:this.totalCount})}catch(t){throw this.loading=!1,this.emit("exception",{error:t,operation:"load"}),t}}isRemoteSort(){return!!(this.config.remoteSort||this.config.buffered)&&!!this.proxy}isRemoteFilter(){return!!(this.config.remoteFilter||this.config.buffered)&&!!this.proxy}isBuffered(){return!!this.config.buffered}resetBuffer(){this.generation++,this.pages.clear(),this.pending.clear(),this.failedPages.clear()}async loadBuffered(e){this.lastOptions=e,this.resetBuffer(),this.loading=!0,this.emit("beforeload",{options:e});try{await this.loadPage0()}finally{this.loading=!1}this.emit("load",{records:this.getData(),total:this.totalCount})}async loadPage0(){await this.fetchBufferedPage(0,!0)}getRecordAt(e){const t=Math.floor(e/this.pageSize),r=this.pages.get(t);if(r)return this.pages.delete(t),this.pages.set(t,r),r[e-t*this.pageSize]}ensureRange(e,t){if(!this.config.buffered||!this.proxy)return Promise.resolve();const r=this.totalCount||1/0,i=Math.floor(Math.max(0,e)/this.pageSize),s=Math.floor((Math.min(t,r)-1)/this.pageSize),o=[];for(let a=i;a<=s;a++){if(this.pages.has(a))continue;const l=this.pending.get(a);if(l){o.push(l);continue}Date.now()-(this.failedPages.get(a)??-1/0)<ho||o.push(this.fetchBufferedPage(a))}return Promise.all(o).then(()=>{})}fetchBufferedPage(e,t=!1){const r=this.generation,i=(async()=>{try{const s=this.buildParams({start:e*this.pageSize,limit:this.pageSize,page:e+1}),o=await this.proxy.read(s),{data:a,total:l,success:d,message:h}=this.parseResponse(o);if(!d)throw new Error(h||"Load failed");if(r!==this.generation)return;this.pending.delete(e),this.failedPages.delete(e),l!==void 0&&(this.totalCount=l),this.pages.set(e,a.map(m=>this.createRecord(m)));const u=this.config.maxBufferedPages??40;for(;this.pages.size>u;)this.pages.delete(this.pages.keys().next().value);this.emit("rangeload",{page:e}),this.emit("datachanged",{records:this.getRecords()})}catch(s){if(r!==this.generation)return;if(this.pending.delete(e),this.failedPages.set(e,Date.now()),this.emit("exception",{error:s,operation:"load",page:e}),t)throw s}})();return this.pending.set(e,i),i}getRecords(){return this.config.buffered?[...this.pages.entries()].sort(([e],[t])=>e-t).flatMap(([,e])=>e):this.records}reload(){return this.load(this.lastOptions)}add(e){const r=(Array.isArray(e)?e:[e]).map(i=>{const s=this.createRecord(i,!0);return this.source.push(s),s});return this.applyState(),this.emit("add",{records:r}),this.emit("datachanged",{records:this.records}),this.config.autoSync&&this.sync(),r}remove(e){const t=Array.isArray(e)?e:[e],r=[];t.forEach(i=>{const s=this.isStoreRecord(i)?i:this.findRecord("id",i.id);s&&r.push(s)}),r.forEach(i=>{const s=this.source.indexOf(i);s>-1&&(this.source.splice(s,1),i.phantom||this.removedRecords.push(i))}),this.applyState(),this.emit("remove",{records:r}),this.emit("datachanged",{records:this.records}),this.config.autoSync&&this.sync()}update(e,t){const r=this.config.model;if(Object.keys(t).forEach(i=>{const s=i;if(s in e.data||r?.fields.some(o=>o.name===i)){const o=r?r.convertField(i,t[s],e.data):t[s];e.data[s]!==o&&(s in e.modified||(e.modified[s]=e.data[s]),e.data[s]=o,e.dirty=!0)}}),r){const i=JSON.stringify(e.errors);e.errors=r.validate(e.data).errors,JSON.stringify(e.errors)!==i&&this.emit("validate",{record:e,valid:Object.keys(e.errors).length===0})}this.emit("update",{record:e,data:t}),this.emit("datachanged",{records:this.records}),this.config.autoSync&&this.sync()}validate(){const e=this.config.model;if(!e)return[];const t=[];return this.source.forEach(r=>{r.errors=e.validate(r.data).errors,Object.keys(r.errors).length&&t.push(r)}),this.emit("validate",{records:t,valid:t.length===0}),t}async sync(){if(!this.proxy)throw new Error("No proxy configured");const e=this.getNewRecords(),t=this.getUpdatedRecords(),r=this.removedRecords;this.emit("beforesync",{create:e,update:t,destroy:r});try{if(e.length>0){const i=await this.proxy.create(e.map(s=>s.data));e.forEach((s,o)=>{i[o]&&(s.data={...s.data,...i[o]},s.phantom=!1)})}if(t.length>0){const i=await this.proxy.update(t.map(s=>({...s.data,[this.idProperty()]:s.id})));t.forEach((s,o)=>{i?.[o]&&(s.data={...s.data,...i[o]},s.dirty=!1,s.modified={})})}r.length>0&&(await this.proxy.destroy(r.map(i=>i.id)),this.removedRecords=[]),this.emit("sync",{success:!0}),this.emit("datachanged",{records:this.records})}catch(i){throw this.emit("exception",{error:i,operation:"sync"}),i}}findRecord(e,t){return this.source.find(r=>r.data[e]===t)||null}findBy(e){return this.getRecords().filter(e)}getAt(e){return this.records[e]||null}getById(e){return this.source.find(t=>t.id===e||String(t.id)===String(e))??null}getRange(e,t){return this.records.slice(e,t)}getData(){return this.getRecords().map(e=>e.data)}first(){return this.records[0]??null}last(){return this.records[this.records.length-1]??null}indexOf(e){return this.records.indexOf(e)}insert(e,t){const r=this.add(t),i=Math.max(0,Math.min(e,this.records.length));if(this.sorters.length===0){r.forEach(a=>{const l=this.source.indexOf(a);l>-1&&this.source.splice(l,1)});const s=this.records[i],o=s?this.source.indexOf(s):this.source.length;this.source.splice(o<0?this.source.length:o,0,...r),this.applyState(),this.emit("datachanged",{records:this.records})}return r}move(e,t){if(this.sorters.length>0||this.groupField)return!1;const r=this.records[e];if(!r||t<0||t>=this.records.length||e===t)return!1;const i=this.records[t];return this.source.splice(this.source.indexOf(r),1),this.source.splice(this.source.indexOf(i)+(t>e?1:0),0,r),this.applyState(),this.emit("move",{record:r,from:e,to:t}),this.emit("datachanged",{records:this.records}),!0}removeAt(e){const t=this.records[e];t&&this.remove(t)}group(e,t="ASC"){this.groupField=e||null,this.groupDirection=t,!this.config.remoteSort&&!this.config.buffered&&this.doSort(),this.emit("groupchange",{field:this.groupField,direction:t}),this.emit("datachanged",{records:this.records})}getGroupField(){return this.groupField}getFilters(){return[...this.filters]}getSorters(){return[...this.sorters]}numbers(e){return this.records.map(t=>t.data[e]).filter(t=>t!==""&&t!==null&&t!==void 0).map(Number).filter(Number.isFinite)}sum(e){return this.numbers(e).reduce((t,r)=>t+r,0)}average(e){const t=this.numbers(e);return t.length?t.reduce((r,i)=>r+i,0)/t.length:0}min(e){const t=this.numbers(e);return t.length?Math.min(...t):void 0}max(e){const t=this.numbers(e);return t.length?Math.max(...t):void 0}getGroups(e=this.groupField??void 0,t){if(!e)return[];const r=new Map;return this.records.forEach(i=>{const s=i.data[e];r.has(s)||r.set(s,[]),r.get(s).push(i)}),Array.from(r,([i,s])=>{const o=t?s.map(l=>l.data[t]).filter(l=>l!==""&&l!==null&&l!==void 0).map(Number).filter(Number.isFinite):[],a=o.reduce((l,d)=>l+d,0);return{key:i,records:s,count:s.length,sum:a,average:o.length?a/o.length:0,min:o.length?Math.min(...o):void 0,max:o.length?Math.max(...o):void 0}})}getCount(){return this.records.length}getTotalCount(){return this.config.buffered?this.totalCount:this.totalCount||this.records.length}isDirty(){return this.getModifiedRecords().length>0||this.removedRecords.length>0}getNewRecords(){return this.source.filter(e=>e.phantom)}getUpdatedRecords(){return this.source.filter(e=>e.dirty&&!e.phantom)}getModifiedRecords(){return this.source.filter(e=>e.dirty||e.phantom)}getRemovedRecords(){return this.removedRecords}rejectChanges(e){e?(Object.keys(e.modified).forEach(t=>{e.data[t]=e.modified[t]}),e.modified={},e.dirty=!1):(this.source.forEach(t=>{Object.keys(t.modified).forEach(r=>{t.data[r]=t.modified[r]}),t.modified={},t.dirty=!1}),this.source=this.source.filter(t=>!t.phantom),this.removedRecords=[]),this.applyState(),this.emit("datachanged",{records:this.records})}commitChanges(e){e?(e.modified={},e.dirty=!1,e.phantom=!1):(this.source.forEach(t=>{t.modified={},t.dirty=!1,t.phantom=!1}),this.removedRecords=[]),this.emit("datachanged",{records:this.records})}sort(e,t){e&&(Array.isArray(e)?this.sorters=e:this.sorters=[{...e,direction:t||e.direction||"ASC"}]),(this.config.remoteSort||this.config.buffered)&&this.proxy?(this.currentPage=1,this.load().catch(()=>{})):(this.doSort(),this.emit("sortchange",{sorters:this.sorters}),this.emit("datachanged",{records:this.records}))}filter(e){e!==void 0&&(Array.isArray(e)?this.filters=e:this.filters=[e]),(this.config.remoteFilter||this.config.buffered)&&this.proxy?(this.currentPage=1,this.load().catch(()=>{})):(this.applyState(),this.emit("filterchange",{filters:this.filters}),this.emit("datachanged",{records:this.records}))}clearFilter(){this.filters=[],this.filter()}query(e,t){return this.records.filter(r=>r.data[e]===t)}queryBy(e){return this.records.filter(e)}each(e){for(let t=0;t<this.records.length&&e(this.records[t],t)!==!1;t++);}snapshot(){return this.snapshotData=this.source.map(e=>({...e,data:{...e.data},modified:{...e.modified}})),this.snapshotData}restore(){this.snapshotData&&(this.source=this.snapshotData,this.snapshotData=null,this.applyState(),this.emit("datachanged",{records:this.records}))}removeAll(){const e=[...this.source];this.source=[],this.records=[],this.removedRecords.push(...e.filter(t=>!t.phantom)),this.emit("clear",{records:e}),this.emit("datachanged",{records:this.records}),this.config.autoSync&&this.sync()}isLoading(){return this.loading}getCurrentPage(){return this.currentPage}loadPage(e){return this.currentPage=e,this.load({page:e,start:(e-1)*this.pageSize,limit:this.pageSize})}nextPage(){return this.loadPage(this.currentPage+1)}previousPage(){return this.loadPage(Math.max(1,this.currentPage-1))}getPageCount(){return Math.ceil(this.getTotalCount()/this.pageSize)}idProperty(){return this.config.model?.idProperty||this.config.idProperty||"id"}createRecord(e,t=!1){const r=this.idProperty(),i=this.config.model?this.config.model.convert(e):e,s=i[r],o=s==null||s===""?this.generateId():s;return{data:{...i,[r]:o},modified:{},id:o,dirty:!1,phantom:t,errors:{}}}generateId(){return`record-${Date.now()}-${Math.random().toString(36).substr(2,9)}`}isStoreRecord(e){return e&&typeof e=="object"&&"data"in e&&"modified"in e&&"id"in e}applyState(){this.records=this.config.remoteFilter?[...this.source]:this.source.filter(e=>this.passes(e)),this.config.remoteSort||this.doSort()}passes(e){return this.filters.every(t=>{if(typeof t.filterFn=="function")return!!t.filterFn(e);const r=i=>_t(i,t);return t.property==="*"?Object.values(e.data).some(r):r(e.data[t.property])})}doSort(){const e=this.groupField?[{property:this.groupField,direction:this.groupDirection},...this.sorters.filter(r=>r.property!==this.groupField)]:this.sorters;if(e.length===0)return;const t=Ti(e);this.records.sort((r,i)=>t(r.data,i.data))}buildParams(e){const t=e.page||this.currentPage,r=e.limit||this.pageSize,i={page:t,start:e.start??(t-1)*r,limit:r,...e.params};return(this.config.remoteSort||this.config.buffered)&&this.sorters.length>0&&(i.sort=JSON.stringify(this.sorters)),(this.config.remoteFilter||this.config.buffered)&&this.filters.length>0&&(i.filter=JSON.stringify(this.filters)),i}parseResponse(e){const t=this.config.proxy?.reader,r=t?.rootProperty?e[t.rootProperty]:e.data||e,i=t?.totalProperty?e[t.totalProperty]:e.total,s=t?.successProperty?e[t.successProperty]:e.success!==void 0?e.success:!0,o=t?.messageProperty?e[t.messageProperty]:e.message;return{data:Array.isArray(r)?r:[],total:i,success:s,message:o}}lookupModel(e){return null}createProxy(e){return Be({idProperty:this.idProperty(),...e,headers:{...this.config.headers,...e.headers}})}}function uo(n){return new F(n)}function Ti(n){return(e,t)=>{for(const r of n){let i=e?.[r.property],s=t?.[r.property];r.transform&&(i=r.transform(i),s=r.transform(s));const o=r.direction==="DESC"?-1:1,a=i==null,l=s==null;if(a||l){if(a&&l)continue;return a?1:-1}if(i<s)return-o;if(i>s)return o}return 0}}function _t(n,e){const t=e.value;switch(e.operator??"eq"){case"eq":return n===t||n!=null&&t!=null&&String(n)===String(t);case"ne":return!_t(n,{...e,operator:"eq"});case"gt":return n!=null&&n!==""&&n>t;case"gte":return n!=null&&n!==""&&n>=t;case"lt":return n!=null&&n!==""&&n<t;case"lte":return n!=null&&n!==""&&n<=t;case"like":return n!=null&&String(n).toLowerCase().includes(String(t??"").toLowerCase());case"in":return Array.isArray(t)&&t.some(r=>r===n||String(r)===String(n));default:return!0}}class Ni extends P{static get observedAttributes(){return["store","field","description-field","icon-field","id-field","multi-select","selectable","reorderable","layout","empty-text","label"]}store=null;storeRef=null;template;anchor=null;hadFocus=!1;drag=null;onStoreChange=()=>{this.store&&this.setData(this.store.getData())};initializeState(){this[T].set("data",[]),this[T].set("selected",new Set),this[T].set("active",null),this[T].set("status","")}constructor(e){super(),this.attachShadow({mode:"open"}),e?.data&&this.setData(e.data)}setData(e){const t=new Set(e.map((i,s)=>this.keyOf(i,s))),r=new Set([...this.getState("selected",new Set)].filter(i=>t.has(i)));this.updateState({data:e,selected:r})}setStore(e){this.storeRef=e,this.bindStore()}setTemplate(e){this.template=e,this.scheduleUpdate()}onAttributeChange(e,t,r){e==="store"&&r&&this.setStore(r)}bindStore(){if(!this.storeRef)return;const e=F.lookup(this.storeRef)??null;e!==this.store&&(this.store?.off("datachanged",this.onStoreChange),this.store=e,e&&(e.on("datachanged",this.onStoreChange),this.setData(e.getData())))}afterConnect(){this.store?this.store.on("datachanged",this.onStoreChange):this.bindStore()}cleanup(){this.store?.off("datachanged",this.onStoreChange)}keyOf(e,t){const r=e&&typeof e=="object"?e[this.getProp("id-field","id")]:void 0;return String(r??`#${t}`)}textOf(e){if(e==null||typeof e!="object")return String(e??"");const t=this.getProp("field"),r=t?e[t]:e.text??e.name??e.title??e.label;return r==null?"":String(r)}get items(){return this.getState("data",[])}getSelected(){const e=this.getState("selected",new Set);return this.items.filter((t,r)=>e.has(this.keyOf(t,r)))}select(e,t=!1){const r=(Array.isArray(e)?e:[e]).map(String),i=new Set(this.getProp("multi-select",!1)?r:r.slice(0,1));this.setState("selected",i),t&&this.emitSelect()}clearSelection(){this.setState("selected",new Set)}get canReorder(){return this.getProp("reorderable",!1)?!this.store||this.store.getSorters().length===0&&!this.store.getGroupField():!1}render(){const e=this.items,t=this.getState("selected",new Set),r=this.getProp("selectable",!0),i=this.canReorder,s=this.getProp("layout","list")==="cards",o=e.map((u,m)=>this.keyOf(u,m)),a=this.getState("active",null),l=a!==null&&o.includes(a)?a:o.find(u=>t.has(u))??o[0],d=this.getProp("icon-field"),h=this.getProp("description-field");return g("div",{class:["nx-list",{cards:s}],part:"container",children:[c("div",{class:"items",part:"items",role:"listbox","aria-label":this.getProp("label")||void 0,"aria-multiselectable":this.getProp("multi-select",!1)?"true":void 0,onKeyDown:u=>this.onKeyDown(u),children:e.map((u,m)=>{const f=o[m],v=t.has(f),w=this.template?this.template(u,m):null,b=d&&u?.[d],x=h&&u?.[h];return g("div",{class:["item",{selected:v,dragging:this.drag?.key===f}],part:v?"item item-selected":"item",role:"option",id:`${this.uid}-${m}`,"data-key":f,"aria-selected":r?String(v):void 0,"aria-keyshortcuts":i?"Alt+ArrowUp Alt+ArrowDown":void 0,tabindex:f===l?0:-1,onClick:A=>this.onItemClick(A,f),children:[i&&c("span",{class:"grip",part:"grip","aria-hidden":"true",title:this.t("list.drag"),html:k.get("grip-vertical"),onPointerDown:A=>this.dragStart(A,f)}),w!==null?c("div",{class:"custom",children:w}):[b&&c("span",{class:"icon",part:"icon","aria-hidden":"true",html:k.get(String(b))||void 0,children:k.get(String(b))?void 0:String(b)}),g("span",{class:"body",children:[c("span",{class:"text",part:"text",children:this.textOf(u)}),x?c("span",{class:"desc",part:"description",children:String(x)}):null]})]]})})}),e.length===0&&c("div",{class:"empty",part:"empty",children:this.getProp("empty-text")||this.t("list.empty")}),c("div",{class:"sr-only",role:"status","aria-live":"polite",children:this.getState("status","")})]})}get uid(){return this._uid??=`nx-list-${Math.random().toString(36).slice(2,8)}`}update(){this.hadFocus=!!this.shadowRoot?.activeElement,super.update()}afterRender(){const e=this.getState("active",null);e!==null&&this.hadFocus&&this.itemEl(e)?.focus()}itemEls(){return Array.from(this.$$(".item"))}itemEl(e){return this.itemEls().find(t=>t.dataset.key===e)}onItemClick(e,t){this.getProp("selectable",!0)&&this.choose(t,e)}choose(e,t){const r=this.getProp("multi-select",!1),i=this.items.map((o,a)=>this.keyOf(o,a));let s=new Set(this.getState("selected",new Set));if(r&&t?.shiftKey&&this.anchor!==null&&i.includes(this.anchor)){const[o,a]=[i.indexOf(this.anchor),i.indexOf(e)].sort((l,d)=>l-d);s=new Set(i.slice(o,a+1))}else r&&(t?.ctrlKey||t?.metaKey)?(s.has(e)?s.delete(e):s.add(e),this.anchor=e):(s=new Set([e]),this.anchor=e);this.updateState({selected:s,active:e}),this.emitSelect()}emitSelect(){this.emit("select",{selected:this.getSelected(),keys:[...this.getState("selected",new Set)]})}onKeyDown(e){const t=e.target.closest(".item");if(!t||e.target.closest("input, textarea, select, button, a[href]"))return;const r=this.itemEls(),i=r.indexOf(t),s=t.dataset.key,o=(l,d=!1)=>{const h=r[Math.max(0,Math.min(r.length-1,l))];h&&(this[T].set("active",h.dataset.key),r.forEach(u=>u.tabIndex=u===h?0:-1),h.focus(),d&&this.getProp("multi-select",!1)&&this.choose(h.dataset.key,{shiftKey:!0}))},a=this.getProp("layout","list")==="cards"?this.columnCount(r):1;if(e.altKey&&(e.key==="ArrowUp"||e.key==="ArrowDown")&&this.canReorder){e.preventDefault(),this.moveItem(i,i+(e.key==="ArrowDown"?1:-1),s);return}switch(e.key){case"ArrowDown":e.preventDefault(),o(i+a,e.shiftKey);break;case"ArrowUp":e.preventDefault(),o(i-a,e.shiftKey);break;case"ArrowRight":a>1&&(e.preventDefault(),o(i+(this.isRtl()?-1:1),e.shiftKey));break;case"ArrowLeft":a>1&&(e.preventDefault(),o(i+(this.isRtl()?1:-1),e.shiftKey));break;case"Home":e.preventDefault(),o(0,e.shiftKey);break;case"End":e.preventDefault(),o(r.length-1,e.shiftKey);break;case"Enter":case" ":if(!this.getProp("selectable",!0))break;e.preventDefault(),this.choose(s,e.key===" "?{ctrlKey:this.getProp("multi-select",!1)}:e);break;case"a":case"A":(e.ctrlKey||e.metaKey)&&this.getProp("multi-select",!1)&&this.getProp("selectable",!0)&&(e.preventDefault(),this.updateState({selected:new Set(r.map(l=>l.dataset.key))}),this.emitSelect());break;default:if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const d=[...r.slice(i+1),...r.slice(0,i+1)].find(h=>h.querySelector(".text, .custom")?.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()));d&&(e.preventDefault(),o(r.indexOf(d)))}}}columnCount(e){if(e.length<2)return 1;const t=e[0].offsetTop,r=e.findIndex(i=>i.offsetTop!==t);return r===-1?e.length:r}moveItem(e,t,r){const i=this.items;if(!this.canReorder||e===t||e<0||t<0||e>=i.length||t>=i.length)return!1;const s=i[e],o=r??this.keyOf(s,e);if(this.store){if(!this.store.move(e,t))return!1}else{const a=i.slice();a.splice(e,1),a.splice(t,0,s),this.setState("data",a)}return this.updateState({active:o,status:this.t("list.moved",{item:this.textOf(s),to:t+1,total:i.length})}),this.emit("reorder",{item:s,from:e,to:t,items:this.items}),!0}dragStart(e,t){if(e.button!==0||!this.canReorder)return;e.preventDefault();const r=this.itemEls().findIndex(m=>m.dataset.key===t);this.drag={key:t,from:r,to:r};const i=e.currentTarget;i.setPointerCapture?.(e.pointerId);const s=this.itemEls();s[r]?.classList.add("dragging");const o=m=>{s.forEach((f,v)=>{f.classList.toggle("drop-before",v===m&&m<r),f.classList.toggle("drop-after",v===m&&m>r)})},a=m=>{const f=m.clientY;let v=r;s.forEach((w,b)=>{const x=w.getBoundingClientRect();f>x.top+x.height/2&&b>=r&&(v=b),f<x.top+x.height/2&&b<=r&&v===r&&b<r&&(v=Math.min(v,b))}),f<s[0].getBoundingClientRect().top+s[0].getBoundingClientRect().height/2&&(v=0),this.drag&&(this.drag.to=v),o(v)},l=m=>{i.removeEventListener("pointermove",a),i.removeEventListener("pointerup",d),i.removeEventListener("pointercancel",h),this.removeEventListener("keydown",u,!0);const f=this.drag?.to??r;this.drag=null,s.forEach(v=>v.classList.remove("dragging","drop-before","drop-after")),m&&f!==r&&this.moveItem(r,f,t)},d=()=>l(!0),h=()=>l(!1),u=m=>{m.key==="Escape"&&l(!1)};i.addEventListener("pointermove",a),i.addEventListener("pointerup",d),i.addEventListener("pointercancel",h),this.addEventListener("keydown",u,!0)}styles(){return`
      :host { display: block; font-size: 0.875rem; }
      .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
      .items { display: flex; flex-direction: column; gap: 1px; }
      .nx-list.cards .items { display: grid; grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr)); gap: 0.75rem; }
      .item {
        position: relative; display: flex; align-items: center; gap: 0.625rem; min-height: 2.5rem; padding: 0.5rem 0.75rem;
        color: var(--color-text); cursor: pointer; border-radius: var(--radius-md); user-select: none;
        transition: background-color var(--transition-duration), box-shadow var(--transition-duration);
      }
      .cards .item { flex-direction: column; align-items: flex-start; padding: 1rem; border: 1px solid var(--color-border); background: var(--color-surface); box-shadow: var(--shadow-sm); }
      .item:hover { background: var(--color-accent); }
      .item.selected { background: var(--color-accent); box-shadow: inset 0 0 0 1px var(--color-primary); }
      .item:focus-visible { outline: 2px solid var(--color-ring); outline-offset: -2px; }
      .item.dragging { opacity: 0.55; }
      .item.drop-before::before, .item.drop-after::after {
        content: ''; position: absolute; inset-inline: 0; height: 2px; background: var(--color-primary); border-radius: 1px;
      }
      .item.drop-before::before { top: -2px; }
      .item.drop-after::after { bottom: -2px; }
      .grip { display: inline-flex; flex-shrink: 0; padding: 0.25rem; margin-inline-start: -0.375rem; color: var(--color-text-secondary); cursor: grab; touch-action: none; }
      .grip:active { cursor: grabbing; }
      .icon { display: inline-flex; flex-shrink: 0; font-size: 1.125rem; color: var(--color-text-secondary); }
      .body { display: flex; flex-direction: column; min-width: 0; flex: 1; }
      .text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .desc { font-size: 0.75rem; color: var(--color-text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .custom { flex: 1; min-width: 0; }
      .empty { padding: 1.5rem 0.75rem; text-align: center; color: var(--color-text-secondary); }
      @media (prefers-reduced-motion: reduce) { .item { transition: none; } }
    `}}C("nx-list",Ni);const Di=n=>n==null||n===""||typeof n=="number"&&Number.isNaN(n),Oi=n=>n===void 0?n:JSON.parse(JSON.stringify(n));class Li extends P{static get observedAttributes(){return["schema","value","readonly","columns","label"]}values={};baseline={};dirty=!1;serverErrors={};controls=new Map;shown=new Map;rendered=null;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}get schema(){const e=this.getProp("schema",[]);return Array.isArray(e)?e:[]}get value(){const e={...this.values};for(const t of this.schema)e[t.name]===void 0&&t.default!==void 0&&(e[t.name]=t.default);return e}set value(e){this.values={...e??{}},this.baseline=Oi(this.values),this.serverErrors={},this.setDirty(!1),this.sync()}onAttributeChange(e,t,r){if(e==="value"&&r)try{this.value=JSON.parse(r)}catch{}}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}isDirty(){return this.dirty}markClean(){this.baseline=Oi(this.values),this.setDirty(!1)}setDirty(e){e!==this.dirty&&(this.dirty=e,this.toggleAttribute("dirty",e),this.emit("dirty-change",{dirty:e}))}messageFor(e,t){if(this.fieldHidden(e))return"";const r=this.serverErrors[e.name]?.[0];if(Di(t))return e.required?this.t("property.required"):"";if(e.type==="number"){const i=Number(t);if(Number.isNaN(i))return this.t("property.number");if(e.min!==void 0&&i<e.min)return this.t("property.min",{min:e.min});if(e.max!==void 0&&i>e.max)return this.t("property.max",{max:e.max})}if(e.pattern&&typeof t=="string")try{if(!new RegExp(`^(?:${e.pattern})$`).test(t))return this.t("property.pattern")}catch{}if(e.validate){const i=e.validate(t,this.value);if(typeof i=="string"&&i)return i}return r??""}validate(){const e={};let t=null;for(const[r,{control:i,field:s}]of this.controls){const o=s.type==="json"||s.type==="code"?i.validationMessage?.()||this.messageFor(s,this.values[r]):this.messageFor(s,this.values[r]);this.showMessage(r,o),o&&(e[r]=o,t??=i)}return t?.focus?.(),{valid:Object.keys(e).length===0,errors:e}}setErrors(e){this.serverErrors=Object.fromEntries(Object.entries(e).map(([t,r])=>[t,Array.isArray(r)?r:[r]]));for(const t of this.controls.keys())this.showMessage(t,this.serverErrors[t]?.[0]??"")}showMessage(e,t){const r=this.controls.get(e);r&&(t?r.control.setAttribute("error-text",t):r.control.removeAttribute("error-text"),r.row.querySelector(".ref-error")?.replaceChildren(t))}fieldHidden(e){return typeof e.hidden=="function"?!!e.hidden(this.value):!!e.hidden}fieldReadonly(e){return this.getProp("readonly",!1)?!0:typeof e.readonly=="function"?!!e.readonly(this.value):!!e.readonly}commit(e,t){let r=t;if(e.type==="number")r=Di(t)?void 0:Number(t);else if(e.type==="json"){if(typeof t=="string")try{r=t.trim()?JSON.parse(t):void 0}catch{r=this.values[e.name]}}else t===""&&(r=void 0);if(JSON.stringify(r)!==JSON.stringify(this.values[e.name])){if(this.serverErrors[e.name]){const{[e.name]:i,...s}=this.serverErrors;this.serverErrors=s,this.showMessage(e.name,"")}this.values={...this.values,[e.name]:r},this.setDirty(JSON.stringify(this.values)!==JSON.stringify(this.baseline)),this.sync(e.name),this.emit("change",{name:e.name,value:r,values:this.value})}}build(e){const t=e.type??"text",r=this.value,i=this.fieldReadonly(e),s=t==="json"?r[e.name]===void 0?"":JSON.stringify(r[e.name],null,2):r[e.name]??"",o={label:e.label??e.name,"helper-text":e.help,required:!!e.required,placeholder:e.placeholder,value:s,readonly:i||void 0},a={onChange:d=>{d.stopPropagation(),this.commit(e,d.detail?.value??d.target.value)},onInput:d=>{["text","password","number","textarea",void 0].includes(e.type)&&this.commit(e,d.target.value)}};let l;return t==="boolean"?l=c("nx-switch",{label:e.label??e.name,"helper-text":e.help,checked:!!r[e.name],disabled:i||void 0,onChange:d=>{d.stopPropagation(),this.commit(e,d.target.checked)}}):t==="select"?l=c("nx-select",{...o,readonly:void 0,disabled:i||void 0,options:e.options??[],...a}):t==="date"?l=c("nx-datepicker",{...o,readonly:void 0,disabled:i||void 0,...a}):t==="textarea"?l=c("nx-textarea",{...o,rows:4,...a}):t==="json"||t==="code"?l=c("nx-code-editor",{...o,language:t==="json"?"json":e.language??"text",height:"9rem",...a}):t==="reference"?l=this.buildReference(e):l=c("nx-input",{...o,type:t==="number"?"number":t==="password"?"password":"text",min:e.min,max:e.max,...a}),{row:c("div",{class:"row",part:"row","data-name":e.name,hidden:this.fieldHidden(e)||void 0,children:l}),control:l}}referenceText(e){const t=this.value[e.name];return(this.shown.get(e.name)??(t!==void 0&&e.display?e.display(t):t!==void 0?String(t):""))||"—"}buildReference(e){const t=`pg-${e.name}`,r=async()=>{const s=await e.picker?.(this.values[e.name]);s&&(this.shown.set(e.name,s.text),this.commit(e,s.value))},i=g("div",{class:"reference",part:"reference",children:[g("label",{class:"ref-label",for:t,children:[e.label??e.name,e.required&&c("span",{class:"req","aria-hidden":"true",children:" *"})]}),g("div",{class:"ref-line",children:[c("output",{class:"ref-text",id:t,"aria-describedby":`${t}-err`,children:this.referenceText(e)}),c("button",{type:"button",class:"ref-choose",disabled:this.fieldReadonly(e)||void 0,onClick:r,children:this.t("property.choose")}),c("button",{type:"button",class:"ref-clear",hidden:this.fieldReadonly(e)||this.value[e.name]===void 0||void 0,onClick:()=>{this.shown.delete(e.name),this.commit(e,void 0)},children:this.t("property.clear")})]}),e.help&&c("div",{class:"ref-help",children:e.help}),c("div",{class:"ref-error",id:`${t}-err`,role:"alert"})]});return Object.assign(i,{focus:()=>i.querySelector(".ref-choose").focus(),validationMessage:()=>""}),i}render(){const e=this.schema;this.rendered=e,this.controls.clear();const t=new Map;for(const s of e)(t.get(s.group??"")??t.set(s.group??"",[]).get(s.group??"")).push(s);const r=Number(this.getProp("columns",0)),i=[...t.entries()].map(([s,o])=>{const a=o.map(l=>{const d=this.build(l);return this.controls.set(l.name,{...d,field:l}),d.row});return g("section",{class:"group",part:"group",children:[s&&c("h3",{class:"heading",part:"heading",children:s}),c("div",{class:"fields",style:r>0?{gridTemplateColumns:`repeat(${r}, minmax(0, 1fr))`}:void 0,children:a})]})});return queueMicrotask(()=>this.sync()),c("div",{class:"grid",part:"grid",role:"group","aria-label":this.getProp("label")||void 0,children:i})}update(){if(this.rendered&&this.rendered===this.schema){this.sync();return}super.update()}sync(e){const t=this.value;for(const[r,{row:i,control:s,field:o}]of this.controls){i.hidden=this.fieldHidden(o);const a=this.fieldReadonly(o),l=o.type??"text";if(l==="reference"){s.querySelector(".ref-text").textContent=this.referenceText(o),s.querySelector(".ref-choose").disabled=a,s.querySelector(".ref-clear").hidden=a||t[r]===void 0;continue}if(l==="boolean")s.checked!==!!t[r]&&(s.checked=!!t[r]);else if(r!==e){const d=l==="json"?t[r]===void 0?"":JSON.stringify(t[r],null,2):t[r]??"";s.value!==d&&String(s.value??"")!==String(d)&&(s.value=d)}["text","password","number","textarea","json","code"].includes(l)?s.toggleAttribute("readonly",a):s.toggleAttribute("disabled",a)}}styles(){return`
      :host { display: block; font-size: 0.875rem; }
      .grid { display: flex; flex-direction: column; gap: 1.5rem; }
      .heading { margin: 0 0 0.75rem; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-text-secondary); }
      .fields { display: grid; gap: 1rem 1.25rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); align-items: start; }
      .row[hidden] { display: none; }
      .row:has(nx-code-editor), .row:has(nx-textarea), .row:has(.reference) { grid-column: 1 / -1; }
      .reference { display: flex; flex-direction: column; gap: 0.375rem; }
      .ref-label { font-weight: 500; line-height: 1.25; }
      .ref-line { display: flex; align-items: center; gap: 0.5rem; min-height: 2.25rem; padding: 0 0.5rem 0 0.75rem; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-background); }
      .ref-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .ref-choose, .ref-clear { height: 1.75rem; padding: 0 0.625rem; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-surface); color: var(--color-text); font: inherit; font-size: 0.8125rem; cursor: pointer; }
      .ref-choose:hover, .ref-clear:hover { background: var(--color-accent); }
      .ref-choose:disabled { opacity: 0.5; cursor: default; }
      .ref-choose:focus-visible, .ref-clear:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 1px; }
      .ref-help { font-size: 0.8125rem; color: var(--color-text-secondary); }
      .ref-error { font-size: 0.8125rem; color: var(--color-error-text); }
      .ref-error:empty { display: none; }
    `}}C("nx-property-grid",Li);const ut=new Map,Bt=new Map,Ue=new Map;function po(n,e){ut.set(n,e),Bt.delete(n),Ue.delete(n)}function fo(n,e){Bt.set(n,e),ut.delete(n),Ue.delete(n)}function mo(n){const e=ut.get(n);if(e)return Promise.resolve(e);const t=Bt.get(n);if(!t)return Promise.resolve(null);let r=Ue.get(n);return r||(r=t().then(i=>{const s=typeof i=="function"?i:i?.default;return typeof s!="function"?null:(ut.set(n,s),s)},()=>(Ue.delete(n),null)),Ue.set(n,r)),r}const Ri=(n,e="")=>new RegExp(typeof n=="string"?n:n.source,`y${e}${typeof n=="string"?"":n.flags.replace(/[gy]/g,"")}`),y=(n,e,t={})=>({re:Ri(e,t.ci?"i":""),type:n,...t}),V=(n,e=!1,t="[A-Za-z_$][\\w$]*")=>{const r=new Map;for(const[i,s]of n)for(const o of s.split(/\s+/).filter(Boolean))r.set(e?o.toLowerCase():o,i);return{re:Ri(t),type:null,words:r,ci:e}},Z=y("comment","//[^\\n]*"),H=y("comment","/\\*[\\s\\S]*?(?:\\*/|$)"),de=y("comment","#[^\\n]*"),D=y("string",'"(?:\\\\.|[^"\\\\\\n])*"?'),_=y("string","'(?:\\\\.|[^'\\\\\\n])*'?"),Fi=y("string","`(?:\\\\[\\s\\S]|[^`\\\\])*`?"),L=y("number","\\b(?:0[xX][\\da-fA-F_]+|0[bB][01_]+|\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?)(?:[uUlLfFdDnN]{0,2})\\b"),Ii=y("variable","\\$(?:\\{[^}\\n]*\\}|[A-Za-z_]\\w*|[0-9@#?*!$-])"),te={comment:{line:"//",block:["/*","*/"]}},ji=(n,e)=>{const t=n.slice(0,Math.max(0,Math.min(e,n.length)));return{line:t.split(`
`).length,column:t.length-t.lastIndexOf(`
`)}};function Vi(n,e={}){if(!n.trim())return null;let t=0;const r=(l,d=t)=>{throw{message:l,at:d}},i=()=>{for(;;){for(;t<n.length&&/[ \t\r\n]/.test(n[t]);)t++;if(e.comments&&n.startsWith("//",t)){for(;t<n.length&&n[t]!==`
`;)t++;continue}if(e.comments&&n.startsWith("/*",t)){const l=n.indexOf("*/",t+2);l<0&&r("a comment is not closed"),t=l+2;continue}return}},s=()=>t>=n.length?"the text ends too soon":`unexpected "${n[t]}"`,o=()=>{for(t++;t<n.length&&n[t]!=='"';)n[t]===`
`&&r("a string cannot continue onto a new line"),n[t]==="\\"&&(t++,/["\\/bfnrtu]/.test(n[t]??"")||r("unknown escape")),t++;n[t]!=='"'&&r("a string is not closed"),t++},a=()=>{i();const l=n[t];if(l==="{"){if(t++,i(),n[t]==="}"){t++;return}for(;;){if(i(),e.trailingCommas&&n[t]==="}"){t++;return}if(n[t]!=='"'&&r(`${s()}, a name in quotes was expected`),o(),i(),n[t]!==":"&&r(`${s()}, ":" was expected`),t++,a(),i(),n[t]===","){t++;continue}if(n[t]==="}"){t++;return}r(`${s()}, "," or "}" was expected`)}}else if(l==="["){if(t++,i(),n[t]==="]"){t++;return}for(;;){if(i(),e.trailingCommas&&n[t]==="]"){t++;return}if(a(),i(),n[t]===","){t++;continue}if(n[t]==="]"){t++;return}r(`${s()}, "," or "]" was expected`)}}else if(l==='"')o();else if(/-|\d/.test(l??"")){const d=/^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(n.slice(t));d||r("not a valid number"),t+=d[0].length}else{const d=/^(true|false|null)/.exec(n.slice(t));d||r(`${s()}, a value was expected`),t+=d[0].length}};try{return a(),i(),t<n.length&&r(`${s()}, nothing should follow the value`),null}catch(l){const d=l;if(typeof d?.at!="number")throw l;return{message:d.message,...ji(n,d.at)}}}function go(n){if(!n.trim()||typeof DOMParser>"u")return null;const t=new DOMParser().parseFromString(n,"application/xml").querySelector("parsererror");if(!t)return null;const r=(t.textContent??"not well formed").trim(),i=/line (\d+) at column (\d+)/i.exec(r)??/Line Number (\d+), Column (\d+)/i.exec(r);return{message:r.split(`
`).find(o=>/error|expected|mismatch|unclosed|invalid/i.test(o)&&!/^This page/i.test(o))?.replace(/^.*?(?:error on line \d+ at column \d+:|XML Parsing Error:)\s*/i,"").trim()||"not well formed",line:i?Number(i[1]):1,column:i?Number(i[2]):1}}function bo(n){const e=/\\u(?![0-9a-fA-F]{4})/.exec(n);return e?{message:"a \\u escape needs four hex digits",...ji(n,e.index)}:null}const qi="as async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch throw try typeof var void while with yield",vo="true false null undefined NaN Infinity this",_i="Array Boolean Date Error Map Number Object Promise RegExp Set String Symbol BigInt JSON Math console window document",yo="abstract any declare enum implements interface keyof namespace never override private protected public readonly type unknown unique infer is satisfies asserts module require",xo="string number boolean object symbol bigint void Record Partial Required Readonly Pick Omit Promise Array",Bi=n=>[Z,H,Fi,D,_,y("string","/(?![*/])(?:\\\\.|\\[(?:\\\\.|[^\\]\\\\\\n])*\\]|[^/\\\\\\n[])+/[dgimsuyv]*",{after:"=(:,[!&|?{};>+-*%<"}),y("meta","@[A-Za-z_$][\\w$.]*"),L,V([["keyword",n?`${qi} ${yo}`:qi],["literal",vo],["type",n?`${_i} ${xo}`:_i]])],wo="abstract assert break case catch class const continue default do else enum extends final finally for goto if implements import instanceof interface native new package private protected public return static strictfp super switch synchronized this throw throws transient try var volatile while record sealed permits yield",ko="boolean byte char double float int long short void String Object Integer Long Double Float Boolean Character List Map Set Optional Exception RuntimeException Class",So="abstract as assert break case catch class continue def default do else enum extends final finally for if implements import in instanceof interface new package private protected public return static super switch this throw throws trait try var while",Ao="boolean byte char double float int long short void String Object Integer Long Double Float Boolean List Map Set Closure Date BigDecimal BigInteger Exception",Co="select from where and or not in is like between exists distinct as join inner left right full outer cross on using group by having order asc desc limit offset union all intersect except insert into values update set delete create alter drop table view index database schema column constraint primary key foreign references unique default check add rename to truncate begin commit rollback transaction case when then else end with recursive returning if cascade grant revoke trigger procedure function returns declare exec execute explain analyze pragma vacuum",Eo="int integer bigint smallint tinyint decimal numeric float real double precision char varchar text clob blob boolean bool date time timestamp datetime interval uuid json jsonb serial bytea",Po="and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case",$o="if then else elif fi for while until do done case esac in function select time return exit break continue local export readonly declare unset shift source alias eval exec set trap wait",Ui="auto break case const continue default do else enum extern for goto if inline register restrict return sizeof static struct switch typedef union volatile while _Bool _Complex",Ki="void char short int long float double signed unsigned size_t ssize_t uint8_t uint16_t uint32_t uint64_t int8_t int16_t int32_t int64_t bool FILE NULL",zo=`${Ui} alignas alignof and bitand bitor catch class compl concept consteval constexpr constinit const_cast decltype delete dynamic_cast explicit export final friend mutable namespace new noexcept not operator or override private protected public reinterpret_cast requires static_assert static_cast template this throw try typeid typename using virtual xor co_await co_return co_yield`,Mo="abstract as base break case catch checked class const continue default delegate do else enum event explicit extern finally fixed for foreach goto if implicit in interface internal is lock namespace new operator out override params private protected public readonly ref return sealed sizeof stackalloc static struct switch this throw try typeof unchecked unsafe using virtual volatile while async await var yield record init required with when where get set partial",To="bool byte char decimal double float int long object sbyte short string uint ulong ushort void dynamic String Object List Dictionary Task IEnumerable Exception",No="break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var",Do="as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait type unsafe use where while",Oo="as break by catch class companion constructor continue crossinline data do else enum expect actual external final finally for fun get if import in infix init inline inner interface internal is lateinit noinline object open operator out override package private protected public reified return sealed set super suspend this throw try typealias val var vararg when where while",Lo="actor any as associatedtype async await break case catch class continue default defer deinit do else enum extension fallthrough fileprivate final for func guard if import in indirect init inout internal is lazy let mutating nonmutating open operator override private protocol public repeat rethrows return self Self static struct subscript super switch throws try typealias var weak where while",Ro="abstract and as break callable case catch class clone const continue declare default do echo else elseif empty enddeclare endfor endforeach endif endswitch endwhile enum extends final finally fn for foreach function global goto if implements include include_once instanceof insteadof interface isset list match namespace new or print private protected public readonly require require_once return static switch throw trait try unset use var while xor yield",Fo="alias and begin break case class def defined? do else elsif end ensure for if in module next nil not or redo rescue retry return self super then undef unless until when while yield require require_relative include extend attr_accessor attr_reader attr_writer puts",Io="query mutation subscription fragment on type interface union enum scalar input extend schema directive implements repeatable",Ut=y("meta","@[\\w-]+"),Xi=[Z,H],Kt=[y("string",'"[^"]*"?'),y("string","'[^']*'?")],jo=[{id:"text",label:"Plain text",aliases:["plaintext","plain","txt","none","log"],extensions:["txt","log","text"],mime:"text/plain"},{id:"javascript",label:"JavaScript",aliases:["js","jsx","node","nodejs","ecmascript","es6"],extensions:["js","mjs","cjs","jsx"],...te,rules:Bi(!1),mime:"text/javascript"},{id:"typescript",label:"TypeScript",aliases:["ts","tsx"],extensions:["ts","tsx","mts","cts"],...te,rules:Bi(!0),mime:"text/typescript"},{id:"json",label:"JSON",aliases:["geojson","webmanifest"],extensions:["json","map","geojson","webmanifest"],filenames:[".babelrc",".eslintrc"],mime:"application/json",validate:n=>Vi(n),rules:[D,y("literal","\\b(?:true|false|null)\\b"),L]},{id:"jsonc",label:"JSON with comments",aliases:["json5","jsonl-comments"],extensions:["jsonc","json5"],filenames:["tsconfig.json","jsconfig.json",".eslintrc.json"],...te,mime:"application/json",validate:n=>Vi(n,{comments:!0,trailingCommas:!0}),rules:[Z,H,D,_,y("literal","\\b(?:true|false|null)\\b"),L]},{id:"groovy",label:"Groovy",aliases:["gvy","gradle"],extensions:["groovy","gvy","gy","gsh","gradle"],filenames:["Jenkinsfile"],...te,rules:[Z,H,y("string",'"""[\\s\\S]*?(?:"""|$)'),y("string","'''[\\s\\S]*?(?:'''|$)"),y("string","/(?![*/])(?:\\\\.|[^/\\\\\\n])+/",{after:"=(:,[!&|?{};~"}),D,_,y("meta","@[A-Za-z_$][\\w$.]*"),y("variable","\\$(?:\\{[^}\\n]*\\}|[A-Za-z_]\\w*)"),L,V([["keyword",So],["literal","true false null this it"],["type",Ao]])],mime:"text/x-groovy"},{id:"java",label:"Java",aliases:["jsp"],extensions:["java"],...te,rules:[Z,H,y("string",'"""[\\s\\S]*?(?:"""|$)'),D,_,y("meta","@[A-Za-z_$][\\w$.]*"),L,V([["keyword",wo],["literal","true false null"],["type",ko]])],mime:"text/x-java"},{id:"kotlin",label:"Kotlin",aliases:["kt","kts"],extensions:["kt","kts"],...te,rules:[Z,H,y("string",'"""[\\s\\S]*?(?:"""|$)'),D,_,y("meta","@[A-Za-z_$][\\w$.]*"),L,V([["keyword",Oo],["literal","true false null"],["type","Int Long Short Byte Float Double Boolean Char String Unit Any Nothing List Map Set Array"]])]},{id:"csharp",label:"C#",aliases:["cs","c#","dotnet"],extensions:["cs","csx"],...te,rules:[Z,H,y("string",'@"(?:""|[^"])*"?'),D,_,y("meta","^#[ \\t]*[a-z]+[^\\n]*",{bol:!0}),L,V([["keyword",Mo],["literal","true false null"],["type",To]])]},{id:"c",label:"C",aliases:["h"],extensions:["c","h"],...te,rules:[Z,H,y("meta","#[ \\t]*[a-z]+(?:[ \\t]*<[^>\\n]*>)?",{bol:!0}),D,_,L,V([["keyword",Ui],["type",Ki],["literal","true false NULL"]])]},{id:"cpp",label:"C++",aliases:["c++","cc","cxx","hpp"],extensions:["cpp","cc","cxx","hpp","hh","hxx","ino"],...te,rules:[Z,H,y("meta","#[ \\t]*[a-z]+(?:[ \\t]*<[^>\\n]*>)?",{bol:!0}),y("string",'R"\\(([\\s\\S]*?)(?:\\)"|$)'),D,_,L,V([["keyword",zo],["type",`${Ki} string vector map set unique_ptr shared_ptr optional auto`],["literal","true false nullptr NULL"]])]},{id:"go",label:"Go",aliases:["golang"],extensions:["go"],...te,rules:[Z,H,Fi,D,_,L,V([["keyword",No],["literal","true false nil iota"],["type","bool byte complex64 complex128 error float32 float64 int int8 int16 int32 int64 rune string uint uint8 uint16 uint32 uint64 uintptr any"]])]},{id:"rust",label:"Rust",aliases:["rs"],extensions:["rs"],...te,rules:[Z,H,y("string",'r#*"[\\s\\S]*?(?:"#*|$)'),D,y("string","'(?:\\\\.|[^'\\\\\\n])'"),y("meta","#!?\\[[^\\]\\n]*\\]"),L,V([["keyword",Do],["literal","true false None Some Ok Err"],["type","bool char f32 f64 i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize str String Vec Option Result Box"]])]},{id:"swift",label:"Swift",aliases:[],extensions:["swift"],...te,rules:[Z,H,y("string",'"""[\\s\\S]*?(?:"""|$)'),D,y("meta","@[A-Za-z_]\\w*"),L,V([["keyword",Lo],["literal","true false nil"],["type","Int Double Float Bool String Character Array Dictionary Set Optional Any AnyObject Void"]])]},{id:"php",label:"PHP",aliases:[],extensions:["php","phtml","php5","inc"],comment:{line:"//",block:["/*","*/"]},rules:[Z,de,H,D,_,y("meta","<\\?(?:php|=)?|\\?>"),y("variable","\\$[A-Za-z_]\\w*"),L,V([["keyword",Ro],["literal","true false null TRUE FALSE NULL"],["type","int float string bool array object mixed void iterable callable self parent"]],!1,"[A-Za-z_][\\w]*")],mime:"application/x-httpd-php"},{id:"ruby",label:"Ruby",aliases:["rb"],extensions:["rb","rake","gemspec","ru"],filenames:["Rakefile","Gemfile","Vagrantfile"],comment:{line:"#"},indentAfter:/(?:\b(?:def|class|module|if|unless|while|until|case|begin|do|else|elsif|when|rescue|ensure)\b[^\n]*|\|[^|\n]*\||[{[(])\s*$/,rules:[de,y("string","=begin[\\s\\S]*?(?:=end|$)",{bol:!0}),D,_,y("variable","[@$]{1,2}[A-Za-z_]\\w*"),y("literal",":[A-Za-z_]\\w*[?!]?"),L,V([["keyword",Fo],["literal","true false nil"]],!1,"[A-Za-z_]\\w*[?!]?")]},{id:"python",label:"Python",aliases:["py","py3","python3"],extensions:["py","pyw","pyi"],comment:{line:"#"},indentAfter:/[:{[(]\s*(?:#[^\n]*)?$/,rules:[de,y("string",'[rRbBfFuU]{0,2}"""[\\s\\S]*?(?:"""|$)'),y("string","[rRbBfFuU]{0,2}'''[\\s\\S]*?(?:'''|$)"),y("string",'[rRbBfFuU]{0,2}"(?:\\\\.|[^"\\\\\\n])*"?'),y("string","[rRbBfFuU]{0,2}'(?:\\\\.|[^'\\\\\\n])*'?"),y("meta","@[A-Za-z_][\\w.]*"),L,V([["keyword",Po],["literal","True False None self cls"],["type","int float str bool list dict set tuple bytes object type range Exception"]],!1,"[A-Za-z_]\\w*")],mime:"text/x-python"},{id:"lua",label:"Lua",aliases:[],extensions:["lua"],comment:{line:"--",block:["--[[","]]"]},indentAfter:/(?:\b(?:then|do|else|function|repeat)\b[^\n]*|[{(])\s*$/,rules:[y("comment","--\\[(=*)\\[[\\s\\S]*?(?:\\]\\1\\]|$)"),y("comment","--[^\\n]*"),y("string","\\[(=*)\\[[\\s\\S]*?(?:\\]\\1\\]|$)"),D,_,L,V([["keyword","and break do else elseif end for function goto if in local not or repeat return then until while"],["literal","true false nil"],["type","self string table math io os"]],!1,"[A-Za-z_]\\w*")]},{id:"shell",label:"Shell",aliases:["sh","bash","zsh","ksh","console","terminal"],extensions:["sh","bash","zsh","ksh","command"],filenames:[".bashrc",".bash_profile",".zshrc",".profile",".envrc"],comment:{line:"#"},indentAfter:/(?:\b(?:then|do|else)\b|\{|\()\s*$/,rules:[y("meta","#![^\\n]*",{bol:!0}),de,D,_,y("string","\\$\\([^)\\n]*\\)?"),Ii,L,V([["keyword",$o],["literal","true false"]],!1,"[A-Za-z_][\\w-]*")],mime:"text/x-sh"},{id:"powershell",label:"PowerShell",aliases:["ps1","pwsh","ps"],extensions:["ps1","psm1","psd1"],comment:{line:"#",block:["<#","#>"]},rules:[y("comment","<#[\\s\\S]*?(?:#>|$)"),de,y("string",'@"[\\s\\S]*?(?:"@|$)'),D,_,y("variable","\\$[A-Za-z_]\\w*|\\$\\{[^}\\n]*\\}"),L,V([["keyword","begin break catch class continue data do dynamicparam else elseif end exit filter finally for foreach from function if in param process return switch throw trap try until using var while workflow"],["literal","true false null"]],!0,"[A-Za-z_][\\w-]*")]},{id:"batch",label:"Batch file",aliases:["bat","cmd","dos"],extensions:["bat","cmd"],comment:{line:"REM "},rules:[y("comment","(?:rem\\b|::)[^\\n]*",{bol:!0,ci:!0}),D,y("variable","%[\\w~:*-]+%?|!\\w+!"),L,V([["keyword","if else for in do goto call exit echo set setlocal endlocal not exist errorlevel defined equ neq lss leq gtr geq pause start copy move del dir cd md rd type"],["literal","on off"]],!0,"[A-Za-z_]\\w*")]},{id:"dockerfile",label:"Dockerfile",aliases:["docker","containerfile"],extensions:["dockerfile"],filenames:["Dockerfile","Containerfile"],comment:{line:"#"},rules:[de,y("keyword","(?:FROM|RUN|CMD|LABEL|MAINTAINER|EXPOSE|ENV|ADD|COPY|ENTRYPOINT|VOLUME|USER|WORKDIR|ARG|ONBUILD|STOPSIGNAL|HEALTHCHECK|SHELL)\\b",{bol:!0}),D,_,Ii,L,y("keyword","\\b(?:AS)\\b")]},{id:"sql",label:"SQL",aliases:["mysql","postgres","postgresql","pgsql","plsql","sqlite","mariadb","tsql"],extensions:["sql","ddl","dml"],comment:{line:"--",block:["/*","*/"]},rules:[y("comment","--[^\\n]*"),H,_,y("string",'"[^"\\n]*"?'),y("string","`[^`\\n]*`?"),L,V([["keyword",Co],["type",Eo],["literal","true false null"]],!0,"[A-Za-z_][\\w$]*")],mime:"text/x-sql"},{id:"graphql",label:"GraphQL",aliases:["gql"],extensions:["graphql","gql","graphqls"],comment:{line:"#"},rules:[de,y("string",'"""[\\s\\S]*?(?:"""|$)'),D,y("variable","\\$[A-Za-z_]\\w*"),y("meta","@[A-Za-z_]\\w*"),L,V([["keyword",Io],["literal","true false null"],["type","Int Float String Boolean ID"]],!1,"[A-Za-z_]\\w*")]},{id:"html",label:"HTML",aliases:["htm","xhtml","vue","svelte"],extensions:["html","htm","xhtml","vue","svelte","jsp","ejs"],comment:{block:["<!--","-->"]},mime:"text/html",rules:[y("comment","<!--[\\s\\S]*?(?:-->|$)"),y("meta","<![A-Za-z][^>\\n]*>?"),y("tag","</?[A-Za-z][\\w:.-]*|/?>"),y("attr","[A-Za-z_:@#][\\w:.@#-]*(?==)"),...Kt,y("variable","&[#\\w]+;")]},{id:"xml",label:"XML",aliases:["svg","xsd","xsl","xslt","rss","atom","plist","pom","wsdl"],extensions:["xml","svg","xsd","xsl","xslt","rss","atom","plist","wsdl","xaml","csproj","config"],filenames:["pom.xml"],comment:{block:["<!--","-->"]},mime:"application/xml",validate:go,rules:[y("comment","<!--[\\s\\S]*?(?:-->|$)"),y("string","<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>|$)"),y("meta","<\\?[\\s\\S]*?(?:\\?>|$)|<![A-Za-z][^>\\n]*>?"),y("tag","</?[A-Za-z_][\\w:.-]*|\\??/?>"),y("attr","[A-Za-z_:][\\w:.-]*(?==)"),...Kt,y("variable","&[#\\w]+;")]},{id:"twig",label:"Twig / Jinja",aliases:["jinja","jinja2","django","liquid","nunjucks","blade","handlebars","hbs","mustache","njk"],extensions:["twig","jinja","jinja2","j2","njk","liquid","hbs","handlebars","mustache","blade.php"],comment:{block:["{#","#}"]},rules:[y("comment","\\{#[\\s\\S]*?(?:#\\}|$)"),y("comment","<!--[\\s\\S]*?(?:-->|$)"),y("meta","\\{%[-~]?|[-~]?%\\}|\\{\\{[-~]?|[-~]?\\}\\}"),y("tag","</?[A-Za-z][\\w:.-]*|/?>"),y("attr","[A-Za-z_:@#][\\w:.@#-]*(?==)"),...Kt,V([["keyword","if elseif else endif for endfor in set endset block endblock extends include import from as macro endmacro call endcall with endwith autoescape endautoescape raw endraw filter endfilter embed endembed use verbatim endverbatim apply endapply not and or is"],["literal","true false null none"]],!1,"[A-Za-z_]\\w*")]},{id:"css",label:"CSS",aliases:[],extensions:["css"],comment:{block:["/*","*/"]},mime:"text/css",rules:[H,D,_,Ut,y("number","#[\\da-fA-F]{3,8}\\b"),y("number","-?(?:\\d+\\.?\\d*|\\.\\d+)(?:%|[a-z]{1,4})?"),y("variable","--[\\w-]+"),y("key","[A-Za-z-]+(?=\\s*:(?!:))"),y("tag","[.#][\\w-]+|::?[\\w-]+"),y("literal","!important")]},{id:"scss",label:"SCSS / Sass",aliases:["sass"],extensions:["scss","sass"],comment:{line:"//",block:["/*","*/"]},rules:[...Xi,D,_,Ut,y("variable","\\$[\\w-]+|--[\\w-]+"),y("number","#[\\da-fA-F]{3,8}\\b"),y("number","-?(?:\\d+\\.?\\d*|\\.\\d+)(?:%|[a-z]{1,4})?"),y("key","[A-Za-z-]+(?=\\s*:(?!:))"),y("tag","&|[.#][\\w-]+|::?[\\w-]+")]},{id:"less",label:"Less",aliases:[],extensions:["less"],comment:{line:"//",block:["/*","*/"]},rules:[...Xi,D,_,y("variable","@[\\w-]+(?=\\s*:)|@\\{[\\w-]+\\}"),Ut,y("number","#[\\da-fA-F]{3,8}\\b"),y("number","-?(?:\\d+\\.?\\d*|\\.\\d+)(?:%|[a-z]{1,4})?"),y("key","[A-Za-z-]+(?=\\s*:(?!:))"),y("tag","&|[.#][\\w-]+|::?[\\w-]+")]},{id:"markdown",label:"Markdown",aliases:["md","mdx","mkd","commonmark"],extensions:["md","markdown","mdx","mkd"],comment:{block:["<!--","-->"]},mime:"text/markdown",rules:[y("string","```[\\s\\S]*?(?:```|$)|~~~[\\s\\S]*?(?:~~~|$)"),y("comment","<!--[\\s\\S]*?(?:-->|$)"),y("heading","#{1,6}[ \\t][^\\n]*",{bol:!0}),y("meta","(?:[-*+]|\\d+[.)])[ \\t]",{bol:!0}),y("meta",">[ \\t]?",{bol:!0}),y("string","`[^`\\n]+`"),y("emphasis","\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__|\\*[^*\\n]+\\*|_[^_\\n]+_"),y("attr","!?\\[[^\\]\\n]*\\]"),y("variable","\\([^)\\s]+\\)|<https?://[^>\\s]+>")]},{id:"plantuml",label:"PlantUML",aliases:["puml","uml"],extensions:["puml","plantuml","pu","wsd","iuml"],comment:{line:"'",block:["/'","'/"]},rules:[y("comment","/'[\\s\\S]*?(?:'/|$)"),y("comment","'[^\\n]*"),y("meta","@(?:start|end)\\w+[^\\n]*"),D,y("operator","[-.=<>|*o#x+^]*(?:-|\\.)+[-.=<>|*o#x+^\\[\\]]*>|<[-.=|*o#x+^]*(?:-|\\.)+"),y("variable","\\$[A-Za-z_]\\w*"),y("meta","![a-z]+"),L,V([["keyword","actor participant boundary control entity database collections queue class interface abstract enum annotation object package namespace node folder frame cloud component usecase rectangle state partition title legend header footer note end alt else opt loop par break critical group activate deactivate destroy return as of over left right top bottom skinparam hide show start stop if then elseif endif while endwhile repeat fork join"],["literal","true false"]],!1,"[A-Za-z_]\\w*")]},{id:"properties",label:"Properties",aliases:["props","java-properties","jproperties"],extensions:["properties"],filenames:[".env"],comment:{line:"#"},mime:"text/x-java-properties",validate:bo,rules:[y("comment","[#!][^\\n]*",{bol:!0}),y("key","[^\\s=:#!][^=:\\n]*?(?=\\s*[=:]|\\s+\\S|$)",{bol:!0}),y("operator","[=:]"),y("variable","\\$\\{[^}\\n]*\\}"),y("meta","\\\\u[\\da-fA-F]{4}|\\\\[\\s\\S]")]},{id:"ini",label:"INI",aliases:["cfg","conf","desktop","editorconfig"],extensions:["ini","cfg","conf","desktop","editorconfig"],filenames:[".gitconfig",".editorconfig"],comment:{line:";"},rules:[y("comment","[;#][^\\n]*",{bol:!0}),y("heading","\\[[^\\]\\n]*\\]",{bol:!0}),y("key","[^\\s=\\[;#][^=\\n]*?(?=\\s*=)",{bol:!0}),y("operator","="),D,_,L,y("literal","\\b(?:true|false|yes|no|on|off)\\b",{ci:!0})]},{id:"toml",label:"TOML",aliases:["cargo"],extensions:["toml"],filenames:["Cargo.lock","pyproject.toml"],comment:{line:"#"},rules:[de,y("string",'"""[\\s\\S]*?(?:"""|$)'),y("string","'''[\\s\\S]*?(?:'''|$)"),D,y("string","'[^'\\n]*'?"),y("heading","\\[\\[?[^\\]\\n]*\\]\\]?",{bol:!0}),y("key","[\\w.-]+(?=\\s*=)",{bol:!0}),y("number","\\d{4}-\\d{2}-\\d{2}(?:[T ]\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?(?:Z|[+-]\\d{2}:\\d{2})?)?"),L,y("literal","\\b(?:true|false)\\b")]},{id:"yaml",label:"YAML",aliases:["yml"],extensions:["yaml","yml"],filenames:[".clang-format"],comment:{line:"#"},indentAfter:/:\s*(?:#[^\n]*)?$|(?:^|\s)-\s*$/,mime:"text/yaml",rules:[de,y("meta","---|\\.\\.\\.",{bol:!0}),y("key",`(?:-\\s+)?[^\\s#:"'\\-][^:#\\n]*?(?=:(?:\\s|$))|"[^"\\n]*"(?=\\s*:)|'[^'\\n]*'(?=\\s*:)`,{bol:!1}),D,y("string","'[^'\\n]*'?"),y("variable","[&*][\\w-]+"),y("meta","![\\w!<>:./-]*"),y("literal","\\b(?:true|false|null|yes|no|on|off|~)\\b",{ci:!0}),L,y("operator","[|>][+-]?(?=\\s*$)")]},{id:"diff",label:"Diff",aliases:["patch"],extensions:["diff","patch"],comment:void 0,rules:[y("meta","(?:diff --git|index |--- |\\+\\+\\+ |@@)[^\\n]*",{bol:!0}),y("added","\\+[^\\n]*",{bol:!0}),y("removed","-[^\\n]*",{bol:!0})]},{id:"regex",label:"Regular expression",aliases:["regexp","re"],extensions:[],rules:[y("operator","\\\\.|[()|?*+{}^$.]|\\[(?:\\\\.|[^\\]\\\\])*\\]")]}],Xt=new Map,Ht=new Map,Wt=new Map,Hi=new Map;function Wi(n){Xt.set(n.id,n),Ht.set(n.id,n);for(const e of n.aliases)Ht.set(e.toLowerCase(),n);for(const e of n.extensions)Wt.set(e.toLowerCase(),n);for(const e of n.filenames??[])Hi.set(e.toLowerCase(),n)}jo.forEach(Wi);function Yi(){return[...Xt.values()]}function Yt(n){return n?Ht.get(String(n).trim().toLowerCase())??null:null}function Gi(n){if(!n)return null;const e=String(n).split(/[\\/]/).pop().toLowerCase(),t=Hi.get(e);if(t)return t;const r=e.split(".");for(let i=1;i<r.length;i++){const s=Wt.get(r.slice(i).join("."));if(s)return s}return Wt.get(e)??null}function Ke(n){return Yt(n)??Xt.get("text")}const Vo=2e5;function Ji(n,e){const r=(typeof e=="object"&&e?e:Ke(e)).rules;if(!r||!n||n.length>Vo)return n?[{type:null,text:n}]:[];const i=[];let s=0,o=0,a="";const l=d=>{d>s&&i.push({type:null,text:n.slice(s,d)})};for(;o<n.length;){const d=o===0||n[o-1]===`
`;let h=!1;for(const u of r){if(u.bol&&!d||u.after!==void 0&&a!==""&&!u.after.includes(a))continue;u.re.lastIndex=o;const m=u.re.exec(n);if(!m||m.index!==o||!m[0])continue;let f=u.type;u.words&&(f=u.words.get(u.ci?m[0].toLowerCase():m[0])??null),f&&(l(o),i.push({type:f,text:m[0]}),s=o+m[0].length),o+=m[0].length,/\s/.test(m[0][m[0].length-1])||(a=m[0][m[0].length-1]),h=!0;break}h||(/\s/.test(n[o])||(a=n[o]),o++)}return l(n.length),i}const Zi=n=>typeof n=="number"||/^\d+(\.\d+)?$/.test(String(n))?`${n}px`:String(n);class Qi extends B{static get observedAttributes(){return["name","label","helper-text","error-text","required","disabled","readonly","value","language","filename","language-select","languages","highlight","line-numbers","tab-size","wrap","height","placeholder","engine","no-check","no-json-check"]}currentValue="";baseline="";dirty=!1;engine=null;custom=!1;rendered=!1;escaped=!1;mountToken=0;cursor={line:1,column:1};codeLanguage(){const e=this.getProp("language");return e?Ke(e):Gi(this.getProp("filename"))??Ke("text")}choices(){const e=String(this.getProp("languages","")||"").split(/[\s,]+/).filter(Boolean).map(t=>Yt(t)).filter(t=>!!t);return e.length?e:Yi()}get value(){return this.engine?this.engine.getValue():this.currentValue}set value(e){const t=e==null?"":String(e);this.currentValue=t,this.engine&&this.engine.getValue()!==t&&this.engine.setValue(t),this.baseline=t,this.setDirty(!1),this.afterEdit(!1)}isDirty(){return this.dirty}markClean(){this.baseline=this.value,this.setDirty(!1)}revert(){this.value=this.baseline,this.emit("change",{value:this.value})}setDirty(e){e!==this.dirty&&(this.dirty=e,this.toggleAttribute("dirty",e),this.syncStatus(),this.emit("dirty-change",{dirty:e}))}onAttributeChange(e,t,r){e==="value"&&(this.value=r??""),e==="engine"&&this.rendered&&this.mountEngine()}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}options(){const e=!!this.getProp("wrap",!1);return{language:this.codeLanguage().id,value:this.currentValue,readOnly:!!this.getProp("readonly",!1)||!!this.getProp("disabled",!1),lineNumbers:this.getProp("line-numbers",!0)&&!e,tabSize:Math.max(1,Math.min(8,Number(this.getProp("tab-size",2))||2)),wrap:e,placeholder:this.getProp("placeholder"),labelledBy:void 0,describedBy:`${this.fieldId}-help ${this.fieldId}-hint`,onChange:t=>this.onEngineChange(t),onCursor:(t,r)=>{this.cursor={line:t,column:r},this.syncStatus(),this.emit("cursor",{line:t,column:r})},onFocus:()=>this.classList.add("focused"),onBlur:()=>{this.escaped=!1,this.classList.remove("focused")}}}colours(e=this.currentValue){return!!this.getProp("highlight",!0)&&!this.getProp("wrap",!1)&&!!this.codeLanguage().rules?.length&&e.length<=2e5}highlightNodes(e){const t=Ji(e,this.codeLanguage()).map(r=>{if(!r.type)return document.createTextNode(r.text);const i=document.createElement("span");return i.className=`t-${r.type}`,i.textContent=r.text,i});return t.push(document.createTextNode(`
`)),t}surface(e){const t=this.colours();return[e.lineNumbers?c("div",{class:"gutter","aria-hidden":"true"}):null,g("div",{class:["edit",{coloured:t}],style:{"--nx-tab":String(e.tabSize)},children:[c("pre",{class:"hl","aria-hidden":"true",children:c("code",{children:t?this.highlightNodes(this.currentValue):null})}),c("textarea",{id:this.fieldId,part:"input",class:"code",spellcheck:!1,autocapitalize:"off",autocomplete:"off",wrap:e.wrap?"soft":"off",name:this.getProp("name"),placeholder:e.placeholder,required:!!this.getProp("required",!1),disabled:!!this.getProp("disabled",!1),readonly:e.readOnly,"aria-describedby":e.describedBy,value:this.currentValue})]})].filter(r=>!!r)}render(){const e=this.options(),t=Zi(this.getProp("height","16rem")),r=this.codeLanguage(),i=!!this.getProp("language-select",!1);return this.renderField(g("div",{part:"editor",class:"editor",style:{height:t},children:[c("div",{class:"host",children:this.surface(e)}),g("div",{class:"status",part:"status",children:[c("span",{class:"pos"}),i?c("select",{class:"lang-select",part:"language","aria-label":this.t("code.language"),onChange:s=>this.chooseLanguage(s.target.value),children:this.choices().map(s=>c("option",{value:s.id,selected:s.id===r.id,children:s.label}))}):c("span",{class:"lang",children:r.label}),c("span",{class:"dirty",role:"status"}),c("span",{class:"hint",id:`${this.fieldId}-hint`,children:this.t("code.leaveHint")})]})]}))}chooseLanguage(e){this.setAttribute("language",e),this.emit("language-change",{language:e,label:Ke(e).label})}update(){if(this.rendered){this.syncChrome();return}super.update()}afterRender(){if(super.afterRender(),this.rendered)return;this.rendered=!0;const e=this.$(".host");this.engine=this.builtin(e),this.syncChrome(),this.syncStatus(),this.setupResize(e),this.getProp("engine","textarea")!=="textarea"&&this.mountEngine()}afterConnect(){this.rendered&&this.custom&&!this.engine&&this.mountEngine()}cleanup(){this.resizer?.disconnect(),this.resizer=null,this.custom&&this.engine&&(this.currentValue=this.engine.getValue(),this.engine.dispose(),this.engine=null)}resizer=null;setupResize(e){typeof ResizeObserver>"u"||(this.resizer?.disconnect(),this.resizer=new ResizeObserver(()=>this.engine?.resize?.()),this.resizer.observe(e))}syncChrome(){const e=this.options(),t=this.$(".nx-field-label");t&&t.firstChild&&(t.firstChild.textContent=this.getProp("label","")),this.$(".editor")?.style.setProperty("height",Zi(this.getProp("height","16rem")));const r=this.codeLanguage(),i=this.$(".lang");i&&(i.textContent=r.label);const s=this.$(".lang-select");s&&s.value!==r.id&&(s.value=r.id),this.engine?.setLanguage?.(e.language),this.paintColours(),this.engine?.setReadOnly(e.readOnly),this.engine?.setDisabled?.(!!this.getProp("disabled",!1)),this.engine?.setOptions?.({lineNumbers:e.lineNumbers,tabSize:e.tabSize,wrap:e.wrap,placeholder:e.placeholder}),this.classList.toggle("disabled",!!this.getProp("disabled",!1)),this.showError(this.touched?this.validationMessage():"")}syncStatus(){const e=this.$(".pos");e&&(e.textContent=this.t("code.position",{line:this.cursor.line,column:this.cursor.column}));const t=this.$(".dirty");t&&(t.textContent=this.dirty?this.t("code.unsaved"):"")}async mountEngine(){const e=this.getProp("engine","textarea"),t=++this.mountToken,r=this.$(".host");if(!r)return;if(!e||e==="textarea"){this.custom&&(this.currentValue=this.value,this.engine?.dispose(),this.custom=!1,r.replaceChildren(),this.engine=null,this.showBuiltin(r));return}const i=await mo(e);if(t!==this.mountToken||!this.isConnected)return;if(!i){this.emit("engine-error",{engine:e,message:`No code engine named "${e}" is registered, or it failed to load`});return}const s=!!this.shadowRoot?.activeElement,o=this.value;try{this.engine?.dispose(),this.engine=null,r.replaceChildren(),this.custom=!0;const a=await i(r,{...this.options(),value:o});if(t!==this.mountToken||!this.isConnected){a.dispose();return}this.engine=a,this.currentValue=o,this.setupResize(r),this.syncChrome(),s&&a.focus(),this.emit("ready",{engine:e})}catch(a){this.custom=!1,r.replaceChildren(),this.currentValue=o,this.showBuiltin(r),this.emit("engine-error",{engine:e,message:a?.message??String(a)})}}control(){return this.custom?this.engine?.control?.()??null:this.$("textarea.code")}focus(e){this.engine?this.engine.focus():super.focus(e)}undo(){this.engine?.undo?.()??this.native()?.focus(),this.engine?.undo||document.execCommand?.("undo")}redo(){this.engine?.redo?.()??this.native()?.focus(),this.engine?.redo||document.execCommand?.("redo")}find(){this.engine?.find?.()}format(){if(this.engine?.format&&this.custom)return this.engine.format(),this.afterEdit(!0),!0;if(!(this.codeLanguage().id==="json")||!this.value.trim()||this.codeLanguage().validate?.(this.value))return!1;const t=JSON.stringify(JSON.parse(this.value),null,this.options().tabSize);return this.engine?.setValue(t),this.currentValue=t,this.afterEdit(!0),!0}native(){return this.custom?null:this.$("textarea.code")}showBuiltin(e){e.replaceChildren(...this.surface(this.options())),this.engine=this.builtin(e)}paintColours(){const e=this.$(".edit"),t=this.$(".hl code");if(!e||!t||this.custom)return;const r=this.value,i=this.colours(r);e.classList.toggle("coloured",i),e.style.setProperty("--nx-tab",String(this.options().tabSize)),t.replaceChildren(...i?this.highlightNodes(r):[]);const s=this.$("textarea.code"),o=this.$(".hl");s&&o&&(o.scrollTop=s.scrollTop,o.scrollLeft=s.scrollLeft)}builtin(e){const t=e.querySelector("textarea.code"),r=()=>e.querySelector(".gutter");let i=this.options().tabSize,s=0;const o=()=>{const f=r();if(f){const w=t.value.split(`
`).length;f.childElementCount!==w&&(f.textContent=Array.from({length:w},(b,x)=>x+1).join(`
`)),f.scrollTop=t.scrollTop}const v=e.querySelector(".hl");v&&(v.scrollTop=t.scrollTop,v.scrollLeft=t.scrollLeft)},a=()=>{if(t.value.length<2e4){this.paintColours();return}s||(s=requestAnimationFrame(()=>{s=0,this.paintColours()}))},l=()=>{const f=t.value.slice(0,t.selectionStart),v=f.split(`
`).length,w=t.selectionStart-(f.lastIndexOf(`
`)+1)+1;(v!==this.cursor.line||w!==this.cursor.column)&&(this.cursor={line:v,column:w},this.syncStatus(),this.emit("cursor",{line:v,column:w}))},d=(f,v=t.selectionStart,w=t.selectionEnd,b="end")=>{t.setSelectionRange(v,w),typeof document.execCommand=="function"&&!!(()=>{try{return document.execCommand("insertText",!1,f)}catch{return!1}})()?b==="all"&&t.setSelectionRange(v,v+f.length):(t.setRangeText(f,v,w,b==="all"?"select":"end"),t.dispatchEvent(new Event("input",{bubbles:!0})))},h=f=>t.value.lastIndexOf(`
`,f-1)+1,u=()=>" ".repeat(i),m=f=>{const{selectionStart:v,selectionEnd:w,value:b}=t,x=h(v),A=w>v&&b[w-1]===`
`?w-1:w;let S=b.indexOf(`
`,A);S<0&&(S=b.length);const E=b.slice(x,S);if(f.line){const M=f.line,$=E.split(`
`),N=$.filter(I=>I.trim()),z=N.length>0&&N.every(I=>I.trimStart().startsWith(M)),R=Math.min(...N.map(I=>/^[ \t]*/.exec(I)[0].length)),ie=$.map(I=>I.trim()?z?I.replace(new RegExp(`^([ \\t]*)${M.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")} ?`),"$1"):`${I.slice(0,R)}${M} ${I.slice(R)}`:I).join(`
`);d(ie,x,S,"all")}else if(f.block){const[M,$]=f.block,N=E.trim().startsWith(M)&&E.trim().endsWith($),z=/^[ \t]*/.exec(E)[0];let R;if(N){const ie=E.indexOf(M);let I=E.slice(0,ie)+E.slice(ie+M.length).replace(/^ /,"");const De=I.lastIndexOf($);I=I.slice(0,De).replace(/ $/,"")+I.slice(De+$.length),R=I}else R=`${z}${M} ${E.slice(z.length)} ${$}`;d(R,x,S,"all")}};return t.addEventListener("input",()=>{o(),a(),this.onEngineChange(t.value)}),t.addEventListener("scroll",o),t.addEventListener("keyup",l),t.addEventListener("click",l),t.addEventListener("select",l),t.addEventListener("focus",()=>this.classList.add("focused")),t.addEventListener("blur",()=>{this.escaped=!1,this.classList.remove("focused")}),t.addEventListener("keydown",f=>{if(!t.readOnly){if(f.key==="Escape"){this.escaped=!0;return}if((f.ctrlKey||f.metaKey)&&!f.altKey&&!f.shiftKey&&(f.key==="/"||f.code==="Slash")){const v=this.codeLanguage().comment;if(!v?.line&&!v?.block)return;f.preventDefault(),m(v);return}if(f.key==="Tab"&&!f.ctrlKey&&!f.metaKey&&!f.altKey){if(this.escaped){this.escaped=!1;return}f.preventDefault();const{selectionStart:v,selectionEnd:w,value:b}=t;if(!b.slice(v,w).includes(`
`)&&!f.shiftKey){d(u());return}const A=h(v),M=b.slice(A,w).split(`
`).map($=>f.shiftKey?$.replace(new RegExp(`^( {1,${i}}|\\t)`),""):u()+$).join(`
`);d(M,A,w,"all");return}if(f.key==="Enter"&&!f.shiftKey&&!f.ctrlKey&&!f.metaKey&&t.selectionStart===t.selectionEnd){const v=t.selectionStart,w=t.value.slice(h(v),v),b=/^[ \t]*/.exec(w)[0],x=(this.codeLanguage().indentAfter??/[{[(]\s*$/).test(w),A=/^\s*[}\])]/.test(t.value.slice(v));if(f.preventDefault(),x&&A){d(`
${b}${u()}
${b}`);const S=v+1+b.length+i;t.setSelectionRange(S,S)}else d(`
${b}${x?u():""}`)}}}),o(),{getValue:()=>t.value,setValue:f=>{t.value=f,o(),this.currentValue=f,this.paintColours()},setReadOnly:f=>{t.readOnly=f},setDisabled:f=>{t.disabled=f},setOptions:f=>{f.tabSize&&(i=f.tabSize),f.wrap!==void 0&&t.setAttribute("wrap",f.wrap?"soft":"off"),f.placeholder!==void 0&&(t.placeholder=f.placeholder??""),f.lineNumbers!==void 0&&!!r()!==f.lineNumbers&&this.showBuiltin(e)},focus:()=>t.focus(),control:()=>t,dispose:()=>{}}}onEngineChange(e){this.currentValue=e,this.afterEdit(!0)}afterEdit(e){this.syncFormValue(),e&&(this.setDirty(this.value!==this.baseline),this.changed())}validationMessage(){const e=this.codeLanguage();if(e.validate&&!this.getProp("no-check",!1)&&!this.getProp("no-json-check",!1)){const t=e.validate(this.value);if(t){const r=this.t("code.invalid",{language:e.label,message:t.message,line:t.line,column:t.column}),i=this.control();return i?.setCustomValidity(r),this.internals?.setValidity({customError:!0},r,i??void 0),r}}return super.validationMessage()}defaultValue(){return""}styles(){return`${this.fieldStyles()}
      :host { display: block; }
      .editor { display: flex; flex-direction: column; min-height: 6rem; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-background); overflow: hidden; resize: vertical; }
      :host(.focused) .editor { outline: 2px solid var(--color-ring); outline-offset: -1px; }
      .nx-field.invalid .editor { border-color: var(--color-error); }
      :host(.disabled) .editor { opacity: 0.6; }
      .host { flex: 1; min-height: 0; display: flex; }
      .gutter { flex: none; padding: 0.5rem 0.5rem 0.5rem 0.75rem; text-align: end; white-space: pre; overflow: hidden; user-select: none; color: var(--color-text-secondary); background: var(--color-muted); border-inline-end: 1px solid var(--color-border); font: 0.8125rem/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-variant-numeric: tabular-nums; }
      .edit { position: relative; flex: 1; min-width: 0; display: flex; }
      /* The colour layer sits under the text area, which keeps the caret, the selection and the typing. Same font, padding and tab size, so they line up */
      .hl { position: absolute; inset: 0; margin: 0; padding: 0.5rem 0.75rem; overflow: hidden; pointer-events: none; color: var(--color-text); white-space: pre; tab-size: var(--nx-tab, 2); font: 0.8125rem/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
      .hl code { font: inherit; }
      .hl:empty, .edit:not(.coloured) .hl { display: none; }
      textarea.code { position: relative; flex: 1; min-width: 0; margin: 0; padding: 0.5rem 0.75rem; border: 0; outline: 0; resize: none; background: transparent; color: var(--color-text); caret-color: var(--color-text); font: 0.8125rem/1.5 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; tab-size: var(--nx-tab, 2); white-space: pre; overflow: auto; }
      /* With colours on, the text area's own glyphs are not painted (its colour stays, so contrast checks and assistive technology see real text) */
      .edit.coloured textarea.code { -webkit-text-fill-color: transparent; }
      .edit.coloured textarea.code::placeholder { -webkit-text-fill-color: var(--color-text-secondary); }
      textarea.code::selection { background: color-mix(in srgb, var(--color-primary) 32%, transparent); }
      textarea.code[wrap="soft"] { white-space: pre-wrap; overflow-wrap: anywhere; }
      textarea.code::placeholder { color: var(--color-text-secondary); }
      @media (forced-colors: active) { .hl { display: none; } .edit.coloured textarea.code { -webkit-text-fill-color: currentcolor; } }
      /* Colours for light and dark (each at least 5.6:1 on the theme backgrounds). Override any of them from outside: nx-code-editor { --nx-code-keyword: #c0392b; } */
      :host {
        --nx-code-keyword: light-dark(#0550ae, #79c0ff);
        --nx-code-type: light-dark(#6639ba, #d2a8ff);
        --nx-code-literal: light-dark(#953800, #ffa657);
        --nx-code-string: light-dark(#116329, #7ee787);
        --nx-code-comment: light-dark(#59636e, #9198a1);
        --nx-code-removed: light-dark(#a40e26, #ff7b72);
      }
      .t-keyword { color: var(--nx-code-keyword); font-weight: 600; }
      .t-type { color: var(--nx-code-type); }
      .t-literal, .t-number, .t-variable { color: var(--nx-code-literal); }
      .t-string, .t-added { color: var(--nx-code-string); }
      .t-comment, .t-meta, .t-operator { color: var(--nx-code-comment); }
      .t-comment { font-style: italic; }
      .t-tag, .t-key, .t-attr { color: var(--nx-code-keyword); }
      .t-attr { font-style: italic; }
      .t-heading { font-weight: 700; }
      .t-emphasis { font-style: italic; }
      .t-removed { color: var(--nx-code-removed); }
      .lang-select { height: 1.375rem; max-width: 12rem; padding: 0 0.25rem; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-surface); color: var(--color-text); font: inherit; font-size: 0.75rem; }
      .lang-select:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 1px; }
      .status { flex: none; display: flex; flex-wrap: wrap; align-items: center; gap: 0.125rem 0.75rem; padding: 0.25rem 0.75rem; border-top: 1px solid var(--color-border); background: var(--color-muted); color: var(--color-text-secondary); font-size: 0.75rem; }
      .pos, .dirty, .lang { white-space: nowrap; }
      .lang { letter-spacing: 0.02em; }
      .dirty { color: var(--color-warning-text); font-weight: 600; }
      .dirty:empty { display: none; }
      .hint { margin-inline-start: auto; position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
      :host(.focused) .hint { position: static; width: auto; height: auto; overflow: visible; clip-path: none; }
    `}}C("nx-code-editor",Qi);class es extends P{static get observedAttributes(){return["data","value","collapsed","collapsible","base","label"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){this[T].set("open",new Set),this[T].set("seeded",!1),this[T].set("here","")}onLocation=()=>this.setState("here",this.locationKey());afterConnect(){window.addEventListener("hashchange",this.onLocation),window.addEventListener("popstate",this.onLocation),this.onLocation()}cleanup(){window.removeEventListener("hashchange",this.onLocation),window.removeEventListener("popstate",this.onLocation)}setData(e){this.setProp("data",e),this.scheduleUpdate()}locationKey(){return typeof location>"u"?"":location.hash.startsWith("#/")?location.hash.slice(1).split("?")[0]:location.pathname}get items(){return this.getProp("data",[])??[]}idOf(e,t){return e.id??t}target(e){if(e.href)return e.href;if(e.route)return`${this.getProp("base","#")}${e.route}`}isCurrent(e,t){const r=this.getProp("value");if(r)return r===t;const i=this.getState("here",""),s=e.route??(e.href&&e.href.startsWith("#")?e.href.slice(1):e.href);return!!s&&!!i&&(s===i||s!=="/"&&i.startsWith(s+"/"))}hasCurrent(e,t){return(e.children??[]).some((r,i)=>this.isCurrent(r,this.idOf(r,`${t}/${i}`))||this.hasCurrent(r,this.idOf(r,`${t}/${i}`)))}render(){const e=this.getProp("collapsed",!1),t=this.getState("open",new Set);if(!this.getState("seeded",!1)){const r=(i,s)=>i.forEach((o,a)=>{const l=this.idOf(o,`${s}${a}`);o.expanded&&t.add(l),o.children&&r(o.children,`${l}/`)});r(this.items,""),this[T].set("seeded",!0)}return g("nav",{class:["nav",{collapsed:e}],part:"nav","aria-label":this.getProp("label")||void 0,onKeyDown:r=>this.onKeyDown(r),children:[c("ul",{class:"list",part:"list",children:this.renderItems(this.items,"",0)}),this.getProp("collapsible",!1)&&g("button",{class:"collapse",part:"collapse",type:"button","aria-expanded":String(!e),"aria-label":this.t(e?"nav.expand":"nav.collapse"),title:e?this.t("nav.expand"):this.t("nav.collapse"),onClick:()=>this.toggleCollapsed(),children:[c("span",{class:"ico","aria-hidden":"true",html:k.get("menu")}),c("span",{class:"text",children:this.t("nav.collapse")})]})]})}renderItems(e,t,r){const i=this.getState("open",new Set),s=this.getProp("collapsed",!1);return e.map((o,a)=>{const l=this.idOf(o,`${t}${a}`);if(o.heading)return c("li",{class:"heading",part:"heading",children:c("span",{children:o.text})});const d=!!o.children?.length,h=d&&(i.has(l)||this.hasCurrent(o,l))&&!s,u=this.isCurrent(o,l),m=o.icon?k.get(o.icon):"",f=[m?c("span",{class:"ico","aria-hidden":"true",html:m}):c("span",{class:"ico","aria-hidden":"true"}),c("span",{class:"text",children:o.text}),o.badge!==void 0&&o.badge!==""?c("span",{class:"badge",part:"badge",children:String(o.badge)}):null,d?c("span",{class:["chev",{open:h}],"aria-hidden":"true",html:k.get("chevron-right")}):null],v=["item",{current:u,disabled:!!o.disabled}],w=r?{paddingInlineStart:`${.75+r*.875}rem`}:void 0;return g("li",{class:"entry","data-id":l,children:[d?c("button",{class:v,part:"item",type:"button","aria-expanded":String(h),disabled:!!o.disabled,"data-nav":!0,style:w,title:s?o.text:void 0,onClick:()=>this.toggle(l,o),children:f}):c("a",{class:v,part:"item",href:this.target(o)??"#","aria-current":u?"page":void 0,"aria-disabled":o.disabled?"true":void 0,tabindex:o.disabled?-1:void 0,"data-nav":!0,style:w,title:s?o.text:void 0,onClick:b=>this.choose(b,o,l),children:f}),h&&c("ul",{class:"list sub",role:"list",children:this.renderItems(o.children,`${l}/`,r+1)})]})})}choose(e,t,r){if(t.disabled){e.preventDefault();return}(!t.href||e.defaultPrevented)&&t.route&&e.preventDefault(),this.emit("select",{id:r,node:t}),t.route&&this.getProp("base","#")==="#"&&this.setState("here",t.route)}toggle(e,t){const r=new Set(this.getState("open",new Set)),i=!r.has(e);i?r.add(e):r.delete(e),this.setState("open",r),this.emit("toggle",{id:e,node:t,expanded:i})}toggleCollapsed(e){const t=e??!this.getProp("collapsed",!1);t?this.setAttribute("collapsed",""):this.removeAttribute("collapsed"),this.emit("collapse-change",{collapsed:t})}onKeyDown(e){if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;const t=Array.from(this.$$("[data-nav]")).filter(s=>!s.hasAttribute("disabled")&&s.getAttribute("aria-disabled")!=="true"),r=t.indexOf(e.composedPath()[0]);if(r<0)return;e.preventDefault();const i=e.key==="Home"?0:e.key==="End"?t.length-1:r+(e.key==="ArrowDown"?1:-1);t[Math.max(0,Math.min(t.length-1,i))]?.focus()}focusId=null;update(){const e=this.shadowRoot?.activeElement;this.focusId=e?.closest(".entry")?e.closest(".entry").dataset.id??null:e?.classList.contains("collapse")?"__collapse":null,super.update()}afterRender(){if(this.focusId===null)return;(this.focusId==="__collapse"?this.$(".collapse"):Array.from(this.$$(".entry")).find(t=>t.dataset.id===this.focusId)?.querySelector("[data-nav]"))?.focus(),this.focusId=null}styles(){return`
      :host { display: block; font-size: 0.875rem; }
      .nav { display: flex; flex-direction: column; gap: 0.5rem; height: 100%; }
      .list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; flex: 1; min-height: 0; overflow-y: auto; }
      .list.sub { flex: none; overflow: visible; margin-top: 2px; }
      .heading { padding: 0.75rem 0.75rem 0.25rem; font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--color-text-secondary); }
      .item, .collapse {
        display: flex; align-items: center; gap: 0.625rem; width: 100%; box-sizing: border-box; min-height: 2.25rem; padding: 0.375rem 0.75rem;
        border: 0; border-radius: var(--radius-md); background: transparent; color: var(--color-text-secondary); font: inherit; text-align: start; text-decoration: none; cursor: pointer;
        transition: background-color var(--transition-duration), color var(--transition-duration);
      }
      .item:hover, .collapse:hover { background: var(--color-accent); color: var(--color-text); }
      .item.current { background: var(--color-accent); color: var(--color-text); font-weight: 600; box-shadow: inset 3px 0 0 var(--color-primary); }
      :host(:dir(rtl)) .item.current { box-shadow: inset -3px 0 0 var(--color-primary); }
      .item.disabled, .item:disabled { opacity: 0.5; pointer-events: none; }
      .item:focus-visible, .collapse:focus-visible { outline: 2px solid var(--color-ring); outline-offset: -2px; }
      .ico { display: inline-flex; width: 1.25rem; justify-content: center; flex-shrink: 0; font-size: 1.125rem; }
      .text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .badge { padding: 0 0.4rem; min-width: 1.25rem; height: 1.25rem; display: inline-flex; align-items: center; justify-content: center; border-radius: 9999px; font-size: 0.6875rem; font-weight: 600; background: var(--color-primary); color: var(--color-primary-foreground); }
      .chev { display: inline-flex; transition: transform var(--transition-duration); }
      .chev.open { transform: rotate(90deg); }
      :host(:dir(rtl)) .chev:not(.open) { transform: scaleX(-1); }
      .collapse { margin-top: auto; }
      /* The rail: icons only. The text stays for assistive technology */
      .collapsed .item, .collapsed .collapse { justify-content: center; padding-inline: 0; }
      .collapsed .text, .collapsed .chev, .collapsed .heading span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
      .collapsed .heading { padding: 0; height: 1px; margin: 0.5rem 0.5rem; background: var(--color-border); }
      .collapsed .badge { position: absolute; transform: translate(0.9rem, -0.8rem); min-width: 1rem; height: 1rem; font-size: 0.625rem; }
      .collapsed .item { position: relative; }
      @media (prefers-reduced-motion: reduce) { .item, .collapse, .chev { transition: none; } }
    `}}C("nx-nav",es);function ts(n,e){let t=null,r=null;const i=()=>{t=null;const o=r;r=null,n(...o)},s=(...o)=>{r=o,t&&clearTimeout(t),t=setTimeout(i,e)};return s.cancel=()=>{t&&clearTimeout(t),t=null,r=null},s.flush=()=>{t&&(clearTimeout(t),i())},s.pending=()=>t!==null,s}function rs(n,e){let t=null,r=null,i=-1/0;const s=a=>{i=Date.now(),n(...a)},o=(...a)=>{const l=e-(Date.now()-i);if(l<=0&&!t){s(a);return}r=a,t||(t=setTimeout(()=>{t=null;const d=r;r=null,s(d)},Math.max(0,l)))};return o.cancel=()=>{t&&clearTimeout(t),t=null,r=null},o.flush=()=>{if(t){clearTimeout(t),t=null;const a=r;r=null,s(a)}},o.pending=()=>t!==null,o}const Gt=new Set;function is(n){let e=null,t=0,r=!1,i=!1;const s={get count(){return t},get running(){return i},stop(){i=!1,e&&clearTimeout(e),e=null,Gt.delete(s)},start(){i||(i=!0,Gt.add(s),o())}},o=()=>{e=setTimeout(a,n.interval)},a=async()=>{if(e=null,!i)return;if(r){o();return}r=!0,t++;let l=!0;try{l=await n.run(t)}catch(d){n.onError?n.onError(d):console.error(d)}r=!1,l===!1||n.repeat!==void 0&&t>=n.repeat?s.stop():i&&o()};return s.start(),s}function ss(){[...Gt].forEach(n=>n.stop())}const Pe=n=>n||(typeof document<"u"?se.localeOf(document.documentElement):"en");function $e(n,e){try{return n()}catch{return e()}}const pt={number(n,e={}){const t=Number(n);if(n==null||n===""||!Number.isFinite(t))return"";const r=Pe(e.locale),i=e.decimals;return $e(()=>new Intl.NumberFormat(r,i===void 0?{maximumFractionDigits:20}:{minimumFractionDigits:i,maximumFractionDigits:i}).format(t),()=>String(t))},currency(n,e="USD",t){const r=Number(n);return n==null||n===""||!Number.isFinite(r)?"":$e(()=>new Intl.NumberFormat(Pe(t),{style:"currency",currency:e}).format(r),()=>`${e} ${r.toFixed(2)}`)},percent(n,e=0,t){const r=Number(n);return n==null||n===""||!Number.isFinite(r)?"":$e(()=>new Intl.NumberFormat(Pe(t),{style:"percent",minimumFractionDigits:e,maximumFractionDigits:e}).format(r),()=>`${(r*100).toFixed(e)}%`)},fileSize(n,e){let t=Number(n);if(n==null||n===""||!Number.isFinite(t)||t<0)return"";const r=["B","KB","MB","GB","TB","PB"];let i=0;for(;t>=1024&&i<r.length-1;)t/=1024,i++;return`${pt.number(i===0?t:Math.round(t*10)/10,{locale:e})} ${r[i]}`},date(n,e="medium",t={}){if(n==null||n==="")return"";const r=n instanceof Date?n:new Date(n);return Number.isNaN(r.getTime())?"":$e(()=>new Intl.DateTimeFormat(Pe(t.locale),t.time?{dateStyle:e,timeStyle:"short"}:{dateStyle:e}).format(r),()=>r.toISOString())},relativeTime(n,e=Date.now(),t){if(n==null||n==="")return"";const r=n instanceof Date?n.getTime():new Date(n).getTime();if(Number.isNaN(r))return"";const i=Math.round((r-(e instanceof Date?e.getTime():e))/1e3),s=[["year",31536e3],["month",2592e3],["week",604800],["day",86400],["hour",3600],["minute",60],["second",1]],[o,a]=s.find(([,l])=>Math.abs(i)>=l)??["second",1];return $e(()=>new Intl.RelativeTimeFormat(Pe(t),{numeric:"auto"}).format(Math.round(i/a),o),()=>`${Math.round(i/a)} ${o}`)},duration(n){const e=Math.round(Number(n));if(n==null||n===""||!Number.isFinite(e)||e<0)return"";if(e<1e3)return`${e}ms`;const t=[];let r=Math.floor(e/1e3);for(const[i,s]of[["d",86400],["h",3600],["m",60]])r>=s&&(t.push(`${Math.floor(r/s)}${i}`),r%=s);return(r||!t.length)&&t.push(`${r}s`),t.join(" ")},ellipsis(n,e){const t=Array.from(String(n??""));return t.length<=e?t.join(""):t.slice(0,Math.max(0,e-1)).join("").trimEnd()+"…"},capitalize(n){const e=String(n??"");return e.charAt(0).toUpperCase()+e.slice(1)},plural(n,e,t){const r=$e(()=>new Intl.PluralRules(Pe(t)).select(n),()=>"other");return e[r]??e.other},htmlEncode(n){return String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])},htmlDecode(n){return String(n??"").replace(/&(amp|lt|gt|quot|#39);/g,(e,t)=>({amp:"&",lt:"<",gt:">",quot:'"',"#39":"'"})[t])}};class ns extends P{static get observedAttributes(){return["data","label","empty-text"]}closedAt=0;constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){this[T].set("items",null),this[T].set("status","")}get items(){return this.getState("items",null)??this.getProp("data",[])??[]}setData(e){this.updateState({items:e.map(t=>({...t}))})}add(e){this.updateState({items:[{...e,read:e.read??!1},...this.items.filter(t=>t.id!==e.id)],status:this.t("notifications.new",{title:e.title})})}getUnread(){return this.items.filter(e=>!e.read)}markRead(e){const t=new Set((Array.isArray(e)?e:[e]).map(String)),r=this.items.filter(i=>t.has(String(i.id))&&!i.read).map(i=>i.id);r.length&&(this.setState("items",this.items.map(i=>t.has(String(i.id))?{...i,read:!0}:i)),this.emit("read",{ids:r}))}markAllRead(){this.markRead(this.getUnread().map(e=>e.id))}clear(){this.setState("items",[]),this.emit("clear")}render(){const e=this.getProp("label")||this.t("notifications.label"),t=this.items,r=t.filter(s=>!s.read).length,i=r>99?"99+":String(r);return g("div",{class:"wrap",children:[g("button",{type:"button",class:"bell",part:"button","aria-haspopup":"true","aria-expanded":"false","aria-label":r?this.t("notifications.unread",{label:e,count:r}):e,onClick:s=>this.toggle(s.currentTarget),children:[c("span",{class:"ico","aria-hidden":"true",html:k.get("bell")}),r>0&&c("span",{class:"count",part:"count","aria-hidden":"true",children:i})]}),g("div",{class:"panel",part:"panel",popover:"auto",role:"group","aria-label":e,onToggle:s=>{const o=s.newState==="open";this.$(".bell")?.setAttribute("aria-expanded",String(o)),o||(this.closedAt=Date.now())},children:[g("div",{class:"head",children:[c("strong",{children:e}),c("button",{type:"button",class:"link",disabled:r===0,onClick:()=>this.markAllRead(),children:this.t("notifications.markAll")})]}),t.length===0?c("div",{class:"empty",children:this.getProp("empty-text")||this.t("notifications.empty")}):c("ul",{class:"list",children:t.map(s=>this.renderItem(s))})]}),c("div",{class:"sr-only",role:"status","aria-live":"polite",children:this.getState("status","")})]})}renderItem(e){const t=e.icon?k.get(e.icon):"",r=e.time!==void 0?new Date(e.time):null,i=[c("span",{class:["dot",{on:!e.read}],"aria-hidden":"true"}),t?c("span",{class:["kind",e.tone],"aria-hidden":"true",html:t}):null,g("span",{class:"body",children:[g("span",{class:"title",children:[!e.read&&g("span",{class:"sr-only",children:[this.t("notifications.unreadItem")," "]}),e.title]}),e.description?c("span",{class:"desc",children:e.description}):null,r&&!Number.isNaN(r.getTime())?c("time",{class:"when",datetime:r.toISOString(),children:pt.relativeTime(r,Date.now(),this.locale())}):null]})],s=()=>{this.markRead(e.id),this.emit("select",{item:e})};return c("li",{class:["item",{unread:!e.read}],"data-id":String(e.id),children:e.href?c("a",{class:"row",href:e.href,onClick:s,children:i}):c("button",{type:"button",class:"row",onClick:s,children:i})})}toggle(e){const t=this.$(".panel");Date.now()-this.closedAt<200||(we(t,"auto"),oe(t,e,"bottom-end"))}styles(){return`
      :host { display: inline-block; }
      .wrap { position: relative; display: inline-flex; }
      .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
      .bell { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 2.25rem; height: 2.25rem; border: 0; border-radius: var(--radius-md); background: transparent; color: var(--color-text); cursor: pointer; font-size: 1.125rem; }
      .bell:hover { background: var(--color-accent); }
      .bell:focus-visible, .row:focus-visible, .link:focus-visible { outline: 2px solid var(--color-ring); outline-offset: -2px; }
      .count { position: absolute; top: 0.125rem; inset-inline-end: 0.0625rem; min-width: 1.0625rem; height: 1.0625rem; padding: 0 0.25rem; box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; border-radius: 9999px; background: var(--color-error-text); color: var(--color-background, #fff); font-size: 0.6875rem; font-weight: 700; line-height: 1; }
      .panel { position: fixed; inset: auto; margin: 0; padding: 0; width: min(24rem, calc(100vw - 1.5rem)); border: 1px solid var(--color-border); border-radius: var(--radius-lg, var(--radius-md)); background: var(--color-surface); color: var(--color-text); box-shadow: var(--shadow-lg); overflow: hidden; }
      .panel:popover-open { display: flex; flex-direction: column; max-height: min(28rem, 80vh); }
      .head { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.75rem 1rem; border-bottom: 1px solid var(--color-border); font-size: 0.9375rem; }
      .link { border: 0; background: transparent; color: var(--color-primary); font: inherit; font-size: 0.8125rem; cursor: pointer; padding: 0.25rem 0.375rem; border-radius: var(--radius-sm); }
      .link:disabled { color: var(--color-text-secondary); cursor: default; }
      .list { list-style: none; margin: 0; padding: 0.25rem; overflow-y: auto; }
      .row { display: flex; align-items: flex-start; gap: 0.625rem; width: 100%; box-sizing: border-box; padding: 0.625rem 0.75rem; border: 0; border-radius: var(--radius-md); background: transparent; color: inherit; font: inherit; text-align: start; text-decoration: none; cursor: pointer; }
      .row:hover { background: var(--color-accent); }
      .dot { flex: none; width: 0.5rem; height: 0.5rem; margin-top: 0.4rem; border-radius: 9999px; }
      .dot.on { background: var(--color-primary); }
      .kind { flex: none; display: inline-flex; font-size: 1.125rem; margin-top: 0.0625rem; color: var(--color-text-secondary); }
      .kind.success { color: var(--color-success-text); } .kind.warning { color: var(--color-warning-text); } .kind.error { color: var(--color-error-text); } .kind.info { color: var(--color-info-text); }
      .body { display: flex; flex-direction: column; gap: 0.125rem; min-width: 0; }
      .title { font-size: 0.875rem; font-weight: 400; }
      .unread .title { font-weight: 600; }
      .desc { font-size: 0.8125rem; color: var(--color-text-secondary); }
      .when { font-size: 0.75rem; color: var(--color-text-secondary); }
      .empty { padding: 2rem 1rem; text-align: center; color: var(--color-text-secondary); font-size: 0.875rem; }
    `}}C("nx-notifications",ns);class os extends P{static get observedAttributes(){return["label","value","delta","delta-label","invert","icon","trend","loading"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}sparkline(e){const t=e.filter(o=>Number.isFinite(o));if(t.length<2)return null;const r=Math.min(...t),i=Math.max(...t)-r||1,s=t.map((o,a)=>`${(a/(t.length-1)*100).toFixed(1)},${(22-(o-r)/i*20).toFixed(1)}`).join(" ");return c("svg",{class:"trend",part:"trend",viewBox:"0 0 100 24",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:c("polyline",{points:s,fill:"none",stroke:"currentColor","stroke-width":"1.5","vector-effect":"non-scaling-stroke","stroke-linejoin":"round","stroke-linecap":"round"})})}render(){const e=this.getProp("delta"),t=e!=null&&!Number.isNaN(Number(e)),r=Number(e),i=!t||r===0?"flat":r>0?"up":"down",s=i==="flat"?"neutral":i==="up"!==this.getProp("invert",!1)?"good":"bad",o=this.getProp("icon"),a=this.getProp("trend"),l=this.getProp("label",""),d=this.getProp("delta-label",""),h=r>0?"+":r<0?"−":"";let u="";if(t)try{u=new Intl.NumberFormat(this.locale(),{maximumFractionDigits:1}).format(Math.abs(r))}catch{u=String(Math.abs(r))}const m=this.getProp("loading",!1);return g("div",{class:"stat",part:"stat","aria-busy":m?"true":void 0,children:[g("div",{class:"head",children:[c("span",{class:"label",part:"label",children:l}),o&&c("span",{class:"icon",part:"icon","aria-hidden":"true",html:k.get(o)||void 0,children:k.get(o)?void 0:o})]}),m?c("div",{class:"skeleton","aria-hidden":"true"}):c("div",{class:"value",part:"value",children:String(this.getProp("value",""))}),t&&!m&&g("div",{class:["delta",s],part:"delta",children:[c("span",{class:"arrow","aria-hidden":"true",html:i==="flat"?"":k.get(i==="up"?"arrow-up":"arrow-down")}),g("span",{children:[h,u,"%"]}),c("span",{class:"sr-only",children:this.t(`stat.${i}`)}),d&&c("span",{class:"vs",children:d})]}),!m&&Array.isArray(a)&&this.sparkline(a)]})}styles(){return`
      :host { display: block; }
      .stat { display: flex; flex-direction: column; gap: 0.375rem; min-width: 0; }
      .head { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
      .label { font-size: 0.8125rem; color: var(--color-text-secondary); }
      .icon { display: inline-flex; font-size: 1.125rem; color: var(--color-text-secondary); }
      .value { font-size: 1.75rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
      .skeleton { height: 1.75rem; width: 60%; border-radius: var(--radius-sm); background: var(--color-accent); animation: pulse 1.4s ease-in-out infinite; }
      .delta { display: flex; align-items: center; flex-wrap: wrap; gap: 0.25rem; font-size: 0.8125rem; font-weight: 500; }
      .delta.good { color: var(--color-success-text); }
      .delta.bad { color: var(--color-error-text); }
      .delta.neutral { color: var(--color-text-secondary); }
      .arrow { display: inline-flex; font-size: 0.875rem; }
      .vs { font-weight: 400; color: var(--color-text-secondary); }
      .trend { width: 100%; height: 1.5rem; color: var(--color-primary); margin-top: 0.25rem; }
      .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
      @keyframes pulse { 50% { opacity: 0.5; } }
      @media (prefers-reduced-motion: reduce) { .skeleton { animation: none; } }
    `}}C("nx-stat",os);class as extends P{static get observedAttributes(){return["title","description","level"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}render(){const e=Math.min(4,Math.max(1,Number(this.getProp("level",1))||1)),t=this.getProp("title",""),r=this.getProp("description","");return g("header",{class:"header",part:"header",children:[c("div",{class:"crumbs",children:c("slot",{name:"breadcrumb"})}),g("div",{class:"row",children:[g("div",{class:"main",children:[g("div",{class:"titleline",children:[t?e===1?c("h1",{class:"title",part:"title",children:t}):e===2?c("h2",{class:"title",part:"title",children:t}):e===3?c("h3",{class:"title",part:"title",children:t}):c("h4",{class:"title",part:"title",children:t}):null,c("slot",{name:"meta"})]}),r&&c("p",{class:"description",part:"description",children:r}),c("slot",{name:"description"})]}),c("div",{class:"actions",part:"actions",children:c("slot",{name:"actions"})})]}),c("div",{class:"footer",children:c("slot",{name:"footer"})})]})}styles(){return`
      :host { display: block; }
      .header { display: flex; flex-direction: column; gap: 0.75rem; }
      .crumbs:not(:has(::slotted(*))) { display: none; }
      .row { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 0.75rem 1.5rem; }
      .main { display: flex; flex-direction: column; gap: 0.25rem; min-width: 0; flex: 1 1 16rem; }
      .titleline { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 0.75rem; }
      .title { margin: 0; font-size: 1.5rem; font-weight: 600; line-height: 1.2; letter-spacing: -0.01em; overflow-wrap: anywhere; }
      .description { margin: 0; color: var(--color-text-secondary); font-size: 0.875rem; max-width: 65ch; }
      .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; }
    `}}C("nx-page-header",as);class ls extends P{static get observedAttributes(){return["icon","title","description"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}render(){const e=this.getProp("icon"),t=this.getProp("title"),r=this.getProp("description");return g("div",{class:"empty",part:"empty",children:[e&&c("div",{class:"icon",part:"icon","aria-hidden":"true",html:k.get(e)||void 0,children:k.get(e)?void 0:e}),t&&c("div",{class:"title",part:"title",children:t}),r&&c("p",{class:"description",part:"description",children:r}),c("div",{class:"actions",children:c("slot",{})})]})}styles(){return`
      :host { display: block; }
      .empty { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 2.5rem 1rem; text-align: center; }
      .icon { display: inline-flex; align-items: center; justify-content: center; width: 3rem; height: 3rem; font-size: 1.5rem; border-radius: 9999px; background: var(--color-accent); color: var(--color-text-secondary); }
      .title { font-weight: 600; font-size: 1rem; }
      .description { margin: 0; max-width: 40ch; color: var(--color-text-secondary); font-size: 0.875rem; }
      .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; margin-top: 0.5rem; }
      .actions:not(:has(::slotted(*))) { display: none; }
    `}}C("nx-empty",ls);class cs extends P{static get observedAttributes(){return["data","columns","layout","empty-text"]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){}render(){const e=this.getProp("data",[])??[],t=this.getProp("empty-text","—");return c("dl",{class:["list",this.getProp("layout","vertical")],part:"list",children:e.map(r=>g("div",{class:"item",part:"item",style:r.span&&r.span>1?{gridColumn:`span ${r.span}`}:void 0,children:[c("dt",{part:"label",children:r.label}),c("dd",{part:"value",children:r.value===void 0||r.value===null||r.value===""?t:String(r.value)})]}))})}styles(){const e=Number(this.getProp("columns",0));return`
      :host { display: block; }
      .list { display: grid; gap: 1rem 1.5rem; margin: 0;
        grid-template-columns: ${e>0?`repeat(${e}, minmax(0, 1fr))`:"repeat(auto-fill, minmax(min(14rem, 100%), 1fr))"}; }
      .item { min-width: 0; }
      dt { font-size: 0.75rem; color: var(--color-text-secondary); margin-bottom: 0.125rem; }
      dd { margin: 0; font-size: 0.875rem; overflow-wrap: anywhere; }
      .horizontal .item { display: flex; gap: 0.75rem; align-items: baseline; }
      .horizontal dt { margin: 0; flex: 0 0 9rem; }
    `}}C("nx-descriptions",cs);class ft extends B{static get observedAttributes(){return["name","label","description","disabled","required","indeterminate","switch","checked","helper-text","error-text"]}isChecked=!1;get checked(){return this.isChecked}set checked(e){this.isChecked=!!e;const t=this.control();t&&(t.checked=this.isChecked,t.indeterminate=!1),this.syncFormValue()}get value(){const e=this.getAttribute("value");return e===null?this.isChecked:this.isChecked?e:""}set value(e){typeof e=="boolean"?this.checked=e:e!=null&&this.setAttribute("value",String(e))}toggle(e){this.checked=e??!this.isChecked,this.changed()}setChecked(e){this.checked=e}defaultValue(){return!1}initialize(){this.serverState?.checked!==void 0&&(this.isChecked=this.serverState.checked,this.serverState=null),super.initialize()}reset(){super.reset(),this.checked=!1}nativeStandIns(){return super.nativeStandIns().map(e=>({...e,attrs:{...e.attrs,value:this.getAttribute("value")}}))}formValue(){return this.isChecked?this.getAttribute("value")??"on":null}formStateRestoreCallback(e){this.checked=typeof e=="string"}changed(){this.syncFormValue(),this.touched&&this.showError(this.validationMessage()),this.emit("change",{value:this.value,checked:this.isChecked})}onAttributeChange(e,t,r){e==="checked"&&(this.checked=r!==null&&r!=="false")}render(){const e=this.getProp("label",""),t=this.getProp("description",""),r=this.getProp("switch",!1);return this.renderField(g("label",{part:"control",class:["nx-check",r?"switch":"box"],children:[c("input",{type:"checkbox",id:this.fieldId,part:"input",role:r?"switch":void 0,checked:this.isChecked,disabled:!!this.getProp("disabled",!1),required:!!this.getProp("required",!1),"aria-describedby":`${this.fieldId}-help`,onChange:i=>{this.isChecked=i.target.checked,this.changed()}}),c("span",{class:"indicator","aria-hidden":"true",children:r?c("span",{class:"thumb"}):[c("svg",{class:"tick",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"3.5","stroke-linecap":"round","stroke-linejoin":"round",children:c("path",{d:"M20 6 9 17l-5-5"})}),c("svg",{class:"dash",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"3.5","stroke-linecap":"round",children:c("path",{d:"M5 12h14"})})]}),e||t?g("span",{class:"text",children:[e&&c("span",{class:"label",part:"label",children:e}),t&&c("span",{class:"description",part:"description",children:t})]}):c("slot",{})]}),{inlineLabel:!0})}afterRender(){super.afterRender();const e=this.control();this.getProp("indeterminate",!1)&&!this.isChecked&&(e.indeterminate=!0)}styles(){return`
      ${Ge}

      ${this.fieldStyles()}

      :host { display: block; }

      .nx-check {
        display: inline-flex;
        align-items: flex-start;
        gap: 0.625rem;
        cursor: pointer;
        user-select: none;
      }

      .disabled .nx-check { cursor: not-allowed; }

      /* Server HTML shows a native stand-in instead of the track: keep the row as tall as the track plus its margin, so upgrading moves nothing */
      .nx-check.switch { min-height: calc(1.25rem + 0.0625rem); }

      input {
        position: absolute;
        opacity: 0;
        width: 1px;
        height: 1px;
        margin: 0;
        pointer-events: none;
      }

      .indicator {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-top: 0.0625rem;
        transition: background var(--transition-duration), border-color var(--transition-duration), box-shadow var(--transition-duration);
      }

      input:focus-visible + .indicator {
        box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring);
      }

      /* Checkbox */
      .box .indicator {
        width: 1.125rem;
        height: 1.125rem;
        border: 1px solid var(--color-border);
        border-radius: 0.3rem;
        background: var(--color-background);
        color: var(--color-primary-foreground);
        box-shadow: var(--shadow-sm);
      }

      .box:hover .indicator { border-color: var(--color-text-secondary); }

      .box input:checked + .indicator,
      .box input:indeterminate + .indicator {
        background: var(--color-primary);
        border-color: var(--color-primary);
      }

      .tick, .dash {
        position: absolute;
        width: 0.75rem;
        height: 0.75rem;
        opacity: 0;
        transform: scale(0.6);
        transition: opacity var(--transition-duration), transform var(--transition-duration);
      }

      input:checked + .indicator .tick,
      input:indeterminate + .indicator .dash {
        opacity: 1;
        transform: none;
      }

      /* Switch */
      .switch .indicator {
        width: 2.25rem;
        height: 1.25rem;
        padding: 0.125rem;
        justify-content: flex-start;
        border-radius: 9999px;
        background: var(--color-border);
      }

      .switch input:checked + .indicator {
        background: var(--color-primary);
      }

      .thumb {
        width: 1rem;
        height: 1rem;
        border-radius: 9999px;
        background: var(--color-background);
        box-shadow: var(--shadow-md);
        transition: transform 200ms var(--transition-easing);
      }

      .switch input:checked + .indicator .thumb {
        transform: translateX(calc(1rem * var(--nx-dir)));
      }

      .text {
        display: flex;
        flex-direction: column;
        gap: 0.125rem;
      }

      .label {
        font-weight: 500;
        line-height: 1.25rem;
      }

      .description {
        color: var(--color-text-secondary);
        font-size: 0.8125rem;
      }

      .invalid .box .indicator { border-color: var(--color-error); }
    `}}C("nx-checkbox",ft);class ds extends ft{getProp(e,t){return e==="switch"?!0:super.getProp(e,t)}}C("nx-switch",ds),O.registerFactory("switch",({items:n,...e}={})=>O.build({...e,switch:!0,xtype:"checkbox"})),O.registerFactory("toggle",({items:n,...e}={})=>O.build({...e,switch:!0,xtype:"checkbox"}));class hs extends P{static get observedAttributes(){return["columns","gap","action","method","enctype","target","enhance"]}pendingValues=null;inFlight=null;formError="";initializeState(){}constructor(){super(),this.attachShadow({mode:"open"}),this.addEventListener("click",t=>{const r=t.target.closest("nx-button, button");if(!r||!this.contains(r))return;const i=r.getAttribute("type");i==="submit"?(t.preventDefault(),this.submit(r)):i==="reset"&&(t.preventDefault(),this.reset())}),this.addEventListener("nx-field-enter",()=>this.submit());const e=t=>{const r=t.target;r?.hasAttribute?.("data-nx-server-error")&&(r.removeAttribute("data-nx-server-error"),r instanceof B?r.removeAttribute("error-text"):r.setCustomValidity?.(""))};this.addEventListener("change",e),this.addEventListener("input",e)}hydrateState(){this.querySelectorAll(`:scope > form[${Q}]`).forEach(e=>e.remove())}setButtons(e){this.querySelectorAll(':scope > [slot="buttons"]').forEach(t=>t.remove()),e.forEach(t=>{const r=O.build(t);r&&(r.slot="buttons",this.appendChild(r))}),this.scheduleUpdate()}setValues(e){this.pendingValues={...this.pendingValues??{},...e},this.applyPendingValues()}applyPendingValues(){if(!this.pendingValues)return;const e=this.fields();e.length&&(Object.entries(this.pendingValues).forEach(([t,r])=>{e.filter(i=>this.fieldName(i)===t).forEach(i=>{i instanceof HTMLInputElement&&(i.type==="checkbox"||i.type==="radio")?i.checked=i.type==="radio"?i.value===String(r):!!r:i instanceof ft?i.checked=!!r:i.value=r})}),this.pendingValues=null)}fields(){return Array.from(this.querySelectorAll("[name]")).filter(e=>e instanceof B||e instanceof HTMLInputElement||e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement)}getField(e){return this.fields().find(t=>this.fieldName(t)===e)??null}fieldName(e){return e.getAttribute("name")??""}getValues(){const e={};return this.fields().forEach(t=>{const r=this.fieldName(t);if(!r)return;let i;if(t instanceof HTMLInputElement&&t.type==="checkbox")i=t.checked;else if(t instanceof HTMLInputElement&&t.type==="radio"){if(!t.checked)return;i=t.value}else i=t.value;(t instanceof HTMLInputElement&&t.type==="number"||t.getAttribute("type")==="number")&&(i=i===""?null:Number(i)),r in e?e[r]=Array.isArray(e[r])?[...e[r],i]:[e[r],i]:e[r]=i}),e}getData(){return this.getValues()}setData(e){this.setValues(e)}validate(){const e=this.fields().filter(t=>typeof t.validate=="function"?!t.validate():!t.checkValidity?.());return e.length&&(e[0].focus(),this.emit("invalid",{fields:e})),e.length===0}isValid(){return this.fields().every(e=>e instanceof B?!e.validationMessage():e.checkValidity?.()??!0)}submit(e){if(!this.validate())return null;const t=this.getValues();if(this.dispatchEvent(new CustomEvent("submit",{detail:{values:t},bubbles:!0,composed:!0,cancelable:!0}))){const i=this.parentElement?.closest("form");this.hasAttribute("action")?this.hasAttribute("enhance")&&this.attr("method",e??null)?.toLowerCase()!=="dialog"?this.submitEnhanced(e??null):this.submitNative(e??null):i&&Fr(i,e)}return t}formData(e){const t=new FormData;this.fields().forEach(i=>{const s=this.fieldName(i);if(!(!s||i.hasAttribute("disabled")||i.disabled))if(i instanceof B){const o=i.formValue();o instanceof FormData?o.forEach(a=>t.append(s,a)):o!==null&&t.append(s,o)}else if(i instanceof HTMLInputElement){if((i.type==="checkbox"||i.type==="radio")&&!i.checked)return;i.type==="file"?Array.from(i.files??[]).forEach(o=>t.append(s,o)):t.append(s,i.value)}else i instanceof HTMLSelectElement?Array.from(i.selectedOptions).forEach(o=>t.append(s,o.value)):t.append(s,i.value)});const r=e?.getAttribute("name");return r&&t.append(r,e.getAttribute("value")??""),t}attr(e,t){return t?.getAttribute(`form${e}`)??this.getAttribute(e)}isSubmitting(){return this.inFlight!==null}abort(){this.inFlight?.abort()}setBusy(e){e?this.setAttribute("aria-busy","true"):this.removeAttribute("aria-busy"),this.querySelectorAll('[slot="buttons"]').forEach(t=>{t.getAttribute("type")==="submit"&&(e&&!t.hasAttribute("disabled")?(t.setAttribute("disabled",""),t.setAttribute("data-nx-busy","")):!e&&t.hasAttribute("data-nx-busy")&&(t.removeAttribute("disabled"),t.removeAttribute("data-nx-busy")))})}async submitEnhanced(e){if(this.inFlight)return;const t=this.inFlight=new AbortController,r=(this.attr("method",e)??"get").toUpperCase(),i=new URL(this.attr("action",e)??"",location.href),s=this.formData(e),o={Accept:"application/json","X-Requested-With":"nx-form"},a={method:r,headers:o,credentials:"same-origin",signal:t.signal};if(r==="GET"||r==="HEAD")s.forEach((v,w)=>typeof v=="string"&&i.searchParams.append(w,v));else{const v=Array.from(s.values()).some(b=>typeof b!="string"),w=this.attr("enctype",e);if(v||w==="multipart/form-data")a.body=s;else{const b=new URLSearchParams;s.forEach((x,A)=>b.append(A,x)),a.body=b,w==="text/plain"&&(o["Content-Type"]="text/plain")}}this.clearServerErrors(),this.setFormError(""),this.setBusy(!0);let l;try{l=await fetch(i,a)}catch(v){if(this.inFlight=null,this.setBusy(!1),t.signal.aborted)return;this.setFormError(this.t("form.network")),this.emit("error",{error:v,status:0,errors:{}});return}let d=null;try{d=/json/.test(l.headers.get("content-type")??"")?await l.json():await l.text()}catch{}if(this.inFlight=null,this.setBusy(!1),l.ok){this.dispatchEvent(new CustomEvent("success",{detail:{response:l,status:l.status,data:d},bubbles:!0,composed:!0,cancelable:!0}))&&l.redirected&&location.assign(l.url);return}const{fields:h,general:u}=this.readErrors(d),m=this.showServerErrors(h),f=u||(m?"":this.t("form.server",{status:l.status}));this.setFormError(f),this.emit("error",{status:l.status,errors:h,data:d})}readErrors(e){const t={};let r=typeof e=="object"&&e&&typeof e.message=="string"?e.message:"";const i=typeof e=="object"&&e?e.errors:null,s=(o,a)=>{const l=Array.isArray(a)?a.join(" "):String(a??"");l&&(!o||o==="_form"?r=l:t[String(o)]=l)};return Array.isArray(i)?i.forEach(o=>s(o?.field??o?.name,o?.message)):i&&typeof i=="object"&&Object.entries(i).forEach(([o,a])=>s(o,a)),{fields:t,general:r}}showServerErrors(e){let t=null;return Object.entries(e).forEach(([r,i])=>{const s=this.getField(r);s&&(s.setAttribute("data-nx-server-error",""),s instanceof B?s.setAttribute("error-text",i):s.setCustomValidity?.(i),t??=s)}),t&&setTimeout(()=>t.focus(),0),t!==null}clearServerErrors(){this.querySelectorAll("[data-nx-server-error]").forEach(e=>{e.removeAttribute("data-nx-server-error"),e instanceof B?e.removeAttribute("error-text"):e.setCustomValidity?.("")})}setFormError(e){if(e===this.formError)return;this.formError=e;const t=this.$(".form-error");if(!t)return this.scheduleUpdate();t.textContent=e,t.hidden=!e}submitNative(e){const t=document.createElement("form");t.hidden=!0,t.noValidate=!0;const r=o=>this.attr(o,e);t.action=r("action")??"",t.method=r("method")??"get",t.target=r("target")??"";const i=r("enctype");i&&(t.enctype=i),this.formData(e).forEach((o,a)=>{const l=document.createElement("input");if(l.name=a,typeof o=="string")l.type="hidden",l.value=o;else{l.type="file";const d=new DataTransfer;d.items.add(o),l.files=d.files,t.enctype="multipart/form-data"}t.appendChild(l)}),document.body.appendChild(t);try{t.submit()}finally{t.remove()}}reset(){this.fields().forEach(e=>{typeof e.reset=="function"?e.reset():e instanceof HTMLInputElement&&(e.type==="checkbox"||e.type==="radio")?e.checked=e.defaultChecked:e.value=e.defaultValue??""}),this.emit("reset")}afterConnect(){queueMicrotask(()=>this.applyPendingValues())}render(){const e=!!this.querySelector(':scope > [slot="buttons"]');return g("form",{part:"form",novalidate:!0,children:[c("div",{class:"form-error",part:"error",role:"alert",hidden:!this.formError,children:this.formError}),c("div",{class:"fields",part:"fields",children:c("slot",{})}),e&&c("div",{class:"buttons",part:"buttons",children:c("slot",{name:"buttons"})})]})}styles(){const e=Number(this.getProp("columns",1))||1,t=this.getProp("gap",16),r=typeof t=="number"?`${t}px`:t;return`
      :host { display: block; }

      form {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .fields {
        display: grid;
        grid-template-columns: repeat(${e}, minmax(0, 1fr));
        gap: ${r};
      }

      @media (max-width: 640px) {
        .fields { grid-template-columns: minmax(0, 1fr); }
      }

      .form-error {
        padding: 0.625rem 0.75rem;
        border: 1px solid var(--color-error);
        border-radius: var(--radius-md);
        color: var(--color-error-text);
        font-size: 0.875rem;
      }

      .form-error[hidden] { display: none; }

      .buttons {
        display: flex;
        justify-content: flex-end;
        gap: 0.5rem;
      }
    `}}C("nx-form",hs);class mt extends B{static get observedAttributes(){return["name","type","placeholder","label","helper-text","error-text","icon","required","disabled","readonly","minlength","maxlength","min","max","step","pattern","size","clearable","multiline","rows","autocomplete","value"]}currentValue="";get value(){return this.currentValue}set value(e){this.currentValue=e==null?"":String(e);const t=this.control();t&&t.value!==this.currentValue&&(t.value=this.currentValue),this.syncClear(),this.syncFormValue()}get valueAsNumber(){return this.currentValue===""?NaN:Number(this.currentValue)}select(){this.control()?.select()}onAttributeChange(e,t,r){e==="value"&&(this.value=r??"")}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}render(){const e=this.getProp("multiline",!1),t=this.getProp("icon"),r={id:this.fieldId,part:"input",name:this.getProp("name"),placeholder:this.getProp("placeholder"),required:!!this.getProp("required",!1),disabled:!!this.getProp("disabled",!1),readonly:!!this.getProp("readonly",!1),minlength:this.getProp("minlength")??this.getProp("min-length"),maxlength:this.getProp("maxlength")??this.getProp("max-length"),autocomplete:this.getProp("autocomplete"),value:this.currentValue,"aria-describedby":`${this.fieldId}-help`,onInput:i=>this.onInput(i.target),onChange:()=>this.changed(),onKeyDown:i=>this.onKeyDown(i)};return this.renderField(g("div",{part:"control",class:["nx-control",`size-${this.getProp("size","md")}`,{multiline:e}],children:[c("slot",{name:"prefix",children:t&&c("span",{class:"nx-control-icon",html:k.get(t)})}),e?c("textarea",{...r,rows:this.getProp("rows",3)}):c("input",{...r,type:this.getProp("type","text"),min:this.getProp("min"),max:this.getProp("max"),step:this.getProp("step"),pattern:this.getProp("pattern")}),this.getProp("clearable",!1)&&c("button",{type:"button",class:"nx-clear",part:"clear",tabindex:-1,"aria-label":this.t("clear"),hidden:!0,html:k.get("close"),onClick:()=>this.clear()}),c("slot",{name:"suffix"})]}))}onInput(e){this.currentValue=e.value,this.syncClear(),this.syncFormValue(),this.touched&&this.showError(this.validationMessage())}onKeyDown(e){e.key!=="Enter"||e.target.tagName==="TEXTAREA"||(this.emit("enter",{value:this.currentValue}),e.preventDefault(),this.implicitSubmit())}clear(){this.value="",this.changed(),this.control()?.focus()}syncClear(){const e=this.$(".nx-clear");e&&(e.hidden=!this.currentValue||!!this.getProp("disabled",!1)||!!this.getProp("readonly",!1))}afterRender(){super.afterRender(),this.syncClear()}styles(){return`
      ${this.fieldStyles()}

      .multiline {
        align-items: stretch;
        padding: 0.5rem 0.75rem;
      }

      .multiline textarea {
        min-height: 4rem;
        resize: vertical;
        line-height: 1.5;
      }

      input[type="search"]::-webkit-search-cancel-button { display: none; }

      .nx-clear {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.25rem;
        height: 1.25rem;
        margin-inline-end: -0.25rem;
        padding: 0;
        border: none;
        border-radius: 9999px;
        background: transparent;
        color: var(--color-text-secondary);
        font-size: 0.875rem;
        cursor: pointer;
      }

      .nx-clear:hover {
        background: var(--color-accent);
        color: var(--color-text);
      }

      .nx-clear[hidden] { display: none; }
    `}}C("nx-textfield",mt);class us extends mt{}C("nx-input",us);class ps extends mt{getProp(e,t){return e==="multiline"?!0:super.getProp(e,t)}}C("nx-textarea",ps),Object.entries({textarea:{multiline:!0},numberfield:{type:"number"},number:{type:"number"},datefield:{type:"date"},password:{type:"password"},email:{type:"email"},search:{type:"search",icon:"search",clearable:!0}}).forEach(([n,e])=>{O.registerFactory(n,({items:t,...r}={})=>O.build({...e,...r,xtype:"textfield"}))});class fs extends B{static get observedAttributes(){return["name","placeholder","label","helper-text","error-text","icon","required","disabled","multiple","size","popup","value"]}options=[];currentValue="";childOptions=!1;observer=null;listbox=null;active=-1;typed="";typedAt=0;closeOnOutside=null;constructor(e){super(),e&&this.configure(e)}setOptions(e){this.childOptions=!1,this.options=Jt(e),this.scheduleUpdate()}getOptions(){return this.options}get value(){return this.currentValue}set value(e){this.currentValue=Array.isArray(e)?e.map(String):e==null?"":String(e),this.syncSelection(),this.syncFormValue()}syncSelection(){const e=this.control();if(!e)return;const t=new Set(Array.isArray(this.currentValue)?this.currentValue:[this.currentValue]);Array.from(e.options).forEach(r=>r.selected=t.has(r.value)),e.classList.toggle("placeholder",!this.currentValue.length)}readChildOptions(){if(this.options.length&&!this.childOptions)return;const e=Array.from(this.querySelectorAll("option"));if(e.length&&(this.childOptions=!0,this.options=e.map(t=>({value:t.value,text:t.textContent??t.value,disabled:t.disabled,group:t.parentElement?.localName==="optgroup"?t.parentElement.getAttribute("label")??void 0:void 0})),!this.currentValue.length)){const t=e.filter(r=>r.hasAttribute("selected")).map(r=>r.value);t.length&&(this.currentValue=this.getProp("multiple",!1)?t:t[0])}}afterConnect(){this.observer??=new MutationObserver(()=>{(this.childOptions||!this.options.length)&&this.scheduleUpdate()}),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["value","selected","disabled","label"]})}beforeDisconnect(){this.observer?.disconnect(),this.closeList(!1)}update(){this.closeList(!1),super.update()}afterRender(){this.syncSelection(),super.afterRender()}get selectedOption(){const e=Array.isArray(this.currentValue)?this.currentValue:[this.currentValue],t=this.options.filter(r=>e.includes(String(r.value)));return this.getProp("multiple",!1)?t:t[0]??null}defaultValue(){return this.getProp("multiple",!1)?[]:""}onAttributeChange(e,t,r){e==="value"&&(this.value=r??"")}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}render(){this.readChildOptions();const e=this.getProp("multiple",!1),t=this.getProp("placeholder",e?"":this.t("select.placeholder")),r=this.getProp("icon"),i=new Set(Array.isArray(this.currentValue)?this.currentValue:[this.currentValue]),s=l=>c("option",{value:String(l.value),selected:i.has(String(l.value)),disabled:!!l.disabled,children:l.text}),o=new Map,a=[];return this.options.forEach(l=>{l.group?(o.has(l.group)||o.set(l.group,[]),o.get(l.group).push(l)):a.push(l)}),this.renderField(g("div",{part:"control",class:["nx-control",`size-${this.getProp("size","md")}`,{multiple:e}],children:[r&&c("span",{class:"nx-control-icon",html:k.get(r)}),g("select",{id:this.fieldId,part:"select",name:this.name,multiple:!!e,required:!!this.getProp("required",!1),disabled:!!this.getProp("disabled",!1),class:{placeholder:!this.currentValue.length},"aria-describedby":`${this.fieldId}-help`,onChange:l=>this.onSelectChange(l.target),onMouseDown:l=>this.onSelectMouseDown(l),onKeyDown:l=>this.onSelectKey(l),children:[!e&&t&&c("option",{value:"",selected:!this.currentValue,disabled:!!this.getProp("required",!1),children:t}),a.map(s),Array.from(o).map(([l,d])=>c("optgroup",{label:l,children:d.map(s)}))]}),!e&&c("span",{class:"chevron","aria-hidden":"true",html:k.get("chevron-down")})]}))}usesCustomList(){if(this.getProp("multiple",!1))return!1;const e=this.getProp("popup","auto");if(e==="custom")return!0;if(e==="native")return!1;try{return typeof CSS<"u"&&CSS.supports?.("appearance","base-select")?!1:!!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}nativeSelect(){return this.control()}onSelectMouseDown(e){e.button!==0||!this.usesCustomList()||this.getProp("disabled",!1)||(e.preventDefault(),this.nativeSelect()?.focus(),this.listbox?this.closeList(!0):this.openList())}onSelectKey(e){!this.usesCustomList()||this.getProp("disabled",!1)||!(e.key==="Enter"||e.key===" "||(e.key==="ArrowDown"||e.key==="ArrowUp")&&e.altKey)||(e.preventDefault(),this.openList())}optionEls(){return Array.from(this.listbox?.querySelectorAll('[role="option"]')??[])}openList(){const e=this.nativeSelect();if(!e||this.listbox)return;const t=(l,d)=>g("div",{role:"option",id:`${this.fieldId}-o${d}`,class:["opt",{placeholder:l.value===""}],"data-value":l.value,"aria-selected":String(l.selected),"aria-disabled":l.disabled?"true":void 0,onMouseMove:()=>this.setActive(d),onMouseDown:h=>h.preventDefault(),onClick:()=>this.pick(d),children:[c("span",{class:"check","aria-hidden":"true",html:k.get("check")}),c("span",{class:"opt-text",children:l.textContent})]});let r=0;const i=[];Array.from(e.children).forEach(l=>{if(l instanceof HTMLOptionElement)i.push(t(l,r++));else if(l instanceof HTMLOptGroupElement){const d=`${this.fieldId}-g${r}`;i.push(g("div",{role:"group","aria-labelledby":d,children:[c("div",{class:"group",id:d,children:l.label}),Array.from(l.children).map(h=>t(h,r++))]}))}});const s=this.getProp("label")||this.getProp("placeholder")||this.name||void 0,o=c("div",{part:"listbox",class:"listbox",role:"listbox",tabindex:"-1","aria-label":s,onKeyDown:l=>this.onListKey(l),onBlur:l=>{!this.listbox?.contains(l.relatedTarget)&&l.relatedTarget!==e&&this.closeList(!1)},children:i});this.listbox=o,this.$(".nx-control")?.append(o),o.style.minWidth=`${e.offsetWidth}px`,we(o),oe(o,e,"bottom-start",4),this.closeOnOutside=l=>{l.type==="scroll"&&o.contains(l.target)||l.type==="pointerdown"&&l.composedPath().some(d=>d===o||d===e)||this.closeList(!1)},document.addEventListener("pointerdown",this.closeOnOutside,!0),window.addEventListener("scroll",this.closeOnOutside,!0),window.addEventListener("resize",this.closeOnOutside);const a=this.optionEls();this.setActive(Math.max(0,a.findIndex(l=>l.getAttribute("aria-selected")==="true"))),o.focus({preventScroll:!0}),Fe(o,a[this.active])}closeList(e){const t=this.listbox;t&&(this.listbox=null,this.closeOnOutside&&(document.removeEventListener("pointerdown",this.closeOnOutside,!0),window.removeEventListener("scroll",this.closeOnOutside,!0),window.removeEventListener("resize",this.closeOnOutside),this.closeOnOutside=null),zt(t),t.remove(),e&&this.nativeSelect()?.focus({preventScroll:!0}))}setActive(e){const t=this.optionEls();t[e]&&(this.active=e,t.forEach((r,i)=>r.classList.toggle("active",i===e)),this.listbox?.setAttribute("aria-activedescendant",t[e].id))}step(e,t){const r=this.optionEls();for(let i=e+t;i>=0&&i<r.length;i+=t)if(r[i].getAttribute("aria-disabled")!=="true")return i;return e}pick(e){const t=this.optionEls()[e],r=this.nativeSelect();!t||!r||t.getAttribute("aria-disabled")==="true"||(r.value=t.dataset.value??"",this.closeList(!0),this.onSelectChange(r))}onListKey(e){const t=this.optionEls(),r=i=>{e.preventDefault(),this.setActive(i),Fe(this.listbox,t[i])};switch(e.key){case"ArrowDown":return r(this.step(this.active,1));case"ArrowUp":return r(this.step(this.active,-1));case"Home":return r(this.step(-1,1));case"End":return r(this.step(t.length,-1));case"Enter":case" ":return e.preventDefault(),this.pick(this.active);case"Escape":return e.preventDefault(),e.stopPropagation(),this.closeList(!0);case"Tab":return this.closeList(!0);default:if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const i=Date.now();this.typed=i-this.typedAt>700?e.key.toLowerCase():this.typed+e.key.toLowerCase(),this.typedAt=i;const s=t.map(l=>(l.textContent??"").trim().toLowerCase()),o=this.typed.length===1?this.active+1:this.active,a=[...s.keys()].map(l=>(o+l)%s.length).find(l=>s[l].startsWith(this.typed)&&t[l].getAttribute("aria-disabled")!=="true");a!==void 0&&r(a)}}}onSelectChange(e){this.currentValue=e.multiple?Array.from(e.selectedOptions).map(t=>t.value):e.value,e.classList.toggle("placeholder",!this.currentValue.length),this.changed()}styles(){return`
      ${this.fieldStyles()}

      .nx-control { position: relative; padding-inline-end: 0; }

      select {
        appearance: none;
        padding-inline-end: 2.25rem !important;
        cursor: pointer;
      }

      select.placeholder { color: var(--color-text-secondary); }
      option { color: var(--color-text); background: var(--color-surface); }

      .chevron {
        position: absolute;
        inset-inline-end: 0.75rem;
        display: inline-flex;
        color: var(--color-text-secondary);
        pointer-events: none;
      }

      /*
       * Browsers with customizable selects (Chromium 135+) let us style the dropdown itself: it matches
       * the theme and the field's width instead of showing the operating system's list. Elsewhere the
       * native popup is used, unchanged: nothing depends on this.
       */
      @supports (appearance: base-select) {
        select:not([multiple]),
        select:not([multiple])::picker(select) { appearance: base-select; }

        select:not([multiple])::picker-icon { display: none; }

        /* A base-select field lays out its value as flex content: centre it like the other fields */
        select:not([multiple]) { display: flex; align-items: center; }

        /* The list lines up with the field, not with the padding inside it: the select fills the whole control */
        .nx-control:not(.multiple):not(:has(.nx-control-icon)) { padding-inline-start: 0; }
        .nx-control:not(.multiple):not(:has(.nx-control-icon)) select { padding-inline-start: 0.75rem !important; }

        select:not([multiple])::picker(select) {
          box-sizing: border-box;
          min-width: anchor-size(width);
          margin-block: 0.25rem;
          padding: 0.25rem;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          background: var(--color-background);
          color: var(--color-text);
          box-shadow: var(--shadow-lg);
          font: inherit;
        }

        select:not([multiple]) option {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          min-height: 2rem;
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
          background: transparent;
          color: var(--color-text);
          font: inherit;
          cursor: pointer;
        }

        select:not([multiple]) option:hover,
        select:not([multiple]) option:focus-visible { background: var(--color-accent); outline: none; }
        select:not([multiple]) option:checked { font-weight: 600; }
        select:not([multiple]) option:disabled { color: var(--color-text-secondary); cursor: default; }
        select:not([multiple]) option:disabled:hover { background: transparent; }
        select:not([multiple]) option::checkmark { color: var(--color-primary); }
      }

      /* The themed list, used where the browser cannot theme its own */
      .listbox {
        box-sizing: border-box;
        position: fixed;
        inset: auto;
        max-height: min(20rem, 60vh);
        overflow-y: auto;
        margin: 0;
        padding: 0.25rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-background);
        color: var(--color-text);
        box-shadow: var(--shadow-lg);
        font: inherit;
        outline: none;
      }

      .listbox .group { padding: 0.375rem 0.5rem 0.125rem; color: var(--color-text-secondary); font-size: 0.75rem; font-weight: 600; }

      .opt {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-height: 2rem;
        padding: 0.25rem 0.5rem;
        border-radius: var(--radius-sm);
        cursor: pointer;
      }

      .opt.active { background: var(--color-accent); }
      .opt[aria-selected="true"] { font-weight: 600; }
      .opt[aria-disabled="true"] { color: var(--color-text-secondary); cursor: default; }
      .opt.placeholder { color: var(--color-text-secondary); }
      .check { display: inline-flex; width: 1rem; height: 1rem; flex: none; color: var(--color-primary); visibility: hidden; }
      .opt[aria-selected="true"] .check { visibility: visible; }
      .check svg { width: 100%; height: 100%; }
      .opt-text { min-width: 0; overflow-wrap: anywhere; }

      .multiple { padding: 0.25rem; }
      .multiple select { padding: 0 !important; min-height: 6rem; }
      .multiple option { padding: 0.375rem 0.5rem; border-radius: var(--radius-sm); }
    `}}function Jt(n){return n?Array.isArray(n)?n.map(e=>typeof e=="string"?{value:e,text:e}:e):Object.entries(n).map(([e,t])=>({value:e,text:t})):[]}C("nx-select",fs);class ms extends B{static get observedAttributes(){return["name","label","helper-text","error-text","required","disabled","orientation","variant","value"]}options=[];currentValue="";childOptions=!1;observer=null;get value(){return this.currentValue}set value(e){this.currentValue=e==null?"":String(e),this.syncSelection(),this.syncFormValue()}setOptions(e){this.childOptions=!1,this.options=Jt(e),this.scheduleUpdate()}getOptions(){return this.options}formValue(){return this.currentValue===""?null:this.currentValue}focus(e){(this.checkedInput()??this.control())?.focus(e)}onAttributeChange(e,t,r){e==="value"&&(this.value=r??"")}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}checkedInput(){return this.$("input:checked")}syncSelection(){this.$$("input").forEach(e=>e.checked=e.value===this.currentValue)}readChildOptions(){if(this.options.length&&!this.childOptions)return;const e=Array.from(this.querySelectorAll("option"));e.length&&(this.childOptions=!0,this.options=e.map(t=>({value:t.value,text:t.textContent??t.value,disabled:t.disabled,description:t.dataset.description})),this.currentValue||(this.currentValue=e.find(t=>t.hasAttribute("selected"))?.value??""))}afterConnect(){this.observer??=new MutationObserver(()=>{(this.childOptions||!this.options.length)&&this.scheduleUpdate()}),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0})}beforeDisconnect(){this.observer?.disconnect()}afterRender(){this.syncSelection(),super.afterRender()}render(){this.readChildOptions();const e=this.getProp("label"),t=!!this.getProp("required",!1),r=!!this.getProp("disabled",!1);return this.renderField(g("div",{part:"control",role:"radiogroup",class:"nx-radio-group","aria-labelledby":e?`${this.fieldId}-label`:void 0,"aria-describedby":`${this.fieldId}-help`,"aria-required":t?"true":void 0,children:[e&&g("span",{class:"nx-field-label",part:"label",id:`${this.fieldId}-label`,children:[e,t&&c("span",{class:"required","aria-hidden":"true",children:"*"})]}),c("div",{part:"options",class:["options",this.getProp("orientation","vertical"),this.getProp("variant","default")],children:this.options.map((i,s)=>g("label",{part:"option",class:["option",{disabled:r||i.disabled}],children:[c("input",{type:"radio",id:s===0?this.fieldId:void 0,name:this.fieldId,value:String(i.value),checked:String(i.value)===this.currentValue,required:t,disabled:r||!!i.disabled,onChange:o=>{this.currentValue=o.target.value,this.changed()}}),c("span",{class:"indicator","aria-hidden":"true"}),g("span",{class:"text",children:[c("span",{class:"option-label",children:i.text}),i.description&&c("span",{class:"description",children:i.description})]})]}))})]}),{inlineLabel:!0})}styles(){return`
      ${this.fieldStyles()}

      .nx-radio-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .options {
        display: flex;
        flex-direction: column;
        gap: 0.625rem;
      }

      .options.horizontal {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 0.625rem 1.25rem;
      }

      .option {
        display: inline-flex;
        align-items: flex-start;
        gap: 0.625rem;
        cursor: pointer;
        user-select: none;
      }

      .option.disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }

      input {
        position: absolute;
        opacity: 0;
        width: 1px;
        height: 1px;
        margin: 0;
        pointer-events: none;
      }

      .indicator {
        position: relative;
        flex-shrink: 0;
        width: 1.125rem;
        height: 1.125rem;
        margin-top: 0.0625rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-full);
        background: var(--color-background);
        box-shadow: var(--shadow-sm);
        transition: border-color var(--transition-duration), box-shadow var(--transition-duration);
      }

      .indicator::after {
        content: '';
        position: absolute;
        inset: 0.25rem;
        border-radius: var(--radius-full);
        background: var(--color-primary);
        transform: scale(0);
        transition: transform var(--transition-duration) var(--transition-easing);
      }

      .option:hover .indicator { border-color: var(--color-text-secondary); }
      input:checked + .indicator { border-color: var(--color-primary); }
      input:checked + .indicator::after { transform: scale(1); }

      input:focus-visible + .indicator {
        box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring);
      }

      .text {
        display: flex;
        flex-direction: column;
        gap: 0.125rem;
      }

      .option-label {
        font-weight: 500;
        line-height: 1.25rem;
      }

      .description {
        color: var(--color-text-secondary);
        font-size: 0.8125rem;
      }

      /* Cards */
      .cards .option {
        flex: 1 1 12rem;
        padding: 0.875rem 1rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background: var(--color-surface);
        transition: border-color var(--transition-duration), box-shadow var(--transition-duration);
      }

      .cards .option:hover { border-color: var(--color-text-secondary); }
      .cards .option:has(input:checked) {
        border-color: var(--color-primary);
        box-shadow: 0 0 0 1px var(--color-primary);
      }

      /* Segmented: one rounded track, the chosen option raised inside it */
      .options.segmented {
        display: inline-flex;
        flex-direction: row;
        flex-wrap: nowrap;
        align-self: flex-start;
        max-width: 100%;
        overflow-x: auto;
        gap: 0.125rem;
        padding: 0.1875rem;
        border-radius: var(--radius-lg);
        background: var(--color-muted);
      }

      .segmented .option {
        flex: 1 0 auto;
        align-items: center;
        justify-content: center;
        padding: 0.375rem 0.625rem;
        border-radius: var(--radius-md);
        text-align: center;
        transition: background-color var(--transition-duration), box-shadow var(--transition-duration);
      }

      .segmented .indicator, .segmented .description { display: none; }
      .segmented .option-label { white-space: nowrap; }
      .segmented .option:hover:not(.disabled) { background: color-mix(in srgb, var(--color-background) 50%, transparent); }
      .segmented .option:has(input:checked) { background: var(--color-background); box-shadow: var(--shadow-sm); font-weight: 500; }
      /* Inside the track, so the scrolling track never clips the ring */
      .segmented .option:has(input:focus-visible) { outline: 2px solid var(--color-ring); outline-offset: -2px; }

      .invalid .indicator { border-color: var(--color-error); }
    `}}C("nx-radio-group",ms);class gs extends B{static get observedAttributes(){return["name","label","placeholder","helper-text","error-text","icon","required","disabled","size","value","empty-text","free-text"]}options=[];childOptions=!1;currentValue="";query="";filtered=[];active=-1;isOpen=!1;observer=null;get value(){return this.currentValue}set value(e){this.currentValue=e==null?"":String(e),this.syncInput(),this.syncFormValue()}get selectedOption(){return this.options.find(e=>String(e.value)===this.currentValue)??null}setOptions(e){this.childOptions=!1,this.options=Jt(e),this.scheduleUpdate()}getOptions(){return this.options}formValue(){return this.currentValue===""?null:this.currentValue}onAttributeChange(e,t,r){e==="value"&&(this.value=r??"")}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}initialize(){const e=this.serverState?.value,t=Array.isArray(e)?e[0]:e;if(t!==void 0){this.serverState=null,this.readChildOptions();const r=this.options.find(i=>i.text===t||String(i.value)===t);r?this.currentValue=String(r.value):this.getProp("free-text",!1)&&(this.currentValue=t)}super.initialize()}nativeStandIns(){const e=this.input();if(!e||this.getProp("free-text",!1))return super.nativeStandIns();this.readChildOptions();const t=document.createElement("select");this.getProp("required",!1)&&(t.required=!0),this.getProp("disabled",!1)&&(t.disabled=!0);const r=document.createElement("option");return r.value="",r.textContent=this.getProp("placeholder")||"—",t.append(r,...this.options.map(i=>{const s=document.createElement("option");return s.value=String(i.value),s.textContent=i.text,s.disabled=!!i.disabled,s.selected=String(i.value)===this.currentValue,s})),[{original:e,fallback:t,attrs:{name:this.name||null,"aria-label":this.getProp("label")||null}}]}input(){return this.control()}listbox(){return this.$(".listbox")}textFor(e){const t=this.options.find(r=>String(r.value)===e);return t?t.text:this.getProp("free-text",!1)?e:""}syncInput(){const e=this.input();e&&!this.isOpen&&(e.value=this.textFor(this.currentValue))}readChildOptions(){if(this.options.length&&!this.childOptions)return;const e=Array.from(this.querySelectorAll("option"));e.length&&(this.childOptions=!0,this.options=e.map(t=>({value:t.value,text:t.textContent??t.value,disabled:t.disabled})),this.currentValue||(this.currentValue=e.find(t=>t.hasAttribute("selected"))?.value??""))}afterConnect(){this.observer??=new MutationObserver(()=>{(this.childOptions||!this.options.length)&&this.scheduleUpdate()}),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0})}beforeDisconnect(){this.observer?.disconnect(),this.close()}open(){const e=this.listbox(),t=this.input();!e||!t||this.isOpen||this.getProp("disabled",!1)||(this.isOpen=!0,this.filter(this.query),we(e),e.style.minWidth=`${this.$(".nx-control").offsetWidth}px`,oe(e,this.$(".nx-control"),"bottom-start",4),t.setAttribute("aria-expanded","true"),window.addEventListener("resize",this.onViewportChange),window.addEventListener("scroll",this.onViewportChange,!0))}close(){if(!this.isOpen)return;this.isOpen=!1;const e=this.listbox();e&&zt(e),this.input()?.setAttribute("aria-expanded","false"),this.input()?.removeAttribute("aria-activedescendant"),window.removeEventListener("resize",this.onViewportChange),window.removeEventListener("scroll",this.onViewportChange,!0)}onViewportChange=e=>{e.type==="scroll"&&this.listbox()?.contains(e.target)||this.close()};filter(e){this.query=e;const t=e.trim().toLowerCase();this.filtered=t?this.options.filter(i=>i.text.toLowerCase().includes(t)):this.options.slice();const r=this.filtered.findIndex(i=>String(i.value)===this.currentValue);this.active=r>=0&&!t?r:this.filtered.findIndex(i=>!i.disabled),this.renderOptions()}pick(e){if(e.disabled)return;const t=String(e.value)!==this.currentValue;this.currentValue=String(e.value),this.query="",this.close(),this.syncInput(),t?this.changed():this.syncFormValue()}commit(){const e=this.input();if(!e)return;const t=e.value.trim(),r=this.options.find(s=>s.text.toLowerCase()===t.toLowerCase());if(r){this.pick(r);return}const i=this.currentValue;t?this.getProp("free-text",!1)&&(this.currentValue=t):this.currentValue="",this.query="",this.close(),this.syncInput(),i!==this.currentValue&&this.changed()}move(e){if(!this.filtered.length)return;let t=this.active;for(let r=0;r<this.filtered.length&&(t=(t+e+this.filtered.length)%this.filtered.length,!!this.filtered[t].disabled);r++);this.active=t,this.renderOptions()}onKeyDown(e){switch(e.key){case"ArrowDown":case"ArrowUp":e.preventDefault(),this.isOpen?this.move(e.key==="ArrowDown"?1:-1):this.open();break;case"Home":case"End":if(!this.isOpen)return;e.preventDefault(),this.active=e.key==="Home"?-1:0,this.move(e.key==="Home"?1:-1);break;case"Enter":this.isOpen&&this.filtered[this.active]?(e.preventDefault(),this.pick(this.filtered[this.active])):(this.commit(),this.implicitSubmit());break;case"Escape":this.isOpen&&(e.preventDefault(),e.stopPropagation(),this.query="",this.close(),this.syncInput());break;case"Tab":this.commit();break}}renderOptions(){const e=this.listbox(),t=this.input();if(!e||!t)return;const r=i=>`${this.fieldId}-opt-${i}`;e.replaceChildren(...this.filtered.length?this.filtered.map((i,s)=>g("div",{role:"option",id:r(s),part:"option",class:["option",{active:s===this.active}],"aria-selected":String(String(i.value)===this.currentValue),"aria-disabled":i.disabled?"true":void 0,onPointerDown:o=>o.preventDefault(),onClick:()=>this.pick(i),children:[c("span",{class:"check","aria-hidden":"true",html:k.get("check")}),i.text]})):[c("div",{class:"empty",part:"empty",children:this.getProp("empty-text")||this.t("combobox.empty")})]),this.active>=0&&this.filtered[this.active]?(t.setAttribute("aria-activedescendant",r(this.active)),Fe(e,e.children[this.active])):t.removeAttribute("aria-activedescendant")}render(){this.readChildOptions();const e=this.getProp("icon"),t=`${this.fieldId}-list`;return this.renderField(g("div",{part:"control",class:["nx-control",`size-${this.getProp("size","md")}`],children:[e&&c("span",{class:"nx-control-icon",html:k.get(e)}),c("input",{id:this.fieldId,part:"input",type:"text",role:"combobox",autocomplete:"off","aria-autocomplete":"list","aria-expanded":"false","aria-controls":t,"aria-describedby":`${this.fieldId}-help`,placeholder:this.getProp("placeholder"),required:!!this.getProp("required",!1),disabled:!!this.getProp("disabled",!1),value:this.textFor(this.currentValue),onInput:r=>{this.open(),this.filter(r.target.value)},onClick:()=>this.open(),onKeyDown:r=>this.onKeyDown(r),onBlur:()=>this.commit()}),c("button",{type:"button",class:"toggle",part:"toggle",tabindex:-1,"aria-label":this.t("combobox.show"),disabled:!!this.getProp("disabled",!1),html:k.get("chevron-down"),onPointerDown:r=>r.preventDefault(),onClick:()=>{this.isOpen?this.close():(this.input()?.focus(),this.open())}}),c("div",{id:t,class:"listbox",part:"listbox",role:"listbox",popover:"manual","aria-label":this.getProp("label")||this.getProp("placeholder")||this.t("combobox.options")})]}))}afterRender(){this.isOpen&&this.renderOptions(),super.afterRender()}styles(){return`
      ${this.fieldStyles()}

      .toggle {
        display: inline-flex;
        margin-inline-end: -0.25rem;
        padding: 0.25rem;
        border: 0;
        background: none;
        color: var(--color-text-secondary);
        font-size: 1rem;
        cursor: pointer;
      }

      .listbox {
        position: fixed;
        inset: auto;
        margin: 0;
        max-height: min(18rem, 50vh);
        overflow-y: auto;
        padding: 0.25rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-surface);
        color: var(--color-text);
        box-shadow: var(--shadow-lg);
        font-size: 0.875rem;
      }

      .option {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.375rem 0.5rem;
        border-radius: var(--radius-sm);
        cursor: pointer;
        user-select: none;
      }

      .option.active { background: var(--color-accent); }
      .option[aria-disabled="true"] { opacity: 0.5; cursor: not-allowed; }

      .check {
        display: inline-flex;
        width: 1rem;
        visibility: hidden;
      }

      .option[aria-selected="true"] .check { visibility: visible; }

      .empty {
        padding: 0.75rem 0.5rem;
        color: var(--color-text-secondary);
        text-align: center;
      }
    `}}C("nx-combobox",gs);class bs extends B{static get observedAttributes(){return["name","label","helper-text","error-text","disabled","min","max","step","value","show-value","unit"]}currentValue=null;get value(){return this.currentValue??this.defaultValue()}set value(e){const t=Number(e);this.currentValue=e==null||e===""||Number.isNaN(t)?null:this.clamp(t);const r=this.control();r&&r.value!==String(this.value)&&(r.value=String(this.value)),this.syncTrack(),this.syncFormValue()}bounds(){return{min:Number(this.getProp("min",0)),max:Number(this.getProp("max",100)),step:Number(this.getProp("step",1))||1}}clamp(e){const{min:t,max:r}=this.bounds();return Math.min(r,Math.max(t,e))}defaultValue(){const{min:e,max:t,step:r}=this.bounds();return t<e?e:e+Math.round((t-e)/2/r)*r}reset(){this.currentValue=null,super.reset()}formValue(){return String(this.value)}onAttributeChange(e,t,r){e==="value"&&(this.value=r)}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}display(e){const t=this.getProp("format");return typeof t=="function"?t(e):`${e}${this.getProp("unit","")}`}syncTrack(){const{min:e,max:t}=this.bounds(),r=t>e?(this.value-e)/(t-e)*100:0,i=this.control();i?.style.setProperty("--fill",`${r}%`),i?.setAttribute("aria-valuetext",this.display(this.value));const s=this.$(".value");s&&(s.textContent=this.display(this.value))}render(){const{min:e,max:t,step:r}=this.bounds(),i=this.getProp("label"),s=this.getProp("show-value",!1);return this.renderField(g("div",{part:"control",class:"nx-slider",children:[(i||s)&&g("div",{class:"head",children:[i&&c("label",{class:"nx-field-label",part:"label",for:this.fieldId,children:i}),s&&c("output",{class:"value",part:"value",for:this.fieldId,children:this.display(this.value)})]}),c("input",{type:"range",id:this.fieldId,part:"input",name:this.name||void 0,min:String(e),max:String(t),step:String(r),value:String(this.value),disabled:!!this.getProp("disabled",!1),"aria-describedby":`${this.fieldId}-help`,onInput:o=>{this.currentValue=Number(o.target.value),this.syncTrack(),this.syncFormValue()},onChange:()=>this.changed()})]}),{inlineLabel:!0})}afterRender(){this.syncTrack(),super.afterRender()}styles(){return`
      ${this.fieldStyles()}

      .nx-slider { display: flex; flex-direction: column; gap: 0.5rem; }
      .head { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
      .value { color: var(--color-text-secondary); font-variant-numeric: tabular-nums; font-size: 0.8125rem; }

      input[type="range"] {
        --fill: 50%;
        appearance: none;
        width: 100%;
        height: 1.25rem;
        margin: 0;
        background: transparent;
        cursor: pointer;
      }

      input[type="range"]:disabled { cursor: not-allowed; opacity: 0.5; }
      input[type="range"]:focus-visible { outline: none; }

      input[type="range"]::-webkit-slider-runnable-track {
        height: 0.375rem;
        border-radius: var(--radius-full);
        background: linear-gradient(to right, var(--color-primary) var(--fill), var(--color-muted) var(--fill));
      }

      input[type="range"]::-moz-range-track {
        height: 0.375rem;
        border-radius: var(--radius-full);
        background: var(--color-muted);
      }

      input[type="range"]::-moz-range-progress {
        height: 0.375rem;
        border-radius: var(--radius-full);
        background: var(--color-primary);
      }

      input[type="range"]::-webkit-slider-thumb {
        appearance: none;
        width: 1.125rem;
        height: 1.125rem;
        margin-top: -0.375rem;
        border: 2px solid var(--color-primary);
        border-radius: var(--radius-full);
        background: var(--color-background);
        box-shadow: var(--shadow-sm);
        transition: box-shadow var(--transition-duration);
      }

      input[type="range"]::-moz-range-thumb {
        width: 1rem;
        height: 1rem;
        border: 2px solid var(--color-primary);
        border-radius: var(--radius-full);
        background: var(--color-background);
      }

      input[type="range"]:focus-visible::-webkit-slider-thumb {
        box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring);
      }

      input[type="range"]:focus-visible::-moz-range-thumb {
        box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring);
      }
    `}}C("nx-slider",bs);const qo=10;class vs extends B{static get observedAttributes(){return["name","label","helper-text","error-text","required","disabled","readonly","max","value"]}current=0;hover=0;maxStars(){const e=Math.floor(Number(this.getProp("max",5)));return Math.min(qo,Math.max(1,Number.isFinite(e)?e:5))}isReadonly(){return!!this.getProp("readonly",!1)}get value(){return this.current}set value(e){const t=Number(e),r=e!=null&&e!==""&&Number.isFinite(t);this.current=r?Math.min(this.maxStars(),Math.max(0,this.isReadonly()?Math.round(t*2)/2:Math.round(t))):0,this.syncStars(),this.syncFormValue()}formValue(){return this.current>0?String(this.current):null}defaultValue(){return 0}reset(){this.current=0,this.syncStars(),super.reset()}focus(e){(this.$("input:checked")??this.control())?.focus(e)}onAttributeChange(e,t,r){e==="value"?this.value=r:(e==="max"||e==="readonly")&&this.scheduleUpdate()}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}text(e){return this.t("rating.value",{n:e,max:this.maxStars()})}syncStars(){const e=this.hover||this.current;this.$$(".star").forEach((r,i)=>{const s=Math.max(0,Math.min(1,e-i));r.style.setProperty("--fill",`${s*100}%`),r.classList.toggle("preview",!!this.hover)}),this.$$("input").forEach(r=>r.checked=Number(r.value)===this.current);const t=this.$(".sr-value");t&&(t.textContent=this.current?this.text(this.current):this.t("rating.none"))}afterRender(){this.syncStars(),super.afterRender()}render(){const e=this.maxStars(),t=this.getProp("label"),r=!!this.getProp("required",!1),i=!!this.getProp("disabled",!1),s=this.isReadonly(),o=c("span",{class:"shape","aria-hidden":"true",html:k.get("star")});return s?this.renderField(g("div",{part:"control",class:"nx-rating readonly",children:[t&&c("span",{class:"nx-field-label",part:"label",children:t}),c("span",{class:"stars",part:"stars",role:"img","aria-label":this.current?this.text(this.current):this.t("rating.none"),children:Array.from({length:e},()=>c("span",{class:"star",part:"star",children:o.cloneNode(!0)}))})]}),{inlineLabel:!0}):this.renderField(g("div",{part:"control",role:"radiogroup",class:"nx-rating","aria-labelledby":t?`${this.fieldId}-label`:void 0,"aria-describedby":`${this.fieldId}-help`,"aria-required":r?"true":void 0,onMouseLeave:()=>{this.hover=0,this.syncStars()},children:[t&&g("span",{class:"nx-field-label",part:"label",id:`${this.fieldId}-label`,children:[t,r&&c("span",{class:"required","aria-hidden":"true",children:"*"})]}),c("span",{class:"stars",part:"stars",children:Array.from({length:e},(a,l)=>g("label",{class:["star",{disabled:i}],part:"star",onMouseEnter:()=>{i||(this.hover=l+1,this.syncStars())},children:[c("input",{type:"radio",id:l===0?this.fieldId:void 0,name:this.fieldId,value:String(l+1),"aria-label":this.text(l+1),required:r,disabled:i,onChange:d=>{this.current=Number(d.target.value),this.hover=0,this.syncStars(),this.changed()}}),o.cloneNode(!0)]}))}),c("span",{class:"sr-value sr-only",role:"status"})]}),{inlineLabel:!0})}styles(){return`
      ${this.fieldStyles()}

      .nx-rating { display: flex; flex-direction: column; gap: 0.375rem; }
      .stars { display: inline-flex; gap: 0.125rem; }

      .star { --star-mask: url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath fill=%22%23000%22 d=%22m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z%22/%3E%3C/svg%3E"); --fill: 0%; position: relative; display: inline-flex; width: 1.5rem; height: 1.5rem; cursor: pointer; }
      .readonly .star { cursor: default; }
      .star.disabled { cursor: not-allowed; opacity: 0.5; }

      .shape { display: block; width: 100%; height: 100%; }
      .shape svg { display: block; width: 100%; height: 100%; fill: none; stroke: var(--color-text-secondary); stroke-width: 1.75; }

      /* The filled part is a second copy of the star, clipped to the fill */
      .star::after {
        content: '';
        position: absolute;
        inset: 0;
        background: var(--color-warning);
        clip-path: inset(0 calc(100% - var(--fill)) 0 0);
        -webkit-mask: var(--star-mask) center / 100% 100% no-repeat;
        mask: var(--star-mask) center / 100% 100% no-repeat;
        pointer-events: none;
      }
      .star.preview::after { opacity: 0.7; }

      /* Visually hidden, but still focusable and clickable through its label */
      .star input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }
      .star:has(input:focus-visible) { outline: 2px solid var(--color-ring); outline-offset: 2px; border-radius: var(--radius-sm); }

      .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    `}}C("nx-rating",vs);const _o=2,Bo=12;class ys extends B{static get observedAttributes(){return["name","label","helper-text","error-text","required","disabled","length","type","value"]}chars=[];size(){const e=Math.floor(Number(this.getProp("length",6)));return Math.min(Bo,Math.max(_o,Number.isFinite(e)?e:6))}numeric(){return this.getProp("type","numeric")!=="text"}clean(e){const t=this.numeric()?/[0-9]/:/[A-Za-z0-9]/;return Array.from(String(e??"")).filter(r=>t.test(r)).slice(0,this.size())}get value(){return this.chars.join("")}set value(e){this.chars=this.clean(e==null?"":String(e)),this.syncCells(),this.syncFormValue()}formValue(){return this.value===""?null:this.value}validationMessage(){const e=this.getProp("validator"),t=typeof e=="function"?e(this.value,this):null;let r="";return this.getProp("required",!1)&&this.value.length<this.size()?r=this.t("otp.required",{count:this.size()}):typeof t=="string"&&(r=t),r?this.internals?.setValidity({valueMissing:!0},r,this.cells()[0]):this.internals?.setValidity({}),r}onAttributeChange(e,t,r){e==="value"&&(this.value=r)}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}focus(e){const t=this.cells();(t[Math.min(this.chars.length,t.length-1)]??t[0])?.focus(e)}cells(){return Array.from(this.shadowRoot?.querySelectorAll("input.cell")??[])}syncCells(){this.cells().forEach((e,t)=>e.value=this.chars[t]??"")}fill(e,t){const r=this.clean(e);if(!r.length)return;const i=[...this.chars];for(;i.length<t;)i.push("");r.forEach((s,o)=>{t+o<this.size()&&(i[t+o]=s)}),this.chars=i.slice(0,this.size()),this.syncCells(),this.committed(Math.min(t+r.length,this.size()-1))}committed(e){this.cells()[e]?.focus(),this.cells()[e]?.select(),this.syncFormValue(),this.emit("input",{value:this.value}),this.changed(),this.value.length===this.size()&&!this.chars.includes("")&&this.emit("complete",{value:this.value})}onInput(e,t){const r=e.target,i=this.clean(r.value);if(i.length>1){this.fill(r.value,t);return}const s=[...this.chars];for(;s.length<t;)s.push("");for(i.length===0?s[t]="":s[t]=i[0],this.chars=s;this.chars.length&&this.chars[this.chars.length-1]==="";)this.chars.pop();r.value=i[0]??"",i.length?this.committed(Math.min(t+1,this.size()-1)):(this.syncFormValue(),this.emit("input",{value:this.value}),this.changed())}onKey(e,t){const r=this.cells(),i=s=>{e.preventDefault(),r[Math.max(0,Math.min(r.length-1,s))]?.focus(),r[Math.max(0,Math.min(r.length-1,s))]?.select()};if(e.key==="ArrowLeft"||e.key==="ArrowRight")i(t+G(e.key,this));else if(e.key==="Home")i(0);else if(e.key==="End")i(r.length-1);else if(e.key==="Backspace"&&!r[t].value&&t>0){for(e.preventDefault(),this.chars[t-1]="";this.chars.length&&this.chars[this.chars.length-1]==="";)this.chars.pop();this.syncCells(),r[t-1].focus(),this.syncFormValue(),this.emit("input",{value:this.value}),this.changed()}}afterRender(){this.syncCells(),super.afterRender()}control(){return this.cells()[0]??null}nativeStandIns(){const e=this.cells()[0];if(!e)return[];const t=document.createElement("input");return t.type="text",[{original:e,fallback:t,attrs:{name:this.name||null,value:this.value||null,maxlength:String(this.size()),autocomplete:"one-time-code","aria-label":this.getProp("label")||this.name||null}}]}render(){const e=this.getProp("label"),t=!!this.getProp("required",!1),r=!!this.getProp("disabled",!1),i=this.size();return this.renderField(g("div",{part:"control",role:"group",class:"otp","aria-labelledby":e?`${this.fieldId}-label`:void 0,"aria-describedby":`${this.fieldId}-help`,children:[e&&g("span",{class:"nx-field-label",part:"label",id:`${this.fieldId}-label`,children:[e,t&&c("span",{class:"required","aria-hidden":"true",children:"*"})]}),c("div",{class:"cells",dir:"ltr",children:Array.from({length:i},(s,o)=>c("input",{class:"cell",part:"cell",type:"text",id:o===0?this.fieldId:void 0,inputmode:this.numeric()?"numeric":"text",pattern:this.numeric()?"[0-9]*":void 0,autocomplete:o===0?"one-time-code":"off",autocapitalize:"off",spellcheck:!1,maxlength:o===0?String(i):"1",disabled:r,"aria-label":this.t("otp.digit",{n:o+1,total:i}),"aria-required":t?"true":void 0,onInput:a=>this.onInput(a,o),onKeyDown:a=>this.onKey(a,o),onFocus:a=>a.target.select(),onPaste:a=>{a.preventDefault(),this.fill(a.clipboardData?.getData("text")??"",o)}}))})]}),{inlineLabel:!0})}styles(){return`
      ${this.fieldStyles()}

      .otp { display: flex; flex-direction: column; gap: 0.5rem; }
      .cells { display: flex; gap: 0.5rem; }

      .cell {
        flex: 0 1 2.75rem;
        min-width: 0;
        width: 2.75rem;
        height: 3rem;
        padding: 0;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-background);
        box-shadow: var(--shadow-sm);
        color: var(--color-text);
        font: inherit;
        font-size: 1.25rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        text-align: center;
        transition: border-color var(--transition-duration), box-shadow var(--transition-duration);
      }

      .cell, ::slotted(input) { box-sizing: border-box; }
      ::slotted(input) { flex: 0 1 2.75rem; min-width: 0; width: 2.75rem; height: 3rem; padding: 0; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-background); color: var(--color-text); font: inherit; font-size: 1.25rem; font-weight: 600; text-align: center; }
      .cell:hover:not(:disabled) { border-color: var(--color-text-secondary); }
      .cell:focus-visible { outline: none; border-color: var(--color-primary); box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring); }
      .cell:disabled { cursor: not-allowed; opacity: 0.5; }
      .invalid .cell { border-color: var(--color-error); }
    `}}C("nx-otp-input",ys);function Zt(n){if(typeof n=="number")return n>0?n:1/0;const e=/^\s*([\d.]+)\s*(b|kb|mb|gb)?\s*$/i.exec(String(n??""));if(!e)return 1/0;const t={b:1,kb:1024,mb:1024**2,gb:1024**3}[(e[2]??"b").toLowerCase()];return Number(e[1])*t||1/0}function xs(n,e){const t=e.split(",").map(s=>s.trim().toLowerCase()).filter(Boolean);if(!t.length)return!0;const r=n.name.toLowerCase(),i=(n.type||"").toLowerCase();return t.some(s=>s.startsWith(".")?r.endsWith(s):s.endsWith("/*")?i.startsWith(s.slice(0,-1)):i===s)}class ws extends B{static get observedAttributes(){return["name","label","helper-text","error-text","required","disabled","multiple","accept","max-size","max-files"]}selected=[];rejected=[];dragging=!1;get value(){return this.selected}set value(e){const t=Array.isArray(e)?e:e instanceof File?[e]:[];this.selected=t.filter(r=>typeof File<"u"&&r instanceof File),this.rejected=[],this.refreshList(),this.syncFormValue()}get files(){return this.selected}defaultValue(){return[]}hydrateState(){const e=this.querySelector(`:scope > input[type="file"][${Q}]`);e?.files?.length&&(this.selected=Array.from(e.files)),e?.remove()}formValue(){if(!this.selected.length)return null;const e=new FormData;return this.selected.forEach(t=>e.append(this.name,t)),e}validationMessage(){const e=this.getProp("validator"),t=typeof e=="function"?e(this.value,this):null,r=this.getProp("required",!1)&&!this.selected.length?this.t("upload.required"):typeof t=="string"?t:"";return r?this.internals?.setValidity({valueMissing:!0},r,this.control()??void 0):this.internals?.setValidity({}),r}addFiles(e){if(this.getProp("disabled",!1)||!e.length)return;const t=this.getProp("multiple",!1),r=this.getProp("accept",""),i=Zt(this.getProp("max-size")),s=t?Number(this.getProp("max-files",1/0))||1/0:1,o=[],a=[];for(const h of e)xs(h,r)?h.size>i?o.push({file:h,reason:"size"}):a.push(h):o.push({file:h,reason:"type"});let l=t?[...this.selected,...a.filter(h=>!this.selected.some(u=>u.name===h.name&&u.size===h.size&&u.lastModified===h.lastModified))]:a.slice(0,1);!t&&a.length>1&&a.slice(1).forEach(h=>o.push({file:h,reason:"count"})),l.length>s&&(l.slice(s).forEach(h=>o.push({file:h,reason:"count"})),l=l.slice(0,s));const d=l.length!==this.selected.length||l.some((h,u)=>h!==this.selected[u]);this.rejected=o,d&&(this.selected=l),this.touched=!0,this.refreshList(),d&&this.changed(),o.length&&this.emit("reject",{rejected:o})}removeFile(e){this.selected=this.selected.filter(t=>t!==e),this.rejected=[],this.refreshList(),this.changed(),this.control()?.focus({preventScroll:!0})}rejectionText(e){return e.reason==="size"?this.t("upload.tooLarge",{name:e.file.name,max:this.formatSize(Zt(this.getProp("max-size")))}):e.reason==="type"?this.t("upload.wrongType",{name:e.file.name}):this.t("upload.tooMany",{name:e.file.name,count:this.getProp("multiple",!1)?Number(this.getProp("max-files",1)):1})}formatSize(e){const t=["byte","kilobyte","megabyte","gigabyte"];let r=e,i=0;for(;r>=1024&&i<t.length-1;)r/=1024,i++;try{return new Intl.NumberFormat(this.locale(),{style:"unit",unit:t[i],unitDisplay:"short",maximumFractionDigits:1}).format(r)}catch{return`${Math.round(r*10)/10} ${["B","KB","MB","GB"][i]}`}}refreshList(){const e=this.$(".results");e&&e.replaceChildren(...this.renderResults())}renderResults(){const e=[];return this.selected.length&&e.push(c("ul",{class:"files",part:"files",children:this.selected.map(t=>g("li",{class:"file",children:[c("span",{class:"file-icon","aria-hidden":"true",html:k.get("file")}),c("span",{class:"file-name",title:t.name,children:t.name}),c("span",{class:"file-size",children:this.formatSize(t.size)}),c("button",{type:"button",class:"file-remove","aria-label":this.t("upload.remove",{name:t.name}),disabled:!!this.getProp("disabled",!1),html:k.get("close"),onClick:()=>this.removeFile(t)})]}))})),this.rejected.length&&e.push(c("ul",{class:"rejected",part:"rejected",role:"status",children:this.rejected.map(t=>c("li",{children:this.rejectionText(t)}))})),e}render(){const e=!!this.getProp("multiple",!1),t=!!this.getProp("disabled",!1),r=this.getProp("accept",""),i=g("div",{part:"control",class:"nx-upload",children:[g("label",{class:["zone",{dragging:this.dragging}],part:"zone",for:this.fieldId,onDragEnter:s=>this.drag(s,!0),onDragOver:s=>this.drag(s,!0),onDragLeave:s=>this.drag(s,!1),onDrop:s=>{s.preventDefault(),this.drag(s,!1),this.addFiles(Array.from(s.dataTransfer?.files??[]))},children:[c("span",{class:"zone-icon","aria-hidden":"true",html:k.get("upload")}),c("span",{class:"zone-text",children:this.t(this.dragging?"upload.release":e?"upload.drop":"upload.dropOne")}),r&&c("span",{class:"zone-hint",children:r}),c("input",{type:"file",id:this.fieldId,class:"picker",part:"input",name:this.name||void 0,multiple:e,accept:r||void 0,disabled:t,"aria-describedby":`${this.fieldId}-help`,onChange:s=>{const o=s.target;this.addFiles(Array.from(o.files??[])),o.value=""}})]}),c("div",{class:"results","aria-live":"polite",children:this.renderResults()})]});return this.renderField(i)}drag(e,t){if(e.preventDefault(),this.getProp("disabled",!1)||this.dragging===t||!t&&e.relatedTarget&&e.currentTarget.contains(e.relatedTarget))return;this.dragging=t,this.$(".zone")?.classList.toggle("dragging",t);const r=this.$(".zone-text");r&&(r.textContent=this.t(t?"upload.release":this.getProp("multiple",!1)?"upload.drop":"upload.dropOne"))}styles(){return`
      ${this.fieldStyles()}

      .nx-upload { display: flex; flex-direction: column; gap: 0.75rem; }

      .zone {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.25rem;
        padding: 1.5rem 1rem;
        border: 1px dashed var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-background);
        color: var(--color-text-secondary);
        text-align: center;
        cursor: pointer;
        transition: border-color var(--transition-duration), background-color var(--transition-duration);
      }

      .zone:hover { border-color: var(--color-ring); background: var(--color-accent); }
      .zone.dragging { border-style: solid; border-color: var(--color-primary); background: color-mix(in srgb, var(--color-primary) 8%, var(--color-background)); }
      .zone:focus-within { border-color: var(--color-ring); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-ring) 25%, transparent); }
      .disabled .zone { cursor: not-allowed; opacity: 0.6; }
      .invalid .zone { border-color: var(--color-error); }
      .zone-icon { display: inline-flex; font-size: 1.5rem; }
      .zone-text { color: var(--color-text); font-weight: 500; }
      .zone-hint { font-size: 0.75rem; }

      /* The real input stays focusable (and clickable through the label) but invisible */
      .picker { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: inherit; }
      .picker:disabled { cursor: not-allowed; }
      /* Before JavaScript the server's native input stands in for the picker: the same invisible
         overlay, so the zone looks and measures the same before and after the upgrade */
      ::slotted(input) { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }

      .files, .rejected { margin: 0; padding: 0; list-style: none; }
      .files { display: flex; flex-direction: column; gap: 0.375rem; }

      .file {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-height: 2.25rem;
        padding: 0 0.5rem 0 0.75rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-background);
      }

      .file-icon { display: inline-flex; color: var(--color-text-secondary); }
      .file-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .file-size { color: var(--color-text-secondary); font-size: 0.8125rem; font-variant-numeric: tabular-nums; white-space: nowrap; }

      .file-remove {
        display: inline-flex;
        padding: 0.25rem;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text-secondary);
        cursor: pointer;
      }

      .file-remove:hover:not(:disabled) { background: var(--color-accent); color: var(--color-text); }
      .file-remove:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring); }
      .rejected { color: var(--color-error-text); font-size: 0.8125rem; }
    `}}C("nx-file-upload",ws);class ks extends B{static get observedAttributes(){return["name","label","helper-text","error-text","required","disabled","placeholder","max","min","separators","allow-duplicates","add-on-blur","suggestions","value"]}tags=[];note="";get value(){return this.tags}set value(e){const t=Array.isArray(e)?e:String(e??"").split(","),r=new Set;this.tags=t.map(i=>String(i).trim()).filter(i=>{const s=i.toLowerCase();return!i||!this.getProp("allow-duplicates",!1)&&r.has(s)?!1:(r.add(s),!0)}),this.refreshTags(),this.syncFormValue()}defaultValue(){return[]}pendingText="";hydrateState(){const e=this.querySelector(`:scope > input[type="text"][${Q}]`);this.pendingText=e?.value??"",this.querySelectorAll(`:scope > [${Q}]`).forEach(t=>t.remove())}onAttributeChange(e,t,r){e==="value"&&(this.value=r)}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}formValue(){if(!this.tags.length)return null;const e=new FormData;return this.tags.forEach(t=>e.append(this.name,t)),e}validationMessage(){const e=this.getProp("validator"),t=typeof e=="function"?e(this.value,this):null,r=Number(this.getProp("min",0))||(this.getProp("required",!1)?1:0);let i="";return this.tags.length<r?i=r===1?this.t("tags.required"):this.t("tags.min",{count:r}):typeof t=="string"&&(i=t),i?this.internals?.setValidity({valueMissing:!0},i,this.control()??void 0):this.internals?.setValidity({}),i}separators(){return String(this.getProp("separators",","))}addTags(e){if(this.getProp("disabled",!1))return!1;const t=this.separators(),r=e.split(new RegExp(`[${t.replace(/[\]\\^-]/g,"\\$&")}\\n\\r]`)).map(a=>a.trim()).filter(Boolean),i=Number(this.getProp("max",1/0))||1/0,s=this.getProp("validate-tag"),o=[];this.note="";for(const a of r){const l=!this.getProp("allow-duplicates",!1)&&[...this.tags,...o].some(h=>h.toLowerCase()===a.toLowerCase()),d=typeof s=="function"?s(a):!0;l?this.refuse(a,"duplicate",this.t("tags.duplicate",{tag:a})):this.tags.length+o.length>=i?this.refuse(a,"max",this.t("tags.max",{count:i})):typeof d=="string"?this.refuse(a,"invalid",d):o.push(a)}return o.length&&(this.tags=[...this.tags,...o],this.refreshTags(),this.announce(this.t("tags.added",{tag:o.join(", ")})),this.touched=!0,this.changed()),this.showNote(),o.length>0||r.length===0}removeTag(e){if(this.getProp("disabled",!1))return;const t=this.tags.indexOf(e);t<0||(this.tags=this.tags.filter((r,i)=>i!==t),this.note="",this.refreshTags(),this.announce(this.t("tags.removed",{tag:e})),this.touched=!0,this.changed(),this.showNote(),this.control()?.focus({preventScroll:!0}))}refuse(e,t,r){this.note=r,this.emit("reject",{tag:e,reason:t})}showNote(){this.showError(this.note||(this.touched?this.validationMessage():""))}announce(e){const t=this.$(".live");t&&(t.textContent=e)}refreshTags(){const e=this.$(".tags");e&&e.replaceChildren(...this.renderTags())}renderTags(){return this.tags.map(e=>g("span",{class:"tag",part:"tag",children:[c("span",{class:"tag-text",children:e}),c("button",{type:"button",class:"tag-remove",tabindex:"-1","aria-label":this.t("tags.remove",{tag:e}),disabled:!!this.getProp("disabled",!1),html:k.get("close"),onClick:()=>this.removeTag(e)})]}))}suggestions(){const e=this.getProp("suggestions","");return(Array.isArray(e)?e:String(e).split(",")).map(t=>String(t).trim()).filter(Boolean)}nativeStandIns(){const e=this.control();if(!e)return[];const t=document.createElement("input");t.type="text";const r=[{original:e,fallback:t,attrs:{name:this.name||null,value:null,"aria-label":this.getProp("label")||this.name||null,placeholder:e.getAttribute("placeholder")||null}}],i=this.$(".live");if(i&&this.tags.length&&this.name){const s=document.createElement("input");s.type="hidden",r.push({original:i,fallback:s,mode:"overlay",attrs:{name:this.name,value:this.tags.join(","),"aria-hidden":null,tabindex:null}})}return r}render(){const e=!!this.getProp("disabled",!1),t=this.suggestions(),r=`${this.fieldId}-list`,i=!!this.getProp("add-on-blur",!0),s=g("div",{part:"control",class:"nx-control tags-control",onClick:o=>{o.target.closest(".tag")||this.control()?.focus()},children:[c("span",{class:"tags",part:"tags",children:this.renderTags()}),c("input",{type:"text",id:this.fieldId,part:"input",class:"entry",autocomplete:"off",placeholder:this.getProp("placeholder")||(this.tags.length?"":this.t("tags.placeholder")),disabled:e,list:t.length?r:void 0,"aria-describedby":`${this.fieldId}-help`,onKeyDown:o=>{const a=o.target;o.key==="Enter"||o.key.length===1&&this.separators().includes(o.key)&&!o.ctrlKey&&!o.metaKey?(o.preventDefault(),a.value.trim()?this.addTags(a.value)&&(a.value=""):o.key==="Enter"&&this.implicitSubmit()):o.key==="Backspace"&&!a.value&&this.tags.length&&this.removeTag(this.tags[this.tags.length-1])},onPaste:o=>{const a=o.clipboardData?.getData("text")??"";new RegExp(`[${this.separators().replace(/[\]\\^-]/g,"\\$&")}\\n\\r]`).test(a)&&(o.preventDefault(),this.addTags(a))},onInput:()=>{this.note&&(this.note="",this.showNote())},onBlur:o=>{const a=o.target;i&&a.value.trim()&&this.addTags(a.value)&&(a.value="")}}),t.length>0&&c("datalist",{id:r,children:t.map(o=>c("option",{value:o}))}),c("span",{class:"live",role:"status","aria-live":"polite"})]});return this.renderField(s)}afterRender(){if(super.afterRender(),this.pendingText){const e=this.control();e&&(e.value=this.pendingText),this.pendingText=""}}styles(){return`
      ${this.fieldStyles()}

      .tags-control { flex-wrap: wrap; align-items: center; gap: 0.375rem; padding-block: 0.3125rem; cursor: text; }
      .tags { display: contents; }

      .tag {
        display: inline-flex;
        align-items: center;
        gap: 0.125rem;
        max-width: 100%;
        height: 1.625rem;
        padding: 0 0.25rem 0 0.5rem;
        border-radius: var(--radius-sm);
        background: var(--color-secondary);
        color: var(--color-secondary-foreground);
        font-size: 0.8125rem;
      }

      .tag-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

      .tag-remove {
        display: inline-flex;
        padding: 0.125rem;
        border: none;
        border-radius: var(--radius-sm);
        background: transparent;
        color: inherit;
        opacity: 0.7;
        cursor: pointer;
      }

      .tag-remove:hover:not(:disabled) { opacity: 1; background: color-mix(in srgb, currentColor 15%, transparent); }

      .entry, ::slotted(input[type="text"]) { flex: 1 1 6rem; min-width: 6rem; height: 1.625rem !important; min-height: 0 !important; }
      /* Before JavaScript the server's native box stands in for the entry box */
      ::slotted(input[type="text"]) { padding: 0; border: none; outline: none; background: transparent; color: inherit; font: inherit; }

      /* The browser draws an arrow on a text box with a datalist; suggestions here are not a dropdown field */
      .entry::-webkit-calendar-picker-indicator { display: none !important; }

      .live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    `}}C("nx-tag-input",ks);class Ss extends B{static get observedAttributes(){return["name","label","helper-text","error-text","required","disabled","value","min","max","placeholder","locale","first-day","size"]}currentValue="";focusDate=new Date;isOpen=!1;openAtPointerDown=null;get value(){return this.currentValue}set value(e){const t=e instanceof Date?j(e):e??"";this.currentValue=X(t)?t:"",this.syncTrigger(),this.syncFormValue()}get valueAsDate(){return X(this.currentValue)}formValue(){return this.currentValue||null}onAttributeChange(e,t,r){e==="value"&&(this.value=r)}applyConfig(e,t){if(e==="value"){this.value=t;return}super.applyConfig(e,t)}locale(){return this.getProp("locale")||super.locale()}format(e,t={dateStyle:"medium"}){try{return new Intl.DateTimeFormat(this.locale(),t).format(e)}catch{return j(e)}}inRange(e){const t=this.getProp("min"),r=this.getProp("max");return!(t&&e<String(t))&&!(r&&e>String(r))}validationMessage(){const e=this.currentValue,t=X(this.getProp("min")),r=X(this.getProp("max"));let i="";if(!e&&this.getProp("required",!1))i="Please select a date.";else if(e&&t&&e<j(t))i=`Choose ${this.format(t)} or later.`;else if(e&&r&&e>j(r))i=`Choose ${this.format(r)} or earlier.`;else{const o=this.getProp("validator"),a=typeof o=="function"?o(e,this):null;typeof a=="string"&&(i=a)}const s=this.trigger()??void 0;return i?this.internals?.setValidity({customError:!0},i,s):this.internals?.setValidity({}),i}focus(e){this.trigger()?.focus(e)}nativeStandIns(){const e=this.trigger();if(!e)return[];const t=document.createElement("input");t.type="date",this.currentValue&&(t.value=this.currentValue);const r={name:this.name||null,"aria-label":this.getProp("label")||null};return["min","max"].forEach(i=>{const s=this.getProp(i);s&&(r[i]=String(s))}),this.getProp("required",!1)&&(r.required=!0),this.getProp("disabled",!1)&&(r.disabled=!0),[{original:e,fallback:t,attrs:r}]}trigger(){return this.$(".trigger")}panel(){return this.$(".calendar-popover")}syncTrigger(){const e=this.$(".trigger-text"),t=this.valueAsDate;e&&(e.textContent=t?this.format(t):this.getProp("placeholder","Pick a date"),e.classList.toggle("placeholder",!t))}open(){const e=this.panel();if(!e||this.isOpen||this.getProp("disabled",!1))return;const t=new Date;this.focusDate=this.valueAsDate??X(this.clampISO(j(t)))??t,this.renderCalendar();try{e.showPopover()}catch{return}this.isOpen=!0,oe(e,this.$(".nx-control"),"bottom-start",4),this.trigger()?.setAttribute("aria-expanded","true"),this.focusDay()}close(){try{this.panel()?.hidePopover()}catch{}}onClosed(){if(!this.isOpen)return;this.isOpen=!1,this.trigger()?.setAttribute("aria-expanded","false");const e=this.shadowRoot?.activeElement;(!e||this.panel()?.contains(e))&&this.trigger()?.focus({preventScroll:!0})}clampISO(e){const t=this.getProp("min"),r=this.getProp("max");return t&&e<String(t)?String(t):r&&e>String(r)?String(r):e}pick(e){const t=j(e);if(!this.inRange(t))return;const r=t!==this.currentValue;this.currentValue=t,this.close(),this.syncTrigger(),r&&this.changed()}moveFocus(e){const t=this.clampISO(j(e));this.focusDate=X(t),this.renderCalendar(),this.focusDay()}focusDay(){this.$(`.day[data-date="${j(this.focusDate)}"]`)?.focus({preventScroll:!0})}onGridKey(e){const t=this.focusDate,r=this.firstDay(),i=(t.getDay()-r+7)%7,s={ArrowLeft:()=>K(t,G("ArrowLeft",this)),ArrowRight:()=>K(t,G("ArrowRight",this)),ArrowUp:()=>K(t,-7),ArrowDown:()=>K(t,7),Home:()=>K(t,-i),End:()=>K(t,6-i),PageUp:()=>pe(t,e.shiftKey?-12:-1),PageDown:()=>pe(t,e.shiftKey?12:1)};s[e.key]?(e.preventDefault(),this.moveFocus(s[e.key]())):(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.pick(t))}firstDay(){const e=this.getProp("first-day");return e!=null&&String(e)!==""?Number(e)%7:wi(this.locale())}renderCalendar(){const e=this.$(".calendar");if(!e)return;const t=this.focusDate,r=t.getFullYear(),i=t.getMonth(),s=this.firstDay(),o=K(new Date(r,i,1),-((new Date(r,i,1).getDay()-s+7)%7)),a=j(new Date),l=j(t),d=this.getProp("min"),h=this.getProp("max"),u=!!d&&j(new Date(r,i,0))<String(d),m=!!h&&j(new Date(r,i+1,1))>String(h),f=[];for(let w=0;w<6;w++)f.push(Array.from({length:7},(b,x)=>K(o,w*7+x)));const v=f[0].map(w=>({short:this.format(w,{weekday:"short"}).slice(0,2),long:this.format(w,{weekday:"long"})}));e.replaceChildren(g("div",{class:"calendar-head",children:[c("button",{type:"button",class:"nav mirror",part:"nav","aria-label":this.t("datepicker.previousMonth"),disabled:u,html:k.get("chevron-left"),onClick:()=>this.moveFocus(pe(t,-1))}),c("div",{class:"month",part:"month","aria-live":"polite",id:`${this.fieldId}-month`,children:this.format(t,{month:"long",year:"numeric"})}),c("button",{type:"button",class:"nav mirror",part:"nav","aria-label":this.t("datepicker.nextMonth"),disabled:m,html:k.get("chevron-right"),onClick:()=>this.moveFocus(pe(t,1))})]}),g("table",{role:"grid",part:"grid","aria-labelledby":`${this.fieldId}-month`,onKeyDown:w=>this.onGridKey(w),children:[c("thead",{children:c("tr",{children:v.map(w=>c("th",{scope:"col",abbr:w.long,children:w.short}))})}),c("tbody",{children:f.map(w=>c("tr",{children:w.map(b=>{const x=j(b),A=b.getMonth()!==i,S=!!d&&x<String(d)||!!h&&x>String(h);return c("td",{role:"gridcell","aria-selected":String(x===this.currentValue),children:c("button",{type:"button",part:"day","data-date":x,tabindex:x===l?0:-1,class:["day",{outside:A,today:x===a,selected:x===this.currentValue}],"aria-label":this.format(b,{dateStyle:"full"}),"aria-current":x===a?"date":void 0,"aria-disabled":S?"true":void 0,onClick:()=>S?void 0:this.pick(b),children:b.getDate()})})})}))})]}))}render(){const e=this.valueAsDate,t=!!this.getProp("disabled",!1);return this.renderField(g("div",{part:"control",class:["nx-control",`size-${this.getProp("size","md")}`],children:[g("button",{type:"button",id:this.fieldId,part:"trigger",class:"trigger",disabled:t,"aria-haspopup":"dialog","aria-expanded":"false","aria-describedby":`${this.fieldId}-help`,onPointerDown:()=>this.openAtPointerDown=this.isOpen,onClick:()=>{const r=this.openAtPointerDown??this.isOpen;this.openAtPointerDown=null,r?this.close():this.open()},children:[c("span",{class:"nx-control-icon","aria-hidden":"true",html:k.get("calendar")}),c("span",{class:["trigger-text",{placeholder:!e}],children:e?this.format(e):this.getProp("placeholder","Pick a date")})]}),c("div",{class:"calendar-popover",part:"calendar",popover:"auto",role:"dialog","aria-label":this.t("datepicker.choose"),onToggle:r=>{r.newState==="closed"&&this.onClosed()},children:c("div",{class:"calendar"})})]}))}afterRender(){this.isOpen&&this.renderCalendar(),super.afterRender()}styles(){return`
      ${fe}

      ${this.fieldStyles()}

      .nx-control { padding: 0; }
      ::slotted([data-nx-native]) { padding: 0 0.75rem !important; }

      .trigger {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        width: 100%;
        min-height: 2.125rem;
        padding: 0 0.75rem;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: start;
        cursor: pointer;
      }

      .trigger:focus-visible { outline: none; }
      .trigger:disabled { cursor: not-allowed; }
      .placeholder { color: var(--color-text-secondary); }

      .calendar-popover {
        position: fixed;
        inset: auto;
        margin: 0;
        padding: 0.75rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-surface);
        color: var(--color-text);
        box-shadow: var(--shadow-lg);
      }

      .calendar-popover:popover-open { animation: nx-cal-in 140ms var(--transition-easing); }
      @keyframes nx-cal-in { from { opacity: 0; transform: translateY(-4px); } }

      .calendar-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 0.5rem;
      }

      .month { font-weight: 500; font-size: 0.875rem; }

      .nav {
        display: inline-flex;
        padding: 0.375rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text);
        font-size: 0.875rem;
        cursor: pointer;
      }

      .nav:hover:not(:disabled) { background: var(--color-accent); }
      .nav:disabled { opacity: 0.4; cursor: not-allowed; }

      table { border-collapse: collapse; }

      th {
        width: 2.25rem;
        padding-bottom: 0.25rem;
        color: var(--color-text-secondary);
        font-size: 0.75rem;
        font-weight: 400;
      }

      td { padding: 1px; text-align: center; }

      .day {
        width: 2.25rem;
        height: 2.25rem;
        border: 0;
        border-radius: var(--radius-sm);
        background: transparent;
        color: var(--color-text);
        font: inherit;
        font-size: 0.875rem;
        font-variant-numeric: tabular-nums;
        cursor: pointer;
      }

      .day:hover { background: var(--color-accent); }
      .day.outside { color: var(--color-text-secondary); }
      .day.today { background: var(--color-accent); font-weight: 600; }
      .day.selected { background: var(--color-primary); color: var(--color-primary-foreground); }
      .day[aria-disabled="true"] { opacity: 0.35; cursor: not-allowed; background: transparent; }
      .day:focus-visible, .nav:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring);
      }
    `}}C("nx-datepicker",Ss);const Xe=new tt({prefix:""}),ze=n=>typeof n=="number"||/^\d+(\.\d+)?$/.test(String(n))?`${n}px`:String(n),gt=n=>{const e=String(n??"");return typeof n=="string"&&/^[=+\-@\t\r]/.test(e)?`'${e}`:e},Qt=n=>n.type==="number"||n.type==="currency"||n.type==="percent";class er extends P{static get observedAttributes(){return["title","search","filters","column-menu","saved-views","striped","hoverable","dense","bordered","selectable","checkbox-selection","page-size","empty-text","store","virtual","row-height","height","resizable","reorderable","state-key","group-by","group-collapsed","tree","children-field","tree-column","tree-expanded"]}rows=[];columns=[];store=null;storeRef=null;selected=new Set;sortField=null;sortDirection="asc";query="";hiddenFields=new Set;colFilters=new Map;menuClosedAt=0;viewsClosedAt=0;views=null;page=1;scrollFrame=0;searchTimer=0;expandedNodes=new Set;seenNodes=new Set;collapsedGroups=new Set;seenGroups=new Set;widths=new Map;order=[];stateLoaded=!1;active={pos:0,col:0};editing=null;onStoreChange=()=>{this.store&&(this.store.isBuffered()?this.refresh():this.setRowsInternal(this.store.getData()))};initializeState(){}constructor(e){super(),this.attachShadow({mode:"open"}),e&&this.configure(e)}setColumns(e){this.columns=e,this.scheduleUpdate()}setData(e){this.setRowsInternal(e)}onAttributeChange(e,t,r){e==="store"&&r&&this.setStore(r)}setStore(e){this.storeRef=e,this.bindStore()}bindStore(){if(!this.storeRef)return;const e=F.lookup(this.storeRef)??null;e!==this.store&&(this.store?.off("datachanged",this.onStoreChange),this.store=e,e&&(e.on("datachanged",this.onStoreChange),this.setRowsInternal(e.getData())))}setRowsInternal(e){this.rows=e;const t=new Set(e);this.selected.forEach(r=>t.has(r)||this.selected.delete(r)),this.refresh()}afterConnect(){this.store?this.store.on("datachanged",this.onStoreChange):this.bindStore()}afterRender(){this.syncHandleValues(),this.syncBulk()}cleanup(){this.store?.off("datachanged",this.onStoreChange)}getData(){return this.rows}getVisibleRows(){if(this.isBuffered())return this.store.getData();if(this.isTree())return this.flattenTree(this.buildTree(this.rows,0,null),!0).map(r=>r.row);const e=!this.store?.isRemoteFilter();let t=this.query&&e?this.rows.filter(r=>this.matchesQuery(r)):this.rows;return this.colFilters.size&&e&&(t=t.filter(r=>this.matchesColumnFilters(r))),this.store?.isRemoteSort()?t:this.sortRows(t)}matchesColumnFilters(e){for(const[t,r]of this.colFilters){const i=this.columns.find(o=>String(o.field)===t),s=this.value(e,t);if(i?.type==="boolean"){if(String(!!s)!==r)return!1}else if(i?.type==="badge"){if(String(s??"")!==r)return!1}else if(!String(s??"").toLowerCase().includes(r.toLowerCase()))return!1}return!0}sendFilters(){const e=this.remoteFilters();this.store?.filter(e.length===1&&e[0].property==="*"?e[0]:e)}remoteFilters(){const e=[];this.query&&e.push({property:"*",value:this.query,operator:"like"});for(const[t,r]of this.colFilters){const i=this.columns.find(o=>String(o.field)===t),s=i?.type==="boolean"||i?.type==="badge";e.push({property:t,value:i?.type==="boolean"?r==="true":r,operator:s?"eq":"like"})}return e}matchesQuery(e){const t=this.query.toLowerCase();return this.visibleColumns().some(r=>String(this.value(e,r.field)??"").toLowerCase().includes(t))}sortRows(e){if(!this.sortField)return e;const t=this.sortField,r=this.sortDirection==="asc"?1:-1;return[...e].sort((i,s)=>{const o=this.value(i,t),a=this.value(s,t);return o===a?0:o==null?1:a==null?-1:typeof o=="number"&&typeof a=="number"?(o-a)*r:String(o).localeCompare(String(a),void 0,{numeric:!0,sensitivity:"base"})*r})}getSelected(){return this.rows.filter(e=>this.selected.has(e))}select(e,t=!1){t||this.selected.clear(),(Array.isArray(e)?e:[e]).forEach(r=>this.selected.add(r)),this.selectionChanged()}clearSelection(){this.selected.clear(),this.selectionChanged()}selectAll(){this.getVisibleRows().forEach(e=>this.selected.add(e)),this.selectionChanged()}sort(e,t){const r=String(e);if(this.sortDirection=t??(this.sortField===r&&this.sortDirection==="asc"?"desc":"asc"),this.sortField=r,this.emit("sort-change",{field:r,direction:this.sortDirection}),this.isBuffered()||this.store?.isRemoteSort()){this.$(".nx-grid-body")?.scrollTo?.(0,0),this.store.sort({property:r,direction:this.sortDirection==="asc"?"ASC":"DESC"}),this.refresh();return}this.refresh()}setFilter(e){this.query=e,this.page=1;const t=this.$(".nx-grid-search input");if(t&&t.value!==e&&(t.value=e),this.isBuffered()||this.store?.isRemoteFilter()){clearTimeout(this.searchTimer),this.searchTimer=setTimeout(()=>{this.$(".nx-grid-body")?.scrollTo?.(0,0),this.sendFilters()},250);return}this.refresh()}setColumnFilter(e,t){if(t===""||t==null?this.colFilters.delete(e):this.colFilters.set(e,String(t)),this.page=1,this.isBuffered()||this.store?.isRemoteFilter()){clearTimeout(this.searchTimer),this.searchTimer=setTimeout(()=>{this.$(".nx-grid-body")?.scrollTo?.(0,0),this.sendFilters()},250);return}this.refresh(),this.emit("filter-change",{filters:Object.fromEntries(this.colFilters)})}getColumnFilters(){return Object.fromEntries(this.colFilters)}getView(){const e=this.getColumnState();return{query:this.query,filters:Object.fromEntries(this.colFilters),sort:this.sortField?{field:this.sortField,direction:this.sortDirection}:null,hidden:e.hidden,order:e.order,widths:e.widths}}setView(e){this.loadState(),this.query=e.query??"",this.colFilters=new Map(Object.entries(e.filters??{}).filter(([,r])=>r!=="")),this.hiddenFields=new Set((e.hidden??[]).map(String)),this.order=(e.order??[]).map(String),this.widths=new Map(Object.entries(e.widths??{}).map(([r,i])=>[r,Number(i)])),this.sortField=e.sort?.field??null,this.sortDirection=e.sort?.direction??"asc",this.page=1;const t=this.$(".nx-grid-search input");t&&(t.value=this.query),(this.isBuffered()||this.store?.isRemoteFilter()||this.store?.isRemoteSort())&&(this.sortField&&(this.isBuffered()||this.store?.isRemoteSort())&&this.store?.sort({property:this.sortField,direction:this.sortDirection==="asc"?"ASC":"DESC"}),this.sendFilters()),this.columnsChanged(!1),this.syncColumnMenu(),this.emit("view-change",{view:this.getView()})}viewsKey(){const e=this.getProp("state-key");return e?`nx-grid:${e}:views`:null}getSavedViews(){if(this.views)return this.views;const e=this.viewsKey(),t=e?Xe.get(e,[]):[];return this.views=Array.isArray(t)?t.filter(r=>r&&typeof r.name=="string"&&r.view):[],this.views}saveView(e){const t=e.trim();if(!t)return;this.views=[...this.getSavedViews().filter(i=>i.name!==t),{name:t,view:this.getView()}];const r=this.viewsKey();r&&Xe.set(r,this.views),this.syncViews(),this.emit("views-change",{views:this.views})}deleteView(e){this.views=this.getSavedViews().filter(r=>r.name!==e);const t=this.viewsKey();t&&Xe.set(t,this.views),this.syncViews(),this.emit("views-change",{views:this.views})}syncViews(){const e=this.$(".view-list");e&&e.replaceChildren(...this.renderViewItems())}renderViewItems(){const e=this.getSavedViews();return e.length?e.map(t=>g("li",{class:"view-item",children:[c("button",{type:"button",class:"view-apply",onClick:()=>{this.setView(t.view),this.$(".view-panel")?.hidePopover?.()},children:t.name}),c("button",{type:"button",class:"view-delete","aria-label":this.t("grid.deleteView",{name:t.name}),html:k.get("close"),onClick:()=>this.deleteView(t.name)})]})):[c("li",{class:"view-empty",children:this.t("grid.noViews")})]}renderViewsMenu(){return g("div",{class:"nx-grid-views",children:[g("button",{type:"button",class:"col-button views-button",part:"views-button","aria-haspopup":"true","aria-expanded":"false",onClick:e=>{if(Date.now()-this.viewsClosedAt<200)return;const t=this.$(".view-panel");we(t,"auto"),oe(t,e.currentTarget,"bottom-start")},children:[c("span",{html:k.get("bookmark"),"aria-hidden":"true"}),this.t("grid.views")]}),g("div",{class:"col-menu view-panel",part:"views-menu",popover:"auto",role:"group","aria-label":this.t("grid.views"),onToggle:e=>{const t=e.newState==="open";this.$(".views-button")?.setAttribute("aria-expanded",String(t)),t||(this.viewsClosedAt=Date.now())},children:[c("ul",{class:"view-list",children:this.renderViewItems()}),g("form",{class:"view-save",onSubmit:e=>{e.preventDefault();const t=this.$(".view-name");this.saveView(t.value),t.value=""},children:[c("input",{class:"filter view-name",type:"text","aria-label":this.t("grid.viewName"),placeholder:this.t("grid.viewName"),maxlength:60}),c("button",{type:"submit",class:"col-button",children:this.t("grid.saveView")})]})]})]})}clearFilters(){this.colFilters.clear(),this.setFilter("")}setPage(e){this.page=Math.max(1,Math.min(e,this.pageCount())),this.refresh()}refresh(){const e=this.$(".nx-grid-body");if(!e){this.scheduleUpdate();return}const t=e.scrollTop,r=e.scrollLeft,i=this.shadowRoot?.activeElement,s=i?.dataset?.filter,o=i?.selectionStart??null;if(e.replaceChildren(this.renderTable()),s){const a=Array.from(this.$$("[data-filter]")).find(l=>l.dataset.filter===s);if(a?.focus(),o!==null&&a?.setSelectionRange)try{a.setSelectionRange(o,o)}catch{}}t&&(e.scrollTop=t),r&&(e.scrollLeft=r),this.$(".nx-grid-footer")?.replaceWith(this.renderFooter()),this.syncHandleValues(),this.syncBulk()}syncBulk(){const e=this.$(".nx-grid-bulk");if(!e)return;const t=this.selected.size;e.hidden=t===0;const r=e.querySelector(".bulk-count");r&&(r.textContent=t?this.t("grid.selectedCount",{count:t}):"")}syncColumnMenu(){const e=this.$(".col-menu");if(!e)return;const t=this.visibleColumns().length;e.querySelectorAll("input[type=checkbox]").forEach(r=>{const i=r,s=!this.hiddenFields.has(i.dataset.field);i.checked=s,i.disabled=s&&t<=1})}exportTable(){const e=this.visibleColumns();return{headers:e.map(t=>this.headerText(t)),columns:e,rows:this.getVisibleRows()}}cellValue(e,t){const r=this.value(e,t.field);if(r==null)return null;if(Qt(t)){const i=Number(r);return Number.isFinite(i)&&r!==""?i:String(r)}if(t.type==="date"){const i=r instanceof Date?r:new Date(r);return Number.isNaN(i.getTime())?String(r):i}return t.type==="boolean"&&typeof r=="boolean"||typeof r=="number"||typeof r=="boolean"||r instanceof Date?r:typeof r=="object"?JSON.stringify(r):String(r)}toCSV(){const{headers:e,columns:t,rows:r}=this.exportTable(),i=s=>`"${gt(s).replace(/"/g,'""')}"`;return[e.map(i).join(","),...r.map(s=>t.map(o=>i(this.value(s,o.field))).join(","))].join(`\r
`)}toTSV(e){const{headers:t,columns:r,rows:i}=this.exportTable(),s=o=>{const a=gt(o);return/[\t\n\r"]/.test(a)?`"${a.replace(/"/g,'""')}"`:a};return[t.map(s).join("	"),...(e??i).map(o=>r.map(a=>s(this.value(o,a.field))).join("	"))].join(`
`)}async toXLSX(e=this.getProp("title","")||"Sheet1"){const{createXlsx:t}=await Promise.resolve().then(()=>tc),{headers:r,columns:i,rows:s}=this.exportTable();return t({name:e,headers:r,rows:s.map(o=>i.map(a=>this.cellValue(o,a)))})}download(e,t,r){const i=URL.createObjectURL(new Blob([e],{type:t}));Object.assign(document.createElement("a"),{href:i,download:r}).click(),URL.revokeObjectURL(i)}exportCSV(e="export.csv"){this.download("\uFEFF"+this.toCSV(),"text/csv;charset=utf-8",e)}async exportXLSX(e="export.xlsx"){this.download(await this.toXLSX(),"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",e)}onCopy(e){const t=e.target;if(t.closest('textarea, select, .cell-editor, input:not([type="checkbox"])')||!e.clipboardData)return;const r=this.getVisibleRows().filter(o=>this.selected.has(o));let i;if(r.length){const{headers:o,columns:a}=this.exportTable();i=[o,...r.map(l=>a.map(d=>gt(this.value(l,d.field))))]}else{const o=t.closest("td[data-pos]");if(!o||this.shadow?.activeElement!==o)return;const a=o?this.rowAtIndex(Number(o.parentElement?.getAttribute("data-index"))):null,l=o?this.visibleColumns()[Number(o.dataset.col)]:null;if(!a||!l)return;i=[[gt(this.value(a,l.field))]]}const s=o=>/[\t\n\r"]/.test(o)?`"${o.replace(/"/g,'""')}"`:o;e.clipboardData.setData("text/plain",i.map(o=>o.map(s).join("	")).join(`
`)),e.clipboardData.setData("text/html",`<table>${i.map((o,a)=>`<tr>${o.map(l=>`<t${a?"d":"h"}>${ur(l)}</t${a?"d":"h"}>`).join("")}</tr>`).join("")}</table>`),e.preventDefault()}visibleColumns(){this.loadState();const e=r=>this.order.indexOf(String(r.field));return this.columns.filter(r=>!r.hidden&&!this.hiddenFields.has(String(r.field))).map((r,i)=>({col:r,i})).sort((r,i)=>{const s=+(i.col.pinned==="left")-+(r.col.pinned==="left");if(s)return s;const o=e(r.col),a=e(i.col);return o>=0&&a>=0?o-a:r.i-i.i}).map(({col:r})=>r).map(r=>{const i=this.widths.get(String(r.field));return i?{...r,width:i}:r})}storageKey(){const e=this.getProp("state-key");return e?`nx-grid:${e}`:null}loadState(){if(this.stateLoaded)return;this.stateLoaded=!0;const e=this.storageKey();if(e)try{const t=Xe.get(e,null);t?.widths&&(this.widths=new Map(Object.entries(t.widths).map(([r,i])=>[r,Number(i)]))),Array.isArray(t?.order)&&(this.order=t.order.map(String)),Array.isArray(t?.hidden)&&(this.hiddenFields=new Set(t.hidden.map(String)))}catch{}}getColumnState(){return{widths:Object.fromEntries(this.widths),order:this.visibleColumns().map(e=>String(e.field)),hidden:[...this.hiddenFields]}}setColumnState(e){this.stateLoaded=!0,this.hiddenFields=new Set((e.hidden??[]).map(String)),this.widths=new Map(Object.entries(e.widths??{}).map(([t,r])=>[t,Number(r)])),this.order=(e.order??[]).map(String),this.columnsChanged(!1)}setColumnVisible(e,t){if(this.loadState(),t)this.hiddenFields.delete(e);else{if(this.visibleColumns().length<=1)return;this.hiddenFields.add(e)}this.columnsChanged(),this.syncColumnMenu()}getColumnList(){return this.loadState(),this.columns.filter(e=>!e.hidden).map(e=>({field:String(e.field),text:this.headerText(e),visible:!this.hiddenFields.has(String(e.field))}))}resetColumns(){this.setColumnState({})}columnsChanged(e=!0){const t=this.storageKey();t&&Xe.set(t,this.getColumnState()),this.refresh(),e&&this.emit("column-change",this.getColumnState())}isTree(){return!!this.getProp("tree",!1)}childrenOf(e){const t=e[this.getProp("children-field","children")];return Array.isArray(t)?t:[]}treeColumnIndex(){const e=this.getProp("tree-column","");return Math.max(0,e?this.visibleColumns().findIndex(t=>String(t.field)===e):0)}buildTree(e,t,r){const i=[];for(const s of this.sortRows(e)){const o={row:s,depth:t,parent:r,children:[],open:!1};o.children=this.buildTree(this.childrenOf(s),t+1,o),!(this.query&&!this.matchesQuery(s)&&!o.children.length)&&(this.seenNodes.has(s)||(this.seenNodes.add(s),this.getProp("tree-expanded",!1)&&this.expandedNodes.add(s)),o.open=this.expandedNodes.has(s)||!!this.query&&o.children.length>0,i.push(o))}return i}flattenTree(e,t,r=[]){for(const i of e)r.push(i),(t||i.open)&&this.flattenTree(i.children,t,r);return r}toggleNodeAt(e,t){const r=this.rowSource().node?.(e);if(!r||!r.children.length)return;const i=t??!r.open;i?this.expandedNodes.add(r.row):this.expandedNodes.delete(r.row),this.emit("node-toggle",{row:r.row,expanded:i}),this.refresh(),(this.shadow?.activeElement||this.active.pos===e)&&this.focusCell(e,this.active.col)}expandNode(e){const t=r=>{for(const i of r)if(i.row===e||t(i.children))return(i.row!==e||i.children.length)&&this.expandedNodes.add(i.row),!0;return!1};t(this.buildTree(this.rows,0,null)),this.refresh()}collapseNode(e){this.expandedNodes.delete(e),this.refresh()}toggleGroup(e,t){const r=t??!this.collapsedGroups.has(e);r?this.collapsedGroups.add(e):this.collapsedGroups.delete(e),this.emit("group-toggle",{key:e,collapsed:r}),this.refresh(),Array.from(this.shadow?.querySelectorAll(".group-toggle")??[]).find(s=>s.dataset.group===e)?.focus()}expandAll(){this.collapsedGroups.clear(),this.isTree()&&this.flattenTree(this.buildTree(this.rows,0,null),!0).forEach(e=>this.expandedNodes.add(e.row)),this.refresh()}collapseAll(){if(this.isTree()){this.expandedNodes.clear(),this.refresh();return}const e=this.getProp("group-by","");e&&(this.groupRows(this.getVisibleRows(),e).forEach(t=>this.collapsedGroups.add(t.key)),this.refresh())}setGroupBy(e){this.collapsedGroups.clear(),this.seenGroups.clear(),this.setProp("group-by",e??"")}summarize(e,t){const r=e.summary;if(!r)return null;const i=t.map(a=>this.value(a,e.field));if(typeof r=="function")return r(i,t);if(r==="count")return t.length;const s=i.filter(a=>a!=null&&a!=="").map(Number).filter(Number.isFinite);if(!s.length)return null;const o=s.reduce((a,l)=>a+l,0);return r==="sum"?o:r==="avg"?o/s.length:r==="min"?Math.min(...s):Math.max(...s)}summaryCell(e,t){const r=this.summarize(e,t);if(r==null)return c("span",{class:"muted",children:"—"});if(typeof r=="string")return r;const i={};this.setValue(i,String(e.field),r);const s=e.summary!=="count"&&Qt(e)?e.type:"number";return this.renderCell(i,{...e,type:s,renderer:void 0,formatter:void 0})}renderTreeCell(e,t,r){const i=e.children.length>0;return g("span",{class:"tree-cell",style:{paddingInlineStart:`${e.depth*1.25}rem`},children:[i?c("button",{type:"button",class:"tree-toggle mirror",tabindex:"-1","aria-expanded":String(e.open),"aria-label":this.t(e.open?"grid.collapse":"grid.expand",{label:r}),html:k.get(e.open?"chevron-down":"chevron-right")}):c("span",{class:"tree-gap","aria-hidden":"true"}),c("span",{class:"tree-value",children:t})]})}renderSummaryRow(e,t,r,i,s){const o=this.pinnedOffsets(t,r),a=o.size>0;return g("tr",{class:"summary-row","aria-rowindex":s===void 0?void 0:String(s),children:[r&&c("td",{class:["check",{pinned:a}],style:a?{"--nx-pin":"0px"}:void 0}),t.map((l,d)=>{const h=o.get(String(l.field));return c("td",{class:[this.align(l),{pinned:h!==void 0}],style:h!==void 0?{"--nx-pin":`${h}px`}:void 0,children:l.summary?this.summaryCell(l,e):d===0?c("span",{class:"summary-label",children:i}):null})})]})}isGridMode(){return this.hasEditable()||this.isTree()}hasEditable(){return this.columns.some(e=>!e.hidden&&!!e.editable)}canEdit(e,t){return typeof e.editable=="function"?!!e.editable(t):!!e.editable}editorType(e){return e.editor?e.editor:e.type==="number"||e.type==="currency"||e.type==="percent"?"number":e.type==="date"?"date":e.type==="boolean"?"checkbox":"text"}renderedRows(){const e=this.getVisibleRows();return this.isVirtual()?e:this.currentPageRows(e)}setValue(e,t,r){const i=t.split("."),s=i.pop(),o=i.reduce((a,l)=>a[l]??={},e);o[s]=r}cell(e,t){const r=this.shadow?.querySelectorAll("tbody td[data-pos]")??[];return Array.from(r).find(i=>i.dataset.pos===String(e)&&i.dataset.col===String(t))??null}focusCell(e,t,r=1){const i=this.rowSource(),s=this.visibleColumns();if(!i.length||!s.length)return;if(e=Math.max(0,Math.min(e,i.length-1)),i.group){const l=(h,u)=>{let m=h;for(;m>=0&&m<i.length&&i.group(m);)m+=u;return m>=0&&m<i.length?m:-1},d=l(e,r);if(e=d>=0?d:l(e,-r),e<0)return}t=Math.max(0,Math.min(t,s.length-1)),this.active={pos:e,col:t};const o=this.$(".nx-grid-body");let a=this.cell(e,t);if(!a&&this.isVirtual()&&o){const l=this.rowHeight(),d=this.$("thead")?.offsetHeight??0,h=o.clientHeight||400;e*l<o.scrollTop?o.scrollTop=e*l:o.scrollTop=Math.max(0,d+(e+1)*l-h),this.refresh(),a=this.cell(e,t)}this.shadow?.querySelectorAll('tbody td[tabindex="0"]').forEach(l=>l.setAttribute("tabindex","-1")),a&&(a.setAttribute("tabindex","0"),a.focus(),o&&!this.isVirtual()&&Fe(o,a.parentElement))}beginEdit(e,t){const r=this.rowSource().at(e),i=this.visibleColumns()[t];if(!r||!i||!this.canEdit(i,r))return;this.active={pos:e,col:t};const s=String(i.field);if(this.editorType(i)==="checkbox"){this.editing={row:r,field:s,draft:!this.value(r,s)},this.commitEdit(null);return}const o=this.value(r,s);this.editing={row:r,field:s,draft:o??""},this.refresh(),this.focusEditor()}focusEditor(){const e=this.$(".cell-editor");e?.focus(),e&&"select"in e&&e.type!=="date"&&e.select?.()}cancelEdit(){this.editing&&(this.editing=null,this.refresh(),this.focusCell(this.active.pos,this.active.col))}commitEdit(e){const t=this.editing;if(!t)return!0;const r=this.columns.find(h=>String(h.field)===t.field);if(!r)return!0;let i=t.draft;if(this.editorType(r)==="number"&&(i=t.draft===""||t.draft===null?null:Number(t.draft),Number.isNaN(i)))return this.rejectEdit(this.t("grid.enterNumber"));const s=r.validate?.(i,t.row);if(typeof s=="string")return this.rejectEdit(s);const o=this.value(t.row,t.field);this.editing=null,o!==i&&(this.writeValue(t.row,t.field,i),this.emit("cell-change",{row:t.row,field:t.field,value:i,oldValue:o,index:this.rows.indexOf(t.row)})),this.refresh();const{pos:a,col:l}=this.active,d=this.visibleColumns().length-1;return e==="down"?this.focusCell(a+1,l):e==="next"?this.focusCell(l<d?a:a+1,l<d?l+1:0):e==="prev"?this.focusCell(l>0?a:a-1,l>0?l-1:d):this.focusCell(a,l),!0}rejectEdit(e){return this.editing&&(this.editing.error=e),this.refresh(),this.focusEditor(),!1}writeValue(e,t,r){const i=this.store?.findBy(o=>o.data===e)[0];if(!i||!this.store){this.setValue(e,t,r);return}const s=t.split(".")[0];if(t===s)this.store.update(i,{[s]:r});else{const o=structuredClone(e[s]);this.setValue(o,t.split(".").slice(1).join("."),r),this.store.update(i,{[s]:o})}}onCellKeyDown(e){const t=e.target;if(t.tagName!=="TD"||t.dataset.pos===void 0)return;const r=Number(t.dataset.pos),i=Number(t.dataset.col),s=getComputedStyle(this).direction==="rtl",o=this.rowSource().length-1,a=10,l=(d,h)=>{e.preventDefault(),this.focusCell(d,h,d<r?-1:1)};if(this.isTree()&&i===this.treeColumnIndex()&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){const d=this.rowSource(),h=d.node?.(r),u=e.key==="ArrowRight"!==s;if(h?.children.length&&h.open!==u){e.preventDefault(),this.toggleNodeAt(r,u);return}if(!u&&h?.parent){for(let m=r-1;m>=0;m--)if(d.node(m).row===h.parent.row)return l(m,i)}}switch(e.key){case"ArrowDown":return l(r+1,i);case"ArrowUp":return l(r-1,i);case"ArrowRight":return l(r,i+(s?-1:1));case"ArrowLeft":return l(r,i+(s?1:-1));case"PageDown":return l(r+a,i);case"PageUp":return l(r-a,i);case"Home":return l(e.ctrlKey?0:r,0);case"End":return l(e.ctrlKey?o:r,this.visibleColumns().length-1);case"Enter":case"F2":e.preventDefault(),this.beginEdit(r,i);return;case" ":{const d=this.visibleColumns()[i];d&&this.editorType(d)==="checkbox"&&(e.preventDefault(),this.beginEdit(r,i))}}}renderEditor(e){const t=this.editing,r=this.editorType(e),s={class:"cell-editor","aria-label":this.t("grid.edit",{label:this.headerText(e)}),"aria-invalid":t.error?"true":void 0,"aria-describedby":t.error?"nx-cell-error":void 0,onInput:a=>{t.draft=a.target.value},onKeyDown:a=>{a.stopPropagation(),a.key==="Enter"?(a.preventDefault(),this.commitEdit("down")):a.key==="Escape"?(a.preventDefault(),this.cancelEdit()):a.key==="Tab"&&(a.preventDefault(),this.commitEdit(a.shiftKey?"prev":"next"))},onFocusOut:a=>{this.editing===t&&!a.relatedTarget?.isSameNode?.(a.target)&&this.commitEdit(null)}};let o;if(r==="select"){const a=(e.options??[]).map(l=>typeof l=="string"?{value:l,text:l}:l);o=c("select",{...s,onChange:l=>{t.draft=l.target.value},children:a.map(l=>c("option",{value:String(l.value),selected:String(l.value)===String(t.draft),children:l.text}))})}else o=c("input",{...s,type:r==="checkbox"?"text":r,value:String(t.draft??"")});return g("span",{class:"cell-editing",children:[o,t.error&&c("span",{id:"nx-cell-error",class:"cell-error",role:"alert",children:t.error})]})}syncHandleValues(){this.shadow?.querySelectorAll("th[data-field] .resize-handle").forEach(e=>{const t=Math.round(e.parentElement.getBoundingClientRect().width);t&&e.setAttribute("aria-valuenow",String(t))})}headerCell(e){const t=this.shadow?.querySelectorAll("th[data-field]")??[];return Array.from(t).find(r=>r.dataset.field===e)??null}minColumnWidth(e){return this.columns.find(t=>String(t.field)===e)?.minWidth??60}resizeBy(e,t){const r=this.headerCell(e),i=parseFloat(ze(this.columns.find(o=>String(o.field)===e)?.width)),s=this.widths.get(e)||r?.getBoundingClientRect().width||i||120;this.widths.set(e,Math.max(this.minColumnWidth(e),Math.round(s+t))),this.columnsChanged(),this.headerCell(e)?.querySelector(".resize-handle")?.focus()}moveColumn(e,t){const r=this.visibleColumns().map(o=>String(o.field)),i=r.indexOf(e);if(i<0||t<0||t>=r.length||i===t)return;const s=o=>this.columns.find(a=>String(a.field)===o)?.pinned==="left";s(e)===s(r[t])&&(r.splice(t,0,...r.splice(i,1)),this.order=r,this.columnsChanged(),this.headerCell(e)?.querySelector(".sort-btn, .th")?.focus())}startResize(e,t){const r=e.currentTarget,i=r.closest("th"),s=Array.from(i.parentElement.children).indexOf(i),o=this.$("colgroup")?.children[s],a=e.clientX,l=i.getBoundingClientRect().width,d=getComputedStyle(this).direction==="rtl"?-1:1;let h=l;e.preventDefault(),r.setPointerCapture?.(e.pointerId);const u=f=>{h=Math.max(this.minColumnWidth(t),Math.round(l+(f.clientX-a)*d)),o&&(o.style.width=`${h}px`)},m=()=>{r.removeEventListener("pointermove",u),r.removeEventListener("pointerup",m),r.removeEventListener("pointercancel",m),h!==l&&(this.widths.set(t,h),this.columnsChanged())};r.addEventListener("pointermove",u),r.addEventListener("pointerup",m),r.addEventListener("pointercancel",m)}pinnedOffsets(e,t){const r=new Map;let i=t&&e.some(s=>s.pinned==="left")?48:0;for(const s of e)s.pinned==="left"&&(r.set(String(s.field),i),i+=parseFloat(ze(s.width))||160);return r}headerText(e){return e.header??e.text??String(e.field)}value(e,t){const r=String(t);return r.includes(".")?r.split(".").reduce((i,s)=>i?.[s],e):e[r]}isBuffered(){return!!this.store?.isBuffered()}isVirtual(){return!!this.getProp("virtual",!1)||this.isBuffered()}rowSource(){if(this.isBuffered()){const s=this.store;return{length:s.getTotalCount(),at:o=>s.getRecordAt(o)?.data}}if(this.isTree()){const s=this.flattenTree(this.buildTree(this.rows,0,null),!1);return{length:s.length,at:o=>s[o]?.row,node:o=>s[o]}}const e=this.renderedRows(),t=this.getProp("group-by","");if(!t)return{length:e.length,at:s=>e[s]};const r=[],i=this.columns.some(s=>!s.hidden&&s.summary);for(const s of this.groupRows(e,t)){const o=this.collapsedGroups.has(s.key),a={key:s.key,label:s.label,rows:s.rows,collapsed:o};if(r.push({group:{...a,kind:"header"}}),!o){for(const l of s.rows)r.push({row:l});i&&r.push({group:{...a,kind:"summary"}})}}return{length:r.length,at:s=>r[s]&&"row"in r[s]?r[s].row:void 0,group:s=>r[s]&&"group"in r[s]?r[s].group:void 0}}groupRows(e,t){const r=new Map;for(const s of e){const o=this.value(s,t),a=o==null?"":String(o),l=r.get(a);l?l.push(s):r.set(a,[s])}const i=[...r.keys()];this.sortField!==t&&i.sort((s,o)=>s.localeCompare(o,void 0,{numeric:!0,sensitivity:"base"}));for(const s of i)this.seenGroups.has(s)||(this.seenGroups.add(s),this.getProp("group-collapsed",!1)&&this.collapsedGroups.add(s));return i.map(s=>({key:s,label:s===""?"(none)":s,rows:r.get(s)}))}rowAtIndex(e){return this.isTree()?this.rowSource().at(e)??null:(this.isBuffered()?this.store.getRecordAt(e)?.data:this.rows[e])??null}rowHeight(){const e=Number(this.getProp("row-height",0));return e>0?e:this.getProp("dense",!1)?36:48}virtualWindow(e){const t=this.rowHeight(),r=this.$(".nx-grid-body"),i=r?.clientHeight||400,s=r?.scrollTop??0,o=8,a=Math.max(0,Math.floor(s/t)-o),l=Math.min(e,Math.ceil((s+i)/t)+o);return{start:a,end:l}}onBodyScroll(){!this.isVirtual()||this.scrollFrame||(this.scrollFrame=requestAnimationFrame(()=>{this.scrollFrame=0;const e=this.$(".nx-grid-table tbody");if(!e)return;const t=this.rowSource(),{start:r,end:i}=this.virtualWindow(t.length);e.getAttribute("data-window")!==`${r}-${i}`&&(this.isBuffered()&&this.store.ensureRange(r,i),e.replaceWith(this.renderBody(t,this.visibleColumns(),r,i)))}))}pageSize(){return this.isVirtual()||this.isTree()?0:Number(this.getProp("page-size",0))||0}pageCount(){const e=this.pageSize();return e?Math.max(1,Math.ceil(this.getVisibleRows().length/e)):1}currentPageRows(e){const t=this.pageSize();return t?e.slice((this.page-1)*t,this.page*t):e}isSelectable(){return!!this.getProp("selectable",!1)||!!this.getProp("checkbox-selection",!1)}isMulti(){return this.getProp("selectable",!1)==="multiple"||!!this.getProp("checkbox-selection",!1)}align(e){return`align-${e.align??(Qt(e)?"right":"left")}`}render(){const e=this.getProp("title"),t=this.getProp("search",!1),r=this.getProp("column-menu",!1),i=!!this.querySelector(':scope > [slot="bulk"]'),s=this.getProp("saved-views",!1),o=e||t||r||s||i||this.querySelector(':scope > [slot="toolbar"]');return g("div",{part:"grid",class:["nx-grid",{bordered:this.getProp("bordered",!0),dense:this.getProp("dense",!1),virtual:this.isVirtual()}],style:this.isVirtual()?{"--nx-row-h":`${this.rowHeight()}px`}:void 0,onClick:a=>this.onClick(a),onDblClick:a=>{const l=this.rowFromEvent(a);l&&this.emit("row-dblclick",{row:l,index:this.rows.indexOf(l)});const d=a.target.closest("td[data-pos]");d&&!this.editing&&this.beginEdit(Number(d.dataset.pos),Number(d.dataset.col))},onChange:a=>this.onCheckboxChange(a),onKeyDown:a=>this.onCellKeyDown(a),onCopy:a=>this.onCopy(a),children:[o&&g("div",{class:"nx-grid-toolbar",part:"toolbar",children:[e&&c("div",{class:"nx-grid-title",part:"title",children:e}),c("slot",{name:"toolbar"}),g("div",{class:"nx-grid-bulk",part:"bulk",hidden:!0,role:"group","aria-label":this.t("grid.bulkActions"),children:[c("span",{class:"bulk-count",role:"status"}),c("slot",{name:"bulk"})]}),r&&this.renderColumnMenu(),s&&this.renderViewsMenu(),t&&g("label",{class:"nx-grid-search",children:[c("span",{html:k.get("search")}),c("input",{type:"search",placeholder:this.t("grid.search"),value:this.query,"aria-label":this.t("grid.searchRows"),onInput:a=>this.setFilter(a.target.value)})]})]}),c("div",{class:"nx-grid-body",part:"body",style:this.bodyStyle(),onScroll:()=>this.onBodyScroll(),children:this.renderTable()}),this.renderFooter()]})}renderColumnMenu(){const e=this.visibleColumns().length;return g("div",{class:"nx-grid-colmenu",children:[g("button",{type:"button",class:"col-button",part:"column-button","aria-haspopup":"true","aria-expanded":"false",onClick:t=>{const r=t.currentTarget,i=this.$(".col-menu");Date.now()-this.menuClosedAt<200||(we(i,"auto"),oe(i,r,"bottom-start"))},children:[c("span",{html:k.get("columns")||k.get("menu"),"aria-hidden":"true"}),this.t("grid.columns")]}),c("div",{class:"col-menu",part:"column-menu",popover:"auto",role:"group","aria-label":this.t("grid.columns"),onToggle:t=>{const r=t.newState==="open";this.$(".col-button")?.setAttribute("aria-expanded",String(r)),r||(this.menuClosedAt=Date.now())},children:this.columns.filter(t=>!t.hidden).map(t=>{const r=String(t.field),i=!this.hiddenFields.has(r);return g("label",{class:"col-item",children:[c("input",{type:"checkbox","data-field":r,checked:i,disabled:i&&e<=1,onChange:s=>this.setColumnVisible(r,s.target.checked)}),c("span",{children:this.headerText(t)})]})})})]})}renderFilterRow(e,t,r,i){return g("tr",{class:"filters",part:"filters",children:[t&&c("th",{class:["check",{pinned:r}],style:r?{"--nx-pin":"0px"}:void 0}),e.map(s=>{const o=String(s.field),a=i.get(o),l=this.t("grid.filterColumn",{label:this.headerText(s)}),d=this.colFilters.get(o)??"";let h=null;if(s.filter!==!1)if(s.type==="boolean"||s.type==="badge"){const u=s.type==="boolean"?[["true",this.t("grid.yes")],["false",this.t("grid.no")]]:Object.keys(s.badges??{}).map(m=>[m,m]);h=g("select",{class:"filter","data-filter":o,"aria-label":l,onChange:m=>this.setColumnFilter(o,m.target.value),children:[c("option",{value:"",children:this.t("grid.all")}),u.map(([m,f])=>c("option",{value:m,selected:m===d,children:f}))]})}else h=c("input",{class:"filter","data-filter":o,type:"search",value:d,"aria-label":l,placeholder:this.t("grid.filter"),onInput:u=>this.setColumnFilter(o,u.target.value)});return c("th",{class:[this.align(s),{pinned:a!==void 0}],style:a!==void 0?{"--nx-pin":`${a}px`}:void 0,children:h})})]})}bodyStyle(){const e=this.getProp("height");return e?{height:ze(e),flex:"none"}:this.isVirtual()?{height:"24rem",flex:"none"}:void 0}renderTable(){const e=this.visibleColumns();this.page=Math.min(this.page,this.pageCount());const t=this.isVirtual(),r=this.isBuffered(),i=this.rowSource(),s=r?this.getVisibleRows():this.renderedRows(),o=!!this.getProp("checkbox-selection",!1),a=!r&&s.length>0&&s.every(b=>this.selected.has(b)),l=s.some(b=>this.selected.has(b)),d=e.filter(b=>b.width).map(b=>ze(b.width)),h=!!this.getProp("resizable",!1),u=!!this.getProp("reorderable",!1),m=this.pinnedOffsets(e,o),f=m.size>0,v=getComputedStyle(this).direction==="rtl",w=`calc(${[...d,`${(e.length-d.length)*10}rem`,o?"3rem":"0px"].join(" + ")})`;return g("table",{class:"nx-grid-table",part:"table",style:{minWidth:w},role:this.isTree()?"treegrid":this.hasEditable()?"grid":void 0,"aria-rowcount":t?String(i.length+1):void 0,children:[g("colgroup",{children:[o&&c("col",{style:"width: 3rem"}),e.map(b=>c("col",{style:b.width?{width:ze(b.width)}:void 0}))]}),g("thead",{children:[g("tr",{children:[o&&c("th",{class:["check",{pinned:f}],style:f?{"--nx-pin":"0px"}:void 0,children:c("input",{type:"checkbox",class:"check-all","aria-label":this.t("grid.selectAll"),checked:a,indeterminate:l&&!a})}),e.map((b,x)=>{const A=b.sortable!==!1,S=String(b.field),E=this.sortField===S,M=u&&b.resizable!==!1,$=h&&b.resizable!==!1,N=m.get(S);return g("th",{class:[this.align(b),{sortable:A,sorted:E,pinned:N!==void 0}],"data-field":S,style:N!==void 0?{"--nx-pin":`${N}px`}:void 0,"aria-sort":E?this.sortDirection==="asc"?"ascending":"descending":void 0,draggable:M,onDragStart:M?z=>z.dataTransfer?.setData("text/x-nx-column",S):void 0,onDragOver:M?z=>z.preventDefault():void 0,onDrop:M?z=>{z.preventDefault();const R=z.dataTransfer?.getData("text/x-nx-column");R&&R!==S&&this.moveColumn(R,x)}:void 0,onKeyDown:M?z=>{!z.altKey||z.key!=="ArrowLeft"&&z.key!=="ArrowRight"||(z.preventDefault(),this.moveColumn(S,x+(z.key==="ArrowRight"!==v?1:-1)))}:void 0,children:[A?g("button",{type:"button",class:"th sort-btn",part:"sort",children:[this.headerText(b),c("span",{class:"sort-icon","aria-hidden":"true",html:k.get(E&&this.sortDirection==="desc"?"chevron-down":"chevron-up")})]}):c("span",{class:"th",children:this.headerText(b)}),$&&c("span",{class:"resize-handle",role:"separator","aria-orientation":"vertical",tabindex:"0","aria-label":this.t("grid.resize",{label:this.headerText(b)}),"aria-valuenow":Math.round(parseFloat(ze(b.width)))||this.minColumnWidth(S),"aria-valuemin":this.minColumnWidth(S),"aria-valuemax":1e3,onClick:z=>z.stopPropagation(),onPointerDown:z=>this.startResize(z,S),onDblClick:()=>{this.widths.delete(S),this.columnsChanged()},onKeyDown:z=>{const R=z.shiftKey?50:10,ie=z.key==="ArrowRight"!==v?R:-R;z.key==="ArrowLeft"||z.key==="ArrowRight"?(z.preventDefault(),z.stopPropagation(),this.resizeBy(S,ie)):z.key==="Enter"&&(z.preventDefault(),this.widths.delete(S),this.columnsChanged())}})]})})]}),this.getProp("filters",!1)&&this.renderFilterRow(e,o,f,m)]}),this.renderBodyFor(i,e,t),e.some(b=>b.summary)&&this.getVisibleRows().length>0&&c("tfoot",{children:this.renderSummaryRow(this.getVisibleRows(),e,o,this.t("grid.total"))})]})}renderBodyFor(e,t,r){if(!r||!e.length)return this.renderBody(e,t,0,e.length);const{start:i,end:s}=this.virtualWindow(e.length);return this.isBuffered()&&this.store.ensureRange(i,s),this.renderBody(e,t,i,s)}renderBody(e,t,r,i){const s=!!this.getProp("checkbox-selection",!1),o=this.getProp("striped",!1),a=this.getProp("hoverable",!0),l=this.isSelectable(),d=this.isVirtual(),h=this.rowHeight(),u=t.length+(s?1:0),m=this.pinnedOffsets(t,s),f=m.size>0,v=this.isGridMode(),w=this.isTree(),b=w?this.treeColumnIndex():-1,x=this.isBuffered(),A=E=>g("tr",{class:"loading-row","aria-busy":"true","aria-rowindex":String(E+2),children:[s&&c("td",{class:"check"}),t.map((M,$)=>g("td",{class:this.align(M),children:[c("span",{class:"skeleton-bar","aria-hidden":"true"}),$===0&&c("span",{class:"sr-only",children:this.t("loading")})]}))]}),S=E=>E>0?c("tr",{class:"spacer","aria-hidden":"true",children:c("td",{colspan:u,style:{height:`${E*h}px`,padding:"0",border:"0"}})}):null;return c("tbody",{"data-window":d?`${r}-${i}`:void 0,children:e.length?[S(d?r:0),...Array.from({length:i-r},(E,M)=>{const $=r+M,N=e.group?.($);if(N?.kind==="summary")return this.renderSummaryRow(N.rows,t,s,this.t("grid.subtotal"),d?$+2:void 0);if(N)return c("tr",{class:"group-row","aria-rowindex":d?String($+2):void 0,children:c("td",{colspan:u,children:g("button",{type:"button",class:"group-toggle","data-group":N.key,"aria-expanded":String(!N.collapsed),children:[c("span",{class:"group-chevron mirror","aria-hidden":"true",html:k.get(N.collapsed?"chevron-right":"chevron-down")}),c("span",{class:"group-label",children:N.label}),c("span",{class:"group-count",children:this.t("grid.rows",{count:N.rows.length})})]})})});const z=e.at($);if(z===void 0)return A($);const R=e.node?.($),ie=this.selected.has(z);return g("tr",{class:{striped:o&&$%2,hoverable:a,selected:ie,clickable:l},"data-index":x||w?$:this.rows.indexOf(z),"aria-selected":l?String(ie):void 0,"aria-rowindex":d?String($+2):void 0,"aria-level":R?String(R.depth+1):void 0,"aria-expanded":R?.children.length?String(R.open):void 0,children:[s&&c("td",{class:["check",{pinned:f}],style:f?{"--nx-pin":"0px"}:void 0,children:c("input",{type:"checkbox",class:"check-row","aria-label":this.t("grid.selectRow"),checked:ie})}),t.map((I,De)=>{const un=String(I.field),dr=m.get(un),pn=this.canEdit(I,z),fn=!!this.editing&&this.editing.row===z&&this.editing.field===un;return c("td",{class:[this.align(I),{pinned:dr!==void 0,editing:fn,editable:pn}],style:dr!==void 0?{"--nx-pin":`${dr}px`}:void 0,"data-pos":String($),"data-col":String(De),tabindex:v?this.active.pos===$&&this.active.col===De?"0":"-1":void 0,"aria-readonly":v&&!pn?"true":void 0,children:fn?this.renderEditor(I):De===b&&R?this.renderTreeCell(R,this.renderCell(z,I),this.headerText(I)):this.renderCell(z,I)})})]})}),S(d?e.length-i:0)]:c("tr",{class:"empty",children:c("td",{colspan:u,children:g("div",{class:"nx-grid-empty",children:[c("span",{html:k.get(this.query?"search":"table")}),c("span",{children:x&&this.store?.isLoading()?this.t("grid.loading"):this.query?this.t("grid.noResults",{query:this.query}):this.getProp("empty-text")||this.t("grid.empty")})]})})})})}renderCell(e,t){const r=this.value(e,t.field);if(t.renderer){const i=t.renderer(r,e,t);return typeof i=="string"?c("span",{class:"cell-html",html:i}):i}if(t.formatter)return t.formatter(r,e);if(r==null||r==="")return c("span",{class:"muted",children:"—"});switch(t.type){case"number":return Number(r).toLocaleString(this.locale());case"currency":return Number(r).toLocaleString(this.locale(),{style:"currency",currency:t.currency??"USD"});case"percent":return`${Number(r).toLocaleString(this.locale(),{maximumFractionDigits:1})}%`;case"date":{const i=r instanceof Date?r:new Date(r);return isNaN(i.getTime())?String(r):i.toLocaleDateString(this.locale(),{year:"numeric",month:"short",day:"numeric"})}case"boolean":return r?c("span",{class:"bool yes",role:"img","aria-label":this.t("grid.yes"),html:k.get("check")}):c("span",{class:"bool no",role:"img","aria-label":this.t("grid.no"),html:k.get("minus")});case"badge":return c("span",{class:["badge",`tone-${t.badges?.[String(r)]??"neutral"}`],children:String(r)});default:return String(r)}}renderFooter(){const e=this.pageSize(),t=this.isBuffered(),r=t?this.store.getTotalCount():this.getVisibleRows().length,i=this.selected.size;if(t&&!i)return c("div",{class:"nx-grid-footer",part:"footer",children:c("span",{class:"info",children:this.t("grid.rows",{count:r})})});if(!e&&!i)return c("div",{class:"nx-grid-footer",hidden:!0});const s=this.pageCount(),o=r?(this.page-1)*(e||r)+1:0,a=e?Math.min(r,this.page*e):r;return g("div",{class:"nx-grid-footer",part:"footer",children:[c("span",{class:"info",children:i?this.t("grid.selected",{count:i,total:this.rows.length}):this.t("grid.range",{from:o,to:a,total:r})}),e>0&&g("span",{class:"pager",children:[c("span",{class:"info",children:this.t("grid.page",{page:this.page,pages:s})}),c("button",{class:"page-btn mirror","aria-label":this.t("grid.previousPage"),disabled:this.page<=1,html:k.get("chevron-left"),onClick:()=>this.setPage(this.page-1)}),c("button",{class:"page-btn mirror","aria-label":this.t("grid.nextPage"),disabled:this.page>=s,html:k.get("chevron-right"),onClick:()=>this.setPage(this.page+1)})]})]})}selectionChanged(){this.refresh(),this.emit("selection-change",{selected:this.getSelected()})}onCheckboxChange(e){const t=e.target;if(t.classList.contains("check-all"))this.currentPageRows(this.getVisibleRows()).forEach(r=>t.checked?this.selected.add(r):this.selected.delete(r)),this.selectionChanged();else if(t.classList.contains("check-row")){const r=this.rowFromEvent(e);if(!r)return;t.checked?this.selected.add(r):this.selected.delete(r),this.selectionChanged()}}onClick(e){const t=e.target,r=t.closest(".tree-toggle");if(r){const d=r.closest("td");this.active={pos:Number(d.dataset.pos),col:Number(d.dataset.col)},this.toggleNodeAt(this.active.pos);return}const i=t.closest(".group-toggle");if(i){this.toggleGroup(i.dataset.group??"");return}const s=t.closest("td[data-pos]");s&&this.isGridMode()&&!this.editing&&(this.shadow?.querySelectorAll('tbody td[tabindex="0"]').forEach(d=>d.setAttribute("tabindex","-1")),this.active={pos:Number(s.dataset.pos),col:Number(s.dataset.col)},s.setAttribute("tabindex","0"));const o=t.closest("th.sortable");if(o){this.sort(o.dataset.field);return}const a=this.rowFromEvent(e);if(!(!a||e.composedPath().some(d=>d instanceof Element&&d.matches(`a, button, input, select, textarea, label, nx-button, nx-menu, ${Lt}, [data-no-row-click]`)))){if(this.isSelectable()){if(this.isMulti()&&(e.metaKey||e.ctrlKey||this.getProp("checkbox-selection",!1)))this.selected.has(a)?this.selected.delete(a):this.selected.add(a);else{const d=this.selected.size===1&&this.selected.has(a);this.selected.clear(),d||this.selected.add(a)}this.selectionChanged()}this.emit("row-click",{row:a,index:this.rows.indexOf(a)})}}rowFromEvent(e){const t=e.target.closest("tr[data-index]");return t?this.rowAtIndex(Number(t.dataset.index)):null}styles(){return`
      :host {
        display: flex;
        flex-direction: column;
        min-height: 0;
        font-size: 0.875rem;
      }

      .nx-grid {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        background: var(--color-surface);
        overflow: hidden;
      }

      .nx-grid.bordered {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-sm);
      }

      /* Toolbar */
      .nx-grid-toolbar {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        border-bottom: 1px solid var(--color-border);
      }

      .nx-grid-title {
        flex: 1;
        font-weight: 600;
        font-size: 0.9375rem;
        letter-spacing: -0.01em;
      }

      .nx-grid-bulk { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.25rem 0.5rem; border-radius: var(--radius-md); background: var(--color-accent); font-size: 0.8125rem; }
      .nx-grid-bulk[hidden] { display: none; }
      .bulk-count { font-weight: 600; }
      .nx-grid-colmenu { position: relative; }
      .col-button { display: inline-flex; align-items: center; gap: 0.375rem; height: 2.25rem; padding: 0 0.75rem; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface); color: var(--color-text); font: inherit; font-size: 0.875rem; cursor: pointer; }
      .col-button:hover { background: var(--color-accent); }
      .col-button:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; }
      .col-menu { position: fixed; inset: auto; margin: 0; padding: 0.375rem; min-width: 11rem; max-height: 20rem; overflow: auto; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: var(--color-surface); color: var(--color-text); box-shadow: var(--shadow-lg); }
      .col-menu:popover-open { display: flex; flex-direction: column; }
      .nx-grid-views { position: relative; }
      .view-list { list-style: none; margin: 0 0 0.25rem; padding: 0; display: flex; flex-direction: column; gap: 1px; }
      .view-item { display: flex; align-items: center; gap: 0.25rem; }
      .view-apply { flex: 1; text-align: start; padding: 0.375rem 0.5rem; border: 0; border-radius: var(--radius-sm); background: transparent; color: inherit; font: inherit; font-size: 0.875rem; cursor: pointer; }
      .view-apply:hover, .view-delete:hover { background: var(--color-accent); }
      .view-delete { display: inline-flex; padding: 0.375rem; border: 0; border-radius: var(--radius-sm); background: transparent; color: var(--color-text-secondary); cursor: pointer; }
      .view-apply:focus-visible, .view-delete:focus-visible { outline: 2px solid var(--color-ring); outline-offset: -2px; }
      .view-empty { padding: 0.375rem 0.5rem; font-size: 0.8125rem; color: var(--color-text-secondary); }
      .view-save { display: flex; gap: 0.375rem; padding-top: 0.375rem; border-top: 1px solid var(--color-border); }
      .view-save .filter { flex: 1; min-width: 0; }
      .col-item { display: flex; align-items: center; gap: 0.5rem; padding: 0.375rem 0.5rem; border-radius: var(--radius-sm); font-size: 0.875rem; cursor: pointer; }
      .col-item:hover { background: var(--color-accent); }
      .col-item input { accent-color: var(--color-primary); }
      tr.filters th { padding: 0.25rem 0.5rem; font-weight: 400; background: var(--color-surface); }
      .filter { width: 100%; box-sizing: border-box; height: 1.875rem; padding: 0 0.5rem; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-background); color: var(--color-text); font: inherit; font-size: 0.8125rem; }
      .filter:focus-visible { outline: 2px solid var(--color-ring); outline-offset: -1px; }
      .nx-grid-search {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        height: 2.25rem;
        width: min(16rem, 100%);
        margin-inline-start: auto;
        padding: 0 0.75rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: var(--color-background);
        color: var(--color-text-secondary);
        transition: border-color var(--transition-duration), box-shadow var(--transition-duration);
      }

      .nx-grid-search:focus-within {
        border-color: var(--color-ring);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-ring) 25%, transparent);
      }

      .nx-grid-search input {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        background: transparent;
        color: var(--color-text);
        font: inherit;
      }

      /* Table */
      .nx-grid-body {
        flex: 1;
        min-height: 0;
        overflow: auto;
      }

      .nx-grid-table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        table-layout: fixed;
      }

      th, td {
        height: 3rem;
        padding: 0 1rem;
        text-align: start;
        border-bottom: 1px solid var(--color-border);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .dense th, .dense td { height: 2.25rem; padding: 0 0.75rem; }
      ${fe}
      .tree-cell { display: flex; align-items: center; gap: 0.25rem; min-width: 0; }
      .tree-value { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .tree-toggle, .tree-gap { flex: none; width: 1.5rem; height: 1.5rem; }
      .tree-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: 0;
        border-radius: var(--radius-sm);
        background: transparent;
        color: inherit;
        cursor: pointer;
      }
      .tree-toggle:hover { background: var(--color-accent); }
      .group-row td { padding: 0; background: var(--color-muted); }
      .group-toggle {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        width: 100%;
        min-height: 2.25rem;
        height: 100%;
        padding: 0 1rem;
        border: 0;
        background: transparent;
        color: var(--color-text);
        font: inherit;
        font-weight: 600;
        text-align: start;
        cursor: pointer;
      }
      .group-toggle:focus-visible { outline: 2px solid var(--color-ring); outline-offset: -2px; }
      .group-chevron { display: inline-flex; }
      .group-count { color: var(--color-text-secondary); font-weight: 400; font-size: 0.8125rem; }
      .summary-row td { background: color-mix(in srgb, var(--color-muted) 50%, var(--color-background)); color: var(--color-text); font-weight: 600; }
      tfoot td {
        position: sticky;
        bottom: 0;
        z-index: 1;
        background: var(--color-muted);
        border-top: 1px solid var(--color-border);
        border-bottom: none;
      }
      tfoot td.pinned { z-index: 3; }
      .skeleton-bar {
        display: block;
        width: 60%;
        height: 0.75rem;
        border-radius: var(--radius-sm);
        background: var(--color-muted);
        animation: nx-grid-pulse 1.4s ease-in-out infinite;
      }
      @keyframes nx-grid-pulse { 50% { opacity: 0.5; } }
      @media (prefers-reduced-motion: reduce) { .skeleton-bar { animation: none; } }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
      }
      td[tabindex]:focus-visible { outline: 2px solid var(--color-ring); outline-offset: -2px; }
      td.editing { padding: 0 0.25rem; overflow: visible; }
      .cell-editing { position: relative; display: block; }
      .cell-editor {
        width: 100%;
        height: 2rem;
        box-sizing: border-box;
        padding: 0 0.5rem;
        border: 1px solid var(--color-ring);
        border-radius: var(--radius-sm);
        background: var(--color-background);
        color: var(--color-text);
        font: inherit;
        outline: none;
      }
      .cell-editor[aria-invalid='true'] { border-color: var(--color-error); }
      .cell-error {
        position: absolute;
        inset-inline-start: 0;
        top: 100%;
        z-index: 4;
        margin-top: 2px;
        padding: 0.125rem 0.5rem;
        border-radius: var(--radius-sm);
        background: var(--color-background);
        box-shadow: var(--shadow-md);
        color: var(--color-error-text);
        font-size: 0.75rem;
        white-space: nowrap;
      }
      th.pinned, td.pinned { position: sticky; inset-inline-start: var(--nx-pin, 0); z-index: 1; background: var(--color-background); }
      th.pinned { z-index: 3; background: var(--color-muted); }
      tr.striped td.pinned { background: color-mix(in srgb, var(--color-muted) 50%, var(--color-background)); }
      tr.hoverable:hover td.pinned, tr.selected td.pinned { background: var(--color-accent); }
      th, td { box-sizing: border-box; }
      th { position: sticky; }
      th:has(.resize-handle) { padding-inline-end: 0.5rem; }
      .resize-handle {
        position: absolute;
        inset-block: 0;
        inset-inline-end: 0;
        width: 0.5rem;
        cursor: col-resize;
        touch-action: none;
      }
      .resize-handle::after {
        content: '';
        position: absolute;
        inset-block: 25%;
        inset-inline-end: 0.125rem;
        width: 2px;
        border-radius: 1px;
        background: var(--color-border);
        transition: background-color var(--transition-duration);
      }
      .resize-handle:hover::after, .resize-handle:focus-visible::after { background: var(--color-ring); }
      .resize-handle:focus-visible { outline: none; }
      th[draggable='true'] { cursor: grab; }
      .virtual td { height: var(--nx-row-h); box-sizing: border-box; }

      th {
        position: sticky;
        top: 0;
        z-index: 1;
        height: 2.5rem;
        background: var(--color-muted);
        color: var(--color-text-secondary);
        font-weight: 500;
        font-size: 0.8125rem;
        user-select: none;
      }

      th.sortable { cursor: pointer; }
      th.sortable:hover, th.sorted { color: var(--color-text); }

      .th {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
      }

      .sort-icon {
        display: inline-flex;
        opacity: 0;
        transition: opacity var(--transition-duration);
      }

      .sort-btn {
        padding: 0;
        border: 0;
        border-radius: var(--radius-sm);
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: inherit;
        cursor: pointer;
      }

      .sort-btn:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--color-background), 0 0 0 4px var(--color-ring);
      }

      th.sortable:hover .sort-icon, .sort-btn:focus-visible .sort-icon { opacity: 0.5; }
      th.sorted .sort-icon { opacity: 1; }

      .align-right { text-align: end; }
      .align-center { text-align: center; }
      .align-right .th { flex-direction: row-reverse; }

      .check {
        width: 3rem;
        padding: 0;
        padding-inline-start: 1rem;
      }

      input[type="checkbox"] {
        width: 1rem;
        height: 1rem;
        margin: 0;
        vertical-align: middle;
        accent-color: var(--color-primary);
        cursor: pointer;
      }

      tbody tr { transition: background-color var(--transition-duration); }
      tbody tr:last-child td { border-bottom: none; }
      tr.striped { background: color-mix(in srgb, var(--color-muted) 50%, transparent); }
      tr.hoverable:hover { background: var(--color-accent); }
      tr.clickable { cursor: pointer; }
      tr.selected { background: var(--color-accent); }
      tr.selected td:first-child { box-shadow: inset 2px 0 0 var(--color-primary); }

      .muted { color: var(--color-text-secondary); }

      .badge {
        display: inline-flex;
        align-items: center;
        height: 1.375rem;
        padding: 0 0.5rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: 500;
        border: 1px solid transparent;
      }

      .tone-neutral { background: var(--color-muted); color: var(--color-text); border-color: var(--color-border); }
      .tone-info { background: color-mix(in srgb, var(--color-info) 14%, transparent); color: var(--color-info-text); }
      .tone-success { background: color-mix(in srgb, var(--color-success) 14%, transparent); color: var(--color-success-text); }
      .tone-warning { background: color-mix(in srgb, var(--color-warning) 16%, transparent); color: var(--color-warning-text); }
      .tone-error { background: color-mix(in srgb, var(--color-error) 14%, transparent); color: var(--color-error-text); }

      .bool { display: inline-flex; font-size: 1rem; }
      .bool.yes { color: var(--color-success); }
      .bool.no { color: var(--color-text-secondary); }

      tr.empty td { height: auto; border-bottom: none; }

      .nx-grid-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        padding: 3rem 1rem;
        color: var(--color-text-secondary);
        white-space: normal;
      }

      .nx-grid-empty svg { width: 1.75rem; height: 1.75rem; opacity: 0.6; }

      /* Footer */
      .nx-grid-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        min-height: 3rem;
        padding-block: 0;
        padding-inline: 1rem 0.75rem;
        border-top: 1px solid var(--color-border);
        color: var(--color-text-secondary);
        font-size: 0.8125rem;
      }

      .nx-grid-footer[hidden] { display: none; }

      .pager {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
      }

      .pager .info { margin-inline-end: 0.5rem; }

      .page-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        padding: 0;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        background: var(--color-background);
        color: var(--color-text);
        cursor: pointer;
      }

      .page-btn:hover:not(:disabled) { background: var(--color-accent); }
      .page-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    `}}class As extends er{}C("nx-grid",er),C("nx-data-table",As),O.initialize();class Uo{events;constructor(){this.events=new Map}on(e,t){return this.events.has(e)||this.events.set(e,new Set),this.events.get(e).add(t),()=>{this.events.get(e).delete(t)}}emit(e,t){this.events.get(e)?.forEach(r=>r(t))}}const Ko=3e4,Xo=6e4;function Ho(n){return`<script type="application/json" id="nx-route-data">${JSON.stringify({path:n.fullPath,data:n.data??null}).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}<\/script>`}class Cs extends Uo{mode;base;routes=[];currentRoute=null;fallback=null;beforeHooks=[];afterHooks=[];navId=0;programmatic=!1;fromHistory=!1;linkOptions;prefetching=new Set;disposers=[];controller=null;loading=!1;cache=new Map;constructor(e={}){super(),this.mode=e.mode||"hash",this.base=this.normalizeBase(e.base||"/"),this.linkOptions={links:e.links??this.mode==="history",prefetch:e.prefetch??"hover"},e.routes&&this.addRoutes(e.routes)}normalizeBase(e){return e?"/"+e.replace(/^\/+|\/+$/g,""):"/"}addRoutes(e){e.forEach(t=>this.addRoute(t))}addRoute(e,t){const r=t?`${t.path}${e.path}`:e.path;if(r==="*"){this.fallback=e;return}const i=[],s=r.replace(/\//g,"\\/").replace(/:(\w+)/g,(a,l)=>(i.push(l),"([^/]+)")).replace(/\*/g,"(.*)"),o=new RegExp(`^${s}$`);this.routes.push({route:{...e,path:r},params:{},regex:o,keys:i}),e.children&&e.children.forEach(a=>this.addRoute(a,e))}start(){const e=()=>{this.fromHistory=!this.programmatic,this.programmatic=!1,this.handleRoute()};this.listen(window,this.mode==="hash"?"hashchange":"popstate",e),this.mode==="history"&&this.linkOptions.links&&this.interceptLinks(),typeof document<"u"&&this.readSeed(),this.handleRoute()}navigate(e,t={}){const r=this.createUrl(e);if(this.mode==="hash"){if(location.hash===r)return;this.programmatic=!0,t.replace?location.replace(r):location.hash=e}else t.replace?history.replaceState(t.state,"",r):history.pushState(t.state,"",r),this.fromHistory=!1,this.handleRoute()}listen(e,t,r){e.addEventListener(t,r),this.disposers.push(()=>e.removeEventListener(t,r))}stop(){this.disposers.forEach(e=>e()),this.disposers=[],this.controller?.abort(),this.navId++}linkTarget(e){if(e.target&&e.target!=="_self"||e.hasAttribute("download")||/\bexternal\b/.test(e.rel)||e.hasAttribute("data-nx-external"))return null;let t;try{t=new URL(e.href,location.href)}catch{return null}if(t.origin!==location.origin)return null;const{pathname:r}=t;return this.base!=="/"&&r!==this.base&&!r.startsWith(this.base+"/")?null:(this.base==="/"?r:r.slice(this.base.length)||"/")+t.search+t.hash}interceptLinks(){const e=t=>t.composedPath().find(r=>r instanceof HTMLAnchorElement&&r.hasAttribute("href"));if(this.listen(document,"click",t=>{if(!(t instanceof MouseEvent)||t.defaultPrevented||t.button!==0||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey)return;const r=e(t),i=r&&this.linkTarget(r);i!=null&&(r.getAttribute("href").startsWith("#")||(t.preventDefault(),this.navigate(i)))}),this.linkOptions.prefetch==="hover"){const t=r=>{const i=e(r),s=i&&this.linkTarget(i);!s||this.prefetching.has(s)||(this.prefetching.add(s),this.prefetch(s).catch(()=>{}).finally(()=>this.prefetching.delete(s)))};this.listen(document,"pointerover",t),this.listen(document,"focusin",t)}}back(){window.history.back()}forward(){window.history.forward()}createUrl(e){return this.mode==="hash"?`#${e}`:this.base==="/"?e:this.base+e}getCurrentPath(){if(this.mode==="hash")return location.hash.slice(1)||"/";const e=location.pathname,t=location.search+location.hash;return this.base==="/"?e+t:(e.startsWith(this.base)?e.slice(this.base.length)||"/":e)+t}parseQuery(e){const t={};return e&&e.split("&").forEach(r=>{const[i,s]=r.split("=");i&&(t[decodeURIComponent(i)]=decodeURIComponent(s||""))}),t}match(e){const t=e.indexOf("#"),r=t>=0?e.slice(t+1):"",i=t>=0?e.slice(0,t):e,s=i.indexOf("?"),o=s>=0?i.slice(0,s):i,a=s>=0?i.slice(s+1):"",l={path:o,params:{},query:this.parseQuery(a),hash:r||"",fullPath:e,matched:[],meta:{}};let d=!1;for(const h of this.routes){const u=h.regex.exec(o);if(u){d=!0,l.matched.push(h.route),h.keys.forEach((m,f)=>{const v=u[f+1];try{l.params[m]=decodeURIComponent(v)}catch{l.params[m]=v}}),Object.assign(l.meta,h.route.meta);break}}return!d&&this.fallback&&l.matched.push(this.fallback),l}async resolve(e,t){const r=this.match(e);return await this.runLoader(r,t??new AbortController().signal),r}async runLoader(e,t,r=!1){const i=e.matched[0];if(!i?.loader)return;const s=this.cache.get(e.fullPath);if(s&&s.expires>Date.now()){e.data=s.data;return}try{e.data=await i.loader({route:e,params:e.params,query:e.query,signal:t});const o=r?i.staleTime||Ko:i.staleTime||0;o>0&&this.cache.set(e.fullPath,{data:e.data,expires:Date.now()+o})}catch(o){if(t.aborted)throw o;e.error=o}}async prefetch(e){const t=this.match(e);await this.runLoader(t,new AbortController().signal,!0)}invalidate(e){e?this.cache.delete(e):this.cache.clear()}async reload(){this.currentRoute&&(this.invalidate(this.currentRoute.fullPath),await this.handleRoute())}isLoading(){return this.loading}seed(e,t){this.cache.set(e,{data:t,expires:Date.now()+Xo})}readSeed(){try{const e=document.getElementById("nx-route-data");if(!e?.textContent)return;const{path:t,data:r}=JSON.parse(e.textContent);typeof t=="string"&&this.seed(t,r)}catch{}}async handleRoute(){const e=++this.navId;this.controller?.abort();const t=this.controller=new AbortController,r=()=>e!==this.navId,i=this.match(this.getCurrentPath());i.history=this.fromHistory,this.fromHistory=!1;const s=this.currentRoute;this.emit("beforeNavigate",{to:i,from:s});for(const o of this.beforeHooks){const a=await o(i,s);if(r()||a===!1)return}for(const o of i.matched)if(o.beforeEnter){const a=await o.beforeEnter(i);if(r()||a===!1)return}if(i.matched[0]?.loader){this.loading=!0,this.emit("loading",{to:i,from:s});try{await this.runLoader(i,t.signal)}catch{}if(r())return;this.loading=!1,this.emit("loaded",{to:i,from:s})}this.currentRoute=i,this.emit("navigate",i);for(const o of this.afterHooks)o(i,s);this.emit("afterNavigate",{to:i,from:s})}beforeEach(e){this.beforeHooks.push(e)}afterEach(e){this.afterHooks.push(e)}getCurrentRoute(){return this.currentRoute}getRouteConfig(e){for(const t of this.routes)if(t.route.path===e)return t.route}isActive(e,t=!0){return this.currentRoute?t?this.currentRoute.path===e:this.currentRoute.path.startsWith(e):!1}link(e,t){let r=e;return t&&Object.entries(t).forEach(([i,s])=>{r=r.replace(`:${i}`,s)}),this.createUrl(r)}}const Wo={name:"light",colors:{primary:"#18181b",primaryDark:"#27272a",primaryForeground:"#fafafa",secondary:"#f4f4f5",secondaryForeground:"#18181b",background:"#ffffff",surface:"#ffffff",muted:"#f4f4f5",accent:"#f4f4f5",text:"#09090b",textSecondary:"#6b6b74",border:"#e4e4e7",ring:"#a1a1aa",error:"#dc2626",success:"#16a34a",warning:"#d97706",info:"#2563eb"}},Yo={name:"dark",colors:{primary:"#fafafa",primaryDark:"#e4e4e7",primaryForeground:"#18181b",secondary:"#27272a",secondaryForeground:"#fafafa",background:"#09090b",surface:"#0f0f11",muted:"#18181b",accent:"#27272a",text:"#fafafa",textSecondary:"#a1a1aa",border:"#27272a",ring:"#71717a",error:"#ef4444",success:"#22c55e",warning:"#f59e0b",info:"#3b82f6"}},Go={name:"midnight",colors:{primary:"#818cf8",primaryDark:"#6366f1",primaryForeground:"#0b1020",secondary:"#1e293b",secondaryForeground:"#f8fafc",background:"#020617",surface:"#0b1224",muted:"#0f172a",accent:"#1e293b",text:"#f8fafc",textSecondary:"#94a3b8",border:"#1e293b",ring:"#818cf8",error:"#fb7185",success:"#4ade80",warning:"#facc15",info:"#38bdf8"}};function tr(n){const e=n.replace("#",""),t=e.length===3?e.split("").map(o=>o+o).join(""):e.slice(0,6),[r,i,s]=[0,2,4].map(o=>parseInt(t.slice(o,o+2),16));return[r,i,s].some(Number.isNaN)?!1:.299*r+.587*i+.114*s<128}class W{static themes=new Map([["light",Wo],["dark",Yo],["midnight",Go]]);static currentTheme="light";static root=document.documentElement;static mediaQuery=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):{matches:!1,addEventListener:()=>{}};static listeners=new Set;static defaultTheme=null;static initialized=!1;static initialize(){if(this.initialized)return;this.initialized=!0;const e=this.saved(),t=this.root.getAttribute("data-theme"),r=this.mediaQuery.matches?"dark":"light",i=[e,t,this.defaultTheme,r].find(s=>s&&this.themes.has(s));this.setTheme(i,{persist:!1}),this.mediaQuery.addEventListener("change",s=>{!this.saved()&&!this.defaultTheme&&this.setTheme(s.matches?"dark":"light",{persist:!1})})}static setDefault(e){this.defaultTheme=e;const t=this.saved();(!t||!this.themes.has(t))&&this.setTheme(e,{persist:!1})}static saved(){try{const t=localStorage.getItem("nx-theme");if(t)return t}catch{}const e=typeof document<"u"?document.cookie.match(/(?:^|; )nx-theme=([^;]+)/):null;return e?decodeURIComponent(e[1]):null}static registerTheme(e){this.themes.set(e.name,e)}static setTheme(e,t={}){const r=this.themes.get(e);if(!r){console.warn(`Theme "${e}" not found`);return}if(this.currentTheme=e,this.applyTheme(r),t.persist!==!1){try{localStorage.setItem("nx-theme",e)}catch{}document.cookie=`nx-theme=${encodeURIComponent(e)}; path=/; max-age=31536000; SameSite=Lax`}this.listeners.forEach(i=>i(e))}static applyTheme(e){this.root.setAttribute("data-theme",e.name),Object.entries(this.variables(e)).forEach(([t,r])=>this.root.style.setProperty(t,r)),this.root.style.colorScheme=tr(e.colors.background)?"dark":"light",this.applyBaseStyles()}static variables(e){const t={};Object.entries(e.colors).forEach(([o,a])=>t[`--color-${this.kebabCase(o)}`]=a);const r=e.spacing??{xs:"0.25rem",sm:"0.5rem",md:"1rem",lg:"1.5rem",xl:"2rem"},i=e.radius??{sm:"0.375rem",md:"0.5rem",lg:"0.75rem",xl:"1rem",full:"9999px"},s=e.shadow??{sm:"0 1px 2px 0 rgb(0 0 0 / 0.05)",md:"0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)",lg:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.08)",xl:"0 20px 25px -5px rgb(0 0 0 / 0.12), 0 8px 10px -6px rgb(0 0 0 / 0.08)"};return Object.entries(r).forEach(([o,a])=>t[`--spacing-${o}`]=a),Object.entries(i).forEach(([o,a])=>t[`--radius-${o}`]=a),Object.entries(s).forEach(([o,a])=>t[`--shadow-${o}`]=a),t["--backdrop-bg"]=`rgb(0 0 0 / ${tr(e.colors.background)?"0.7":"0.5"})`,e.fontFamily&&(t["--font-family"]=e.fontFamily),Object.assign(t,e.customProperties??{}),t}static stylesheet(e={}){const t=(o,a)=>{const l=Object.entries(this.variables(a)).map(([d,h])=>`  ${d}: ${h};`).join(`
`);return`${o} {
  color-scheme: ${tr(a.colors.background)?"dark":"light"};
${l}
}`},r=this.themes.get("light"),i=this.themes.get("dark"),s=["/* nx.js — generated by ThemeManager.stylesheet() */",this.baseStyles(),t(":root:not([data-theme])",r),`@media (prefers-color-scheme: dark) {
${t(":root:not([data-theme])",i)}
}`,...Array.from(this.themes.values()).map(o=>t(`:root[data-theme="${o.name}"]`,o))];if(e.hideUndefined!==!1&&typeof customElements<"u"){const o=this.componentTags();o.length&&s.push(`:is(${o.join(", ")}):not(:defined):not([nx-ssr]) { visibility: hidden; }`)}return s.join(`

`)}static componentTags(){return Array.from(pr).sort()}static applyBaseStyles(){if(document.getElementById("nx-theme-styles"))return;const e=document.createElement("style");e.id="nx-theme-styles",e.textContent=this.baseStyles(),document.head.appendChild(e)}static baseStyles(){return`
      /* Design tokens: component-facing aliases of the theme colors.
         :where() keeps specificity at zero so apps can override anything. */
      :where(:root) {
        --font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        --transition-duration: 150ms;
        --transition-easing: cubic-bezier(0.4, 0, 0.2, 1);

        --color-danger: var(--color-error);

        /* Status colors as *text* (badges, deltas, error messages): pulled toward
           the text color so they keep 4.5:1 contrast on their own tints, in any theme */
        --color-success-text: color-mix(in srgb, var(--color-success) 65%, var(--color-text));
        --color-warning-text: color-mix(in srgb, var(--color-warning) 65%, var(--color-text));
        --color-error-text: color-mix(in srgb, var(--color-error) 65%, var(--color-text));
        --color-info-text: color-mix(in srgb, var(--color-info) 65%, var(--color-text));
        --bg-color: var(--color-background);
        --surface-color: var(--color-surface);
        --border-color: var(--color-border);
        --text-color: var(--color-text);
        --text-color-secondary: var(--color-text-secondary);
        --hover-bg: var(--color-accent);
        --active-bg: var(--color-muted);
        --selected-bg: var(--color-accent);
        --selected-color: var(--color-text);
        --modal-bg: var(--color-surface);
        --modal-shadow: var(--shadow-xl);
        --drawer-bg: var(--color-surface);
        --drawer-shadow: var(--shadow-xl);
        --skeleton-base: var(--color-muted);
        --spinner-color: var(--color-primary);
        --spinner-track-color: var(--color-muted);
        --loader-color: var(--color-primary);
        --progress-color: var(--color-primary);
        --progress-bg: var(--color-muted);
        --nx-grid-border: var(--color-border);
        --nx-grid-header-bg: var(--color-muted);
        --nx-grid-row-hover: var(--color-accent);
        --nx-grid-row-selected: var(--color-accent);
      }

      :where(html, body) {
        margin: 0;
        height: 100%;
      }

      :where(body) {
        font-family: var(--font-family);
        font-size: 14px;
        line-height: 1.5;
        background: var(--color-background);
        color: var(--color-text);
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      /* Scrollbars */
      * {
        scrollbar-width: thin;
        scrollbar-color: var(--color-border) transparent;
      }

      ::-webkit-scrollbar {
        width: 10px;
        height: 10px;
      }

      ::-webkit-scrollbar-track {
        background: transparent;
      }

      ::-webkit-scrollbar-thumb {
        background: var(--color-border);
        border-radius: 9999px;
        border: 2px solid transparent;
        background-clip: content-box;
      }

      ::-webkit-scrollbar-thumb:hover {
        background-color: var(--color-text-secondary);
      }

      ::selection {
        background: color-mix(in srgb, var(--color-info) 30%, transparent);
      }

      :focus-visible {
        outline: 2px solid var(--color-ring);
        outline-offset: 2px;
      }

      ::placeholder {
        color: var(--color-text-secondary);
        opacity: 0.8;
      }

      code, pre {
        font-family: var(--font-mono);
        background: var(--color-muted);
        border-radius: var(--radius-sm);
      }

      code {
        padding: 0.125rem 0.375rem;
        font-size: 0.875em;
      }

      a {
        color: inherit;
        text-underline-offset: 4px;
      }

      /* Responsive helpers (outer styles beat :host, so these always apply) */
      @media (min-width: 769px) {
        .nx-mobile-only { display: none !important; }
      }

      @media (max-width: 768px) {
        .nx-desktop-only { display: none !important; }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          transition-duration: 0.01ms !important;
        }
      }
    `}static get current(){return this.currentTheme}static getCurrentTheme(){return this.themes.get(this.currentTheme)}static getThemes(){return Array.from(this.themes.keys())}static toggle(){const e=this.currentTheme==="light"?"dark":"light";this.setTheme(e)}static cycle(){const e=this.getThemes(),r=(e.indexOf(this.currentTheme)+1)%e.length;this.setTheme(e[r])}static subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}static createTheme(e,t,r={}){const i=this.themes.get(t);if(!i)return console.warn(`Base theme "${t}" not found`),null;const s={...i,name:e,colors:{...i.colors,...r.colors||{}},spacing:i.spacing||r.spacing?{...i.spacing||{},...r.spacing||{}}:void 0,radius:i.radius||r.radius?{...i.radius||{},...r.radius||{}}:void 0,shadow:i.shadow||r.shadow?{...i.shadow||{},...r.shadow||{}}:void 0,fontFamily:r.fontFamily||i.fontFamily,customProperties:{...i.customProperties,...r.customProperties||{}}};return this.registerTheme(s),s}static kebabCase(e){return e.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g,"$1-$2").toLowerCase()}static getCSSVariable(e){return getComputedStyle(this.root).getPropertyValue(e).trim()}static setCSSVariable(e,t){this.root.style.setProperty(e,t)}static exportThemeCSS(e){const t=this.themes.get(e);if(!t)return null;const r=[`/* nx.js Theme: ${t.name} */`];return r.push(`[data-theme="${t.name}"] {`),Object.entries(t.colors).forEach(([i,s])=>{r.push(`  --color-${this.kebabCase(i)}: ${s};`)}),t.spacing&&Object.entries(t.spacing).forEach(([i,s])=>{r.push(`  --spacing-${i}: ${s};`)}),t.radius&&Object.entries(t.radius).forEach(([i,s])=>{r.push(`  --radius-${i}: ${s};`)}),t.shadow&&Object.entries(t.shadow).forEach(([i,s])=>{r.push(`  --shadow-${i}: ${s};`)}),t.customProperties&&Object.entries(t.customProperties).forEach(([i,s])=>{r.push(`  ${i}: ${s};`)}),r.push("}"),r.join(`
`)}}typeof window<"u"&&W.initialize();function bt(n){return Array.from(n.children).filter(e=>!e.matches(yn))}function Es(n,e,t){if(n.localName!==e.localName){t.onMismatch?t.onMismatch(e,n):console.warn(`[nx] hydrate: expected <${n.localName}>, found <${e.localName}> — re-rendering it.`,e),e.replaceWith(n);return}const r=Ct.get(n);if(r?.listeners.forEach(([o,a])=>e.addEventListener(o,a)),r?.ref){const o=r.ref;typeof o=="function"?o(e):o.current=e}if(n[he]&&e[he]){const{items:o,...a}=n.liveConfig();Object.keys(a).length&&e.configure(a),Array.isArray(o)&&Ye.appendItems?.(e,o)}const i=bt(n),s=bt(e);i.forEach((o,a)=>{const l=s[a];l?Es(o,l,t):e.appendChild(o)})}function Ps(n,e=document.body,t={}){const r=typeof n=="function"?n():n,i=r instanceof DocumentFragment?bt(r):r instanceof Element?[r]:[],s=bt(e);i.length!==s.length&&console.warn(`[nx] hydrate: the view has ${i.length} top-level element(s), the container ${s.length}.`),i.forEach((o,a)=>{s[a]?Es(o,s[a],t):e.appendChild(o)})}const $s=n=>n==null||n===""||Array.isArray(n)&&n.length===0,Jo=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,Zo=/^[a-z][a-z0-9+.-]*:\/\/[^\s/$.?#][^\s]*$/i;function zs(n,e){let t=n;for(const r of e.split(".")){if(t==null)return;t=t[r]}return t}function Ms(n,e,t){if(n.convert)return n.convert(e,t);if(e===void 0)return e;if(e===null){if(n.allowNull)return null;switch(n.type){case"int":case"float":case"number":return 0;case"string":return"";case"boolean":return!1;default:return null}}switch(n.type){case"string":return typeof e=="string"?e:String(e);case"int":{const r=Math.trunc(Number(e));return Number.isFinite(r)?r:n.allowNull?null:0}case"float":case"number":{const r=Number(e);return e===""||!Number.isFinite(r)?n.allowNull?null:0:r}case"boolean":return typeof e=="string"?!["false","0","no","off",""].includes(e.trim().toLowerCase()):!!e;case"date":{const r=e instanceof Date?e:new Date(e);return Number.isNaN(r.getTime())?(n.allowNull,null):r}default:return e}}function Qo(n,e,t,r){const i=(a,l)=>se.t(a,l,r);if(typeof n=="function"){const a=n(e,t);return a===!0||a===void 0||a===null?[]:a===!1?[i("validation.invalid")]:Array.isArray(a)?a:[a]}const s=typeof n=="string"?{type:n}:n,o=(a,l)=>[s.message??i(a,l)];if(s.type==="presence")return $s(e)?o("validation.presence"):[];if($s(e))return[];switch(s.type){case"email":return Jo.test(String(e))?[]:o("validation.email");case"url":return Zo.test(String(e))?[]:o("validation.url");case"format":return s.matcher.test(String(e))?[]:o("validation.format");case"inclusion":return s.list.includes(e)?[]:o("validation.inclusion");case"exclusion":return s.list.includes(e)?o("validation.exclusion"):[];case"length":{const a=typeof e=="string"||Array.isArray(e)?e.length:String(e).length;return s.min!==void 0&&a<s.min?o("validation.length.min",{min:s.min}):s.max!==void 0&&a>s.max?o("validation.length.max",{max:s.max}):[]}case"range":{const a=Number(e);return s.min!==void 0&&a<s.min?o("validation.range.min",{min:s.min}):s.max!==void 0&&a>s.max?o("validation.range.max",{max:s.max}):[]}default:return[]}}function Ts(){return typeof document<"u"?se.localeOf(document.documentElement):"en"}class Ns extends lt{data;modified={};phantom;embedded=new Map;related=new Map;constructor(e={}){super();const t=this.constructor;this.data=t.convert(e);for(const i of t.associations)i.name in this.data&&(this.embedded.set(i.name,this.data[i.name]),delete this.data[i.name]);const r=this.data[t.idProperty];this.phantom=r==null||r===""}get id(){return this.data[this.constructor.idProperty]}get dirty(){return Object.keys(this.modified).length>0}get(e){return this.data[e]}isModified(e){return e in this.modified}set(e,t){const r=this.constructor,i=typeof e=="string"?{[e]:t}:{...e},s=[];for(const[o,a]of Object.entries(i)){if(this.serverErrors[o]){const{[o]:h,...u}=this.serverErrors;this.serverErrors=u}const l=r.convertField(o,a,this.data),d=this.data[o];Os(d,l)||(o in this.modified?Os(this.modified[o],l)&&delete this.modified[o]:this.modified[o]=d,this.data[o]=l,s.push(o),this.emit("change",{field:o,value:l,oldValue:d,model:this}))}return s}commit(){this.modified={},this.phantom=!1,this.emit("commit",{model:this})}reject(){for(const[e,t]of Object.entries(this.modified))this.data[e]=t;this.modified={},this.emit("reject",{model:this})}validate(e=Ts()){return this.constructor.validate(this.data,e)}isValid(e){return this.validate(e).valid}copy(e){return new this.constructor({...this.data,[this.constructor.idProperty]:e})}toJSON(){const e={},t=new Map(this.constructor.fields.map(r=>[r.name,r]));for(const[r,i]of Object.entries(this.data))t.get(r)?.persist!==!1&&(e[r]=i instanceof Date?i.toISOString():i);return e}association(e){const t=this.constructor.associations.find(r=>r.name===e);if(!t)throw new Error(`No association "${e}" on this model`);return{...t,target:typeof t.model=="function"&&!("fields"in t.model)?t.model():t.model}}assoc(e){const t=this.association(e);if(t.type==="belongsTo"){if(!this.related.has(e)&&this.embedded.get(e)&&typeof this.embedded.get(e)=="object"){const i=new t.target(this.embedded.get(e));i.phantom=!1,this.related.set(e,i)}return this.related.get(e)}let r=this.related.get(e);if(!r){const i=this.embedded.get(e),s=t.target.proxyConfig;r=new F({model:t.target,data:Array.isArray(i)?i.map(o=>({...o,[t.foreignKey]:this.id??o?.[t.foreignKey]})):void 0,proxy:s&&{...s,extraParams:{...s.extraParams,[t.foreignKey]:this.id}}}),r.on("add",o=>o.records.forEach(a=>{a.data[t.foreignKey]=this.id})),this.related.set(e,r)}return r}async loadAssoc(e){const t=this.association(e);if(t.type==="hasMany"){const s=this.assoc(e);return await s.load(),s}const r=this.data[t.foreignKey];if(r==null||r==="")return;const i=await t.target.load(r);return this.related.set(e,i),i}setAssoc(e,t){const r=this.association(e);if(r.type!=="belongsTo")throw new Error(`"${e}" is a hasMany: add to its store instead`);this.set(r.foreignKey,t?t.id:null),t?this.related.set(e,t):this.related.delete(e)}proxy(){const e=Ds.get(this.constructor);if(!e)throw new Error("This model has no proxy: give defineModel() a `proxy`");return Be({idProperty:this.constructor.idProperty,...e})}serverErrors={};refused(e){throw e&&typeof e=="object"&&"status"in e&&(this.serverErrors={...ct(e).fields}),e}async save(){const e=this.proxy(),t=this.toJSON();let r;try{[r]=this.phantom?await e.create([t]):await e.update([{...t,[this.constructor.idProperty]:this.id}])}catch(i){this.refused(i)}if(this.serverErrors={},r&&typeof r=="object"){const i=this.constructor.convert({...this.data,...r});this.data=i}this.commit();for(const i of this.constructor.associations)i.type==="hasMany"&&this.related.get(i.name)?.each(s=>{s.data[i.foreignKey]!==this.id&&(s.data[i.foreignKey]=this.id)});return this}async erase(){if(!this.phantom){try{await this.proxy().destroy([this.id])}catch(e){this.refused(e)}this.emit("erase",{model:this})}}}const Ds=new WeakMap;function Os(n,e){return n instanceof Date&&e instanceof Date?n.getTime()===e.getTime():n===e||Number.isNaN(n)&&Number.isNaN(e)}function rr(n){const e=n.idProperty||"id",t=n.fields.map(o=>typeof o=="string"?{name:o}:{...o});t.some(o=>o.name===e)||t.unshift({name:e,type:"auto",allowNull:!0});const r=new Map(t.map(o=>[o.name,o])),i=(n.associations??[]).map(o=>({...o,foreignKey:o.foreignKey||(o.type==="hasMany"?`${n.name||"parent"}Id`:`${o.name}Id`)}));class s extends Ns{static idProperty=e;static fields=t;static proxyConfig=n.proxy;static associations=i;static convert(a){const l=a??{},d={...l};for(const h of t){let u=h.mapping?zs(l,h.mapping):l[h.name];if(u===void 0){const m=h.defaultValue;u=typeof m=="function"?m():m}d[h.name]=u===void 0&&!h.convert?void 0:Ms(h,u,l),d[h.name]===void 0&&delete d[h.name]}return d}static convertField(a,l,d={}){const h=r.get(a);return h?Ms(h,l,d):l}static validate(a,l=Ts()){const d={},h=new Set([...t.map(u=>u.name),...Object.keys(n.validators??{})]);for(const u of h){const f=[...r.get(u)?.validators??[],...n.validators?.[u]??[]].flatMap(v=>Qo(v,a?.[u],{data:a},l));f.length&&(d[u]=f)}return{valid:Object.keys(d).length===0,errors:d}}static create(a={}){return new s(a)}static async load(a){if(!n.proxy)throw new Error("This model has no proxy: give defineModel() a `proxy`");const d=await Be({idProperty:e,...n.proxy}).find(a);if(!d)throw new Error(`No record with id ${a}`);const h=new s(d);return h.phantom=!1,h}}n.proxy&&Ds.set(s,n.proxy);for(const o of i){const a=o.name.charAt(0).toUpperCase()+o.name.slice(1),l=(d,h)=>{d in s.prototype||Object.defineProperty(s.prototype,d,{value:h,writable:!0,configurable:!0})};o.type==="hasMany"?l(o.name,function(){return this.assoc(o.name)}):(l(`get${a}`,function(){return this.assoc(o.name)}),l(`set${a}`,function(d){this.setAssoc(o.name,d)}))}return s}class He{id;data;parent=null;children=[];expanded=!1;loaded;loading=!1;leafFlag;constructor(e,t,r,i){this.id=e,this.data=t,this.leafFlag=r,this.loaded=i}get leaf(){return this.leafFlag??(this.children.length===0&&this.loaded)}get depth(){let e=0;for(let t=this.parent;t&&t.parent;t=t.parent)e++;return e}get path(){const e=[];for(let t=this;t&&t.parent;t=t.parent)e.unshift(t.id);return e}isAncestorOf(e){for(let t=e.parent;t;t=t.parent)if(t===this)return!0;return!1}}let ea=0;class Ls extends lt{root=new He("root",{},!1,!0);byId=new Map;config;sorters;filters=[];filterFn=null;matched=null;proxy;constructor(e={}){super(),this.config=e,this.sorters=[...e.sorters??[]],this.proxy=e.proxy?Be(e.proxy):null,e.root&&this.loadData(e.root)}get childrenKey(){return this.config.childrenProperty||"children"}get idKey(){return this.config.idProperty||"id"}make(e,t){const{[this.childrenKey]:r,leaf:i,expanded:s,...o}=e,a=o[this.idKey],l=a==null||a===""?`node-${++ea}`:a;if(this.byId.has(l))throw new Error(`The tree already has a node with id ${String(l)}`);o[this.idKey]=l;const d=Array.isArray(r),h=new He(l,o,i,d||i!==!1||!this.proxy);if(h.parent=t,this.byId.set(l,h),d)for(const u of r)h.children.push(this.make(u,h));return h.expanded=s===!0||this.config.expandAll===!0&&(h.children.length>0||h.leaf===!1),h}loadData(e){this.byId.clear(),this.root=new He("root",{},!1,!0),this.root.expanded=!0;const t=Array.isArray(e)?e:[];for(const r of t)this.root.children.push(this.make(r,this.root));this.sortLevel(this.root,!0),this.refreshFilter(),this.emit("load",{root:this.root}),this.emit("datachanged",{})}getRoot(){return this.root}getNodeById(e){return this.byId.get(e)??this.byId.get(String(e))??this.byId.get(Number(e))??null}getCount(){return this.byId.size}eachNode(e,t=this.root){const r=i=>{for(const s of i.children)if(e(s)===!1||!r(s))return!1;return!0};r(t)}findNodes(e){const t=[];return this.eachNode(r=>{e(r)&&t.push(r)}),t}getVisible(){const e=[],t=r=>{for(const i of r.children)this.matched&&!this.matched.has(i)||(e.push(i),(i.expanded||this.matched&&i.children.some(s=>this.matched.has(s)))&&t(i))};return t(this.root),e}toData(){const e=t=>{const r={...t.data};return t.children.length&&(r[this.childrenKey]=t.children.map(e)),t.expanded&&(r.expanded=!0),t.leaf&&t.children.length===0&&t.loaded&&t.leafFlag!==void 0&&(r.leaf=!0),r};return this.root.children.map(e)}toItems(e={}){const t=i=>String(typeof e.text=="function"?e.text(i):i.data[e.text??"text"]??i.data.name??i.id),r=i=>i.filter(s=>!this.matched||this.matched.has(s)).map(s=>{const o=r(s.children),a=typeof e.icon=="function"?e.icon(s):e.icon?s.data[e.icon]:void 0;return{id:s.id,text:t(s),...a?{icon:a}:{},...s.expanded||this.matched&&o.length?{expanded:!0}:{},...o.length?{children:o}:{},...!s.loaded&&!s.leaf&&s.children.length===0?{lazy:!0}:{},data:s.data}});return r(this.root.children)}async expand(e,t=!1){const r=this.resolve(e);if(!(!r||r===this.root||r.leaf)&&(r.loaded||await this.loadChildren(r),r.expanded||(r.expanded=!0,this.emit("expand",{node:r}),this.emit("datachanged",{})),t))for(const i of r.children)await this.expand(i,!0)}collapse(e,t=!1){const r=this.resolve(e);!r||r===this.root||(r.expanded&&(r.expanded=!1,this.emit("collapse",{node:r}),this.emit("datachanged",{})),t&&r.children.forEach(i=>this.collapse(i,!0)))}async toggle(e){const t=this.resolve(e);t&&await(t.expanded?this.collapse(t):this.expand(t))}async expandAll(){for(const e of[...this.root.children])await this.expand(e,!0)}collapseAll(){this.root.children.forEach(e=>this.collapse(e,!0))}async reveal(e){const t=this.resolve(e);if(t)for(const r of t.path.slice(0,-1))await this.expand(r)}async loadChildren(e){if(!(e.loaded||e.loading)){if(!this.proxy){e.loaded=!0;return}e.loading=!0,this.emit("beforeload",{node:e});try{const t=await this.proxy.read({node:e.id}),r=this.config.proxy?.reader?.rootProperty,i=Array.isArray(t)?t:(r?t?.[r]:t?.data??t?.children)??[];for(const s of Array.isArray(i)?i:[])e.children.push(this.make(s,e));e.loaded=!0,this.sortLevel(e),this.refreshFilter(),this.emit("load",{node:e})}catch(t){throw this.emit("exception",{error:t,operation:"load",node:e}),t}finally{e.loading=!1}}}resolve(e){return e==null?null:e instanceof He?e:this.getNodeById(e)}appendChild(e,t,r){const i=this.resolve(t)??this.root;i.leaf&&i!==this.root&&i.children.length===0&&(i.leafFlag=!1);const s=this.make(e,i),o=r===void 0?i.children.length:Math.max(0,Math.min(r,i.children.length));return i.children.splice(o,0,s),this.sorters.length&&r===void 0&&this.sortLevel(i),this.refreshFilter(),this.emit("add",{node:s,parent:i}),this.emit("datachanged",{}),s}removeNode(e){const t=this.resolve(e);if(!t||t===this.root||!t.parent)return!1;const r=t.parent;return r.children.splice(r.children.indexOf(t),1),this.eachNode(i=>{this.byId.delete(i.id)},t),this.byId.delete(t.id),t.parent=null,this.refreshFilter(),this.emit("remove",{node:t,parent:r}),this.emit("datachanged",{}),!0}moveNode(e,t,r){const i=this.resolve(e),s=this.resolve(t)??this.root;if(!i||i===this.root||!i.parent||s===i||i.isAncestorOf(s))return!1;const o=i.parent;o.children.splice(o.children.indexOf(i),1),i.parent=s;const a=r===void 0?s.children.length:Math.max(0,Math.min(r,s.children.length));return s.children.splice(a,0,i),s!==this.root&&s.leaf&&s.children.length===1&&(s.leafFlag=!1),this.refreshFilter(),this.emit("move",{node:i,from:o,to:s}),this.emit("datachanged",{}),!0}update(e,t){const r=this.resolve(e);if(!r)return;const{[this.idKey]:i,[this.childrenKey]:s,...o}=t;Object.assign(r.data,o),this.refreshFilter(),this.emit("update",{node:r,data:o}),this.emit("datachanged",{})}sortLevel(e,t=!1){if(this.sorters.length){const r=Ti(this.sorters);e.children.sort((i,s)=>r(i.data,s.data))}t&&e.children.forEach(r=>this.sortLevel(r,!0))}sort(e){this.sorters=Array.isArray(e)?[...e]:[e],this.sortLevel(this.root,!0),this.emit("sortchange",{sorters:this.sorters}),this.emit("datachanged",{})}filter(e,t={}){this.filters=[],this.filterFn=null,typeof e=="function"?this.filterFn=e:e&&(this.filters=Array.isArray(e)?[...e]:[e]),this.keepChildren=!!t.keepChildren,this.refreshFilter(),this.emit("filterchange",{filters:this.filters}),this.emit("datachanged",{})}clearFilter(){this.filter()}keepChildren=!1;nodeMatches(e){return this.filterFn?!!this.filterFn(e):this.filters.every(t=>{if(typeof t.filterFn=="function")return!!t.filterFn(e);const r=i=>_t(i,t);return t.property==="*"?Object.values(e.data).some(r):r(e.data[t.property])})}refreshFilter(){if(!this.filterFn&&this.filters.length===0){this.matched=null;return}const e=new Set;this.eachNode(t=>{if(this.nodeMatches(t)){e.add(t);for(let r=t.parent;r&&r!==this.root;r=r.parent)e.add(r);this.keepChildren&&this.eachNode(r=>{e.add(r)},t)}}),this.matched=e}}function Rs(n={}){return new Ls(n)}class Fs extends lt{maps=new Map;created=new Set;erased=new Set;listeners=new Map;map(e){let t=this.maps.get(e);return t||this.maps.set(e,t=new Map),t}classOf(e){return e.constructor}adopt(e){const t=this.classOf(e),r=e.id;if(r!=null&&r!==""){const i=this.map(t).get(String(r));if(i&&i!==e)return i;this.map(t).set(String(r),e)}if(e.phantom&&this.created.add(e),!this.listeners.has(e)){const i=()=>this.emit("change",{model:e});e.on("change",i),this.listeners.set(e,i)}return e}get(e,t){return this.map(e).get(String(t))}create(e,t={}){const r=e.create(t);return this.adopt(r)}async load(e,t){const r=this.get(e,t);if(r)return r;const i=await e.load(t);return this.adopt(i)}erase(e){if(e.phantom){this.forget(e);return}this.erased.add(e),this.emit("change",{model:e})}forget(e){const t=e.id;t!=null&&this.map(this.classOf(e)).delete(String(t)),this.created.delete(e),this.erased.delete(e);const r=this.listeners.get(e);r&&(e.off("change",r),this.listeners.delete(e))}all(){const e=new Set(this.created);return this.maps.forEach(t=>t.forEach(r=>e.add(r))),[...e]}getChanges(){const e=this.all();return{created:e.filter(t=>t.phantom&&!this.erased.has(t)),updated:e.filter(t=>!t.phantom&&t.dirty&&!this.erased.has(t)),erased:[...this.erased]}}hasChanges(){const e=this.getChanges();return e.created.length+e.updated.length+e.erased.length>0}async save(){const{created:e,updated:t,erased:r}=this.getChanges(),i={saved:0,errors:[]};this.emit("beforesave",{created:e,updated:t,erased:r});const s=async(o,a)=>{try{await a(),i.saved++}catch(l){i.errors.push({model:o,error:l})}};for(const o of e)await s(o,async()=>{await o.save(),this.created.delete(o),this.adopt(o)});for(const o of t)await s(o,()=>o.save());for(const o of r)await s(o,async()=>{await o.erase(),this.forget(o)});return this.emit("save",i),i}reject(){for(const e of this.all()){if(this.created.has(e)||e.phantom&&!e.id){this.forget(e);continue}e.dirty&&e.reject()}this.erased.clear(),this.emit("reject",{})}commit(){for(const e of this.all())e.commit();this.created.clear(),this.erased.forEach(e=>this.forget(e)),this.erased.clear()}destroy(){this.listeners.forEach((e,t)=>t.off("change",e)),this.listeners.clear(),this.maps.clear(),this.created.clear(),this.erased.clear(),this.removeAllListeners()}}function Is(){return new Fs}const ta=new Set([502,503,504]),ra=n=>new Promise(e=>setTimeout(e,n));function ia(n,e){return/^[a-z][a-z0-9+.-]*:\/\//i.test(e)||!n?e:`${n.replace(/\/+$/,"")}/${e.replace(/^\/+/,"")}`}class vt{config;stores=new Map;models=new Map;constructor(e={}){this.config=e}async headers(e){const r={...typeof this.config.headers=="function"?await this.config.headers():this.config.headers},i=await this.config.auth?.token();return i&&(r.Authorization=`Bearer ${i}`),{...r,...e}}async request(e,t={}){const r=ia(this.config.baseUrl,e);let i=!1,s=0;for(;;){let o={timeout:this.config.timeout,...t,headers:await this.headers(t.headers)};const a=await this.config.onRequest?.(r,o);a&&(o=a);try{const l=await Ve(r,o);return this.config.onResponse?.(l,r),l}catch(l){const d=l instanceof ye?l:new ye(l?.message??"The request failed");if(d.status===401&&this.config.auth?.refresh&&!i&&(i=!0,await this.config.auth.refresh()!==!1))continue;const h=(o.method??"GET").toUpperCase();if((d.status===0||ta.has(d.status))&&(h==="GET"||d.status===0)&&s<(this.config.retries??0)){await ra((this.config.retryDelay??300)*2**s++);continue}throw this.config.onError?.(d,r),d}}}get(e,t,r={}){return this.request(e,{...r,method:"GET",params:{...r.params,...t}})}post(e,t,r={}){return this.request(e,{...r,method:"POST",body:t})}put(e,t,r={}){return this.request(e,{...r,method:"PUT",body:t})}patch(e,t,r={}){return this.request(e,{...r,method:"PATCH",body:t})}delete(e,t={}){return this.request(e,{...t,method:"DELETE",as:"none"})}resource(e){const t=this.config.resources?.[e];if(!t)throw new Error(`The API has no resource "${e}"`);return t}proxyFor(e){const t=this.resource(e);return{type:"rest",url:t.path,reader:t.reader,idProperty:t.idProperty,extraParams:t.params,request:(r,i)=>this.request(r,i)}}client(e){const t=this.resource(e),r=t.reader;return{list:async i=>{const s=await this.get(t.path,{...t.params,...i}),o=Array.isArray(s)?s:(r?.rootProperty?s?.[r.rootProperty]:s?.data)??[],a=Array.isArray(s)?void 0:s?.[r?.totalProperty??"total"];return{data:Array.isArray(o)?o:[],total:a}},get:i=>this.get(`${t.path.replace(/\/+$/,"")}/${encodeURIComponent(String(i))}`,t.params),create:i=>this.post(t.path,i),update:(i,s)=>this.put(`${t.path.replace(/\/+$/,"")}/${encodeURIComponent(String(i))}`,s),remove:async i=>{await this.delete(`${t.path.replace(/\/+$/,"")}/${encodeURIComponent(String(i))}`)}}}model(e){let t=this.models.get(e);if(!t){const r=this.resource(e);t=rr({name:e.replace(/s$/,""),...r.model,idProperty:r.idProperty??r.model?.idProperty,fields:r.model?.fields??r.fields??[],proxy:this.proxyFor(e)}),this.models.set(e,t)}return t}store(e,t){if(!t&&this.stores.has(e))return this.stores.get(e);const r=this.resource(e),i=r.remote!==!1,s=r.model||r.fields?this.model(e):void 0,o=this.proxyFor(e),a=r.mapParams??this.config.params;if(a){const d=o.request;o.request=(h,u)=>{const m=u.params??{},{page:f,start:v,limit:w,sort:b,filter:x,...A}=m,S=E=>{try{return typeof E=="string"?JSON.parse(E):E??[]}catch{return[]}};return d(h,{...u,params:a({page:Number(f??1),start:Number(v??0),limit:Number(w??25),sort:S(b),filter:S(x),extra:A})})}}const l=new F({model:s,proxy:o,pageSize:r.pageSize,remoteSort:i,remoteFilter:i,...t});return t||(this.stores.set(e,l),F.register(e,l)),l}register(){return Object.fromEntries(Object.keys(this.config.resources??{}).map(e=>[e,this.store(e)]))}}function js(n={}){return new vt(n)}const sa=["get","post","put","patch","delete"],na=["data","items","results","content","records","rows","list"],oa=["total","totalCount","total_count","count","totalElements","total_elements","totalItems"];function U(n,e,t=0){let r=n;for(let s=0;s<20&&r&&typeof r=="object"&&typeof r.$ref=="string";s++){const o=r.$ref;if(!o.startsWith("#/"))return{};r=o.slice(2).split("/").reduce((a,l)=>a?.[l.replace(/~1/g,"/").replace(/~0/g,"~")],e)}if(!r||typeof r!="object")return{};if(t<20&&Array.isArray(r.allOf)){const s={...r};delete s.allOf;for(const o of r.allOf){const a=U(o,e,t+1);s.properties={...s.properties,...a.properties},s.required=[...s.required??[],...a.required??[]];for(const l of Object.keys(a))!(l in s)&&l!=="properties"&&l!=="required"&&(s[l]=a[l])}return s}const i=r.oneOf??r.anyOf;if(t<20&&Array.isArray(i)){const s=i.map(o=>U(o,e,t+1)).find(o=>o.type!=="null");if(s)return{...s,...i.some(o=>U(o,e,t+1).type==="null")?{nullable:!0}:{}}}return r}const Vs=n=>{const t=String(n).replace(/[^A-Za-z0-9]+/g," ").trim().split(" ").filter(Boolean).map((r,i)=>i===0?r.charAt(0).toLowerCase()+r.slice(1):r.charAt(0).toUpperCase()+r.slice(1)).join("");return/^[A-Za-z_]/.test(t)?t:`op${t}`},qs=n=>n.replace(/[^A-Za-z0-9]+(.)?/g,(e,t)=>t?t.toUpperCase():"").replace(/^./,e=>e.toUpperCase());function aa(n){if(Array.isArray(n.servers)&&n.servers[0]?.url){const e=n.servers[0];return String(e.url).replace(/\{(\w+)\}/g,(t,r)=>String(e.variables?.[r]?.default??""))}if(n.swagger&&(n.host||n.basePath)){const e=(n.schemes??["https"])[0];return`${n.host?`${e}://${n.host}`:""}${n.basePath&&n.basePath!=="/"?n.basePath:""}`||void 0}}function ir(n,e){if(!n)return;const t=n["application/json"]??Object.entries(n).find(([r])=>/json/.test(r))?.[1];return t?.schema?U(t.schema,e):void 0}function _s(n,e){const t=n.responses??{},r=t[200]??t[201]??t.default??Object.entries(t).find(([s])=>/^2/.test(s))?.[1],i=U(r,e);return ir(i.content,e)??(i.schema?U(i.schema,e):void 0)}function la(n,e){const t=n.responses??{},r=t[200]??t[201]??Object.entries(t).find(([o])=>/^2/.test(o))?.[1];if(!r)return!1;const i=U(r,e),s=i.content;if(s&&Object.keys(s).length){const o=ir(s,e);return o?o.type==="string"&&!o.enum:Object.keys(s).every(a=>/^text\//.test(a)||/xml/.test(a))}return i.schema?U(i.schema,e).type==="string":!1}function ca(n,e){const t=U(n.requestBody,e);return ir(t.content,e)??(n.parameters??[]).map(r=>U(r,e)).find(r=>r.in==="body")?.schema}function da(n,e){const t=n.properties??{},r=new Set(n.required??[]);return Object.entries(t).map(([i,s])=>{const o=U(s,e),a=Array.isArray(o.type)?o.type:[o.type],l=a.find(u=>u&&u!=="null"),d={name:i};l==="integer"?d.type="int":l==="number"?d.type="float":l==="boolean"?d.type="boolean":l==="string"&&(d.type=o.format==="date"||o.format==="date-time"?"date":"string"),(o.nullable===!0||a.includes("null"))&&(d.allowNull=!0),o.default!==void 0&&(d.defaultValue=o.default),o.readOnly===!0&&(d.persist=!1);const h=[];if(r.has(i)&&o.readOnly!==!0&&h.push("presence"),l==="string"&&((o.minLength!==void 0||o.maxLength!==void 0)&&h.push({type:"length",min:o.minLength,max:o.maxLength}),o.format==="email"?h.push("email"):(o.format==="uri"||o.format==="url")&&h.push("url"),typeof o.pattern=="string"))try{h.push({type:"format",matcher:new RegExp(o.pattern)})}catch{}return(l==="integer"||l==="number")&&(o.minimum!==void 0||o.maximum!==void 0)&&h.push({type:"range",min:o.minimum,max:o.maximum}),Array.isArray(o.enum)&&h.push({type:"inclusion",list:o.enum}),h.length&&(d.validators=h),d})}const Me=(n,e)=>e.find(t=>n.has(t));function ha(n){const e=Me(n,["limit","per_page","perPage","pageSize","page_size","size","take"]),t=Me(n,["page","pageNumber","page_number"]),r=Me(n,["offset","skip","start"]),i=Me(n,["sort","sortBy","sort_by","orderBy","order_by","order"]),s=Me(n,["sortOrder","sort_order","direction","dir","order"]),o=Me(n,["q","query","search","filter"]);if(!(!e&&!t&&!r&&!i&&!o))return a=>{const l={...a.extra};e&&(l[e]=a.limit),t?l[t]=a.page:r&&(l[r]=a.start);const d=a.sort[0];if(i&&d){const h=s&&s!==i;l[i]=h?d.property:d.direction==="DESC"?`-${d.property}`:d.property,h&&(l[s]=d.direction==="DESC"?"desc":"asc")}for(const h of a.filter)h.property==="*"&&o?l[o]=h.value:n.has(h.property)&&(l[h.property]=h.value);return l}}function sr(n){if(!n||typeof n!="object")throw new Error("That is not an OpenAPI document (expected an object)");const e=n;if(!e.openapi&&!e.swagger)throw new Error('That is not an OpenAPI document: it has neither "openapi" nor "swagger"');const t=[],r={},i=new Set;for(const[o,a]of Object.entries(e.paths??{})){if(!a||typeof a!="object")continue;const l=(a.parameters??[]).map(d=>U(d,e));for(const d of sa){const h=a[d];if(!h)continue;const u=[...l,...(h.parameters??[]).map(v=>U(v,e))].filter(v=>["path","query","header","cookie"].includes(v.in)),m=new Map(u.map(v=>[`${v.in}:${v.name}`,v]));let f=h.operationId?Vs(h.operationId):Vs(`${d} ${o.split("/").filter(Boolean).map(v=>v.startsWith("{")?`by ${qs(v.slice(1,-1))}`:qs(v)).join(" ")}`);for(let v=2;i.has(f);v++)f=`${f}${v}`;i.add(f),t.push({name:f,method:d.toUpperCase(),path:o,summary:h.summary,tags:h.tags??[],parameters:[...m.values()].map(v=>({name:v.name,in:v.in,required:v.in==="path"||v.required===!0})),hasBody:!!(h.requestBody||(h.parameters??[]).some(v=>U(v,e).in==="body")),...la(h,e)?{textResponse:!0}:{}}),r[`${d} ${o}`]={...h,parameters:[...m.values()]}}}const s={};for(const[o]of Object.entries(e.paths??{})){const a=r[`get ${o}`];if(!a||/\{[^}]+\}\s*$/.test(o))continue;const l=o.split("/").filter(S=>S&&!S.startsWith("{")).pop();if(!l)continue;let d=l;for(let S=2;s[d];S++)d=`${l}${S}`;const h=_s(a,e);let u,m;if(h?.type==="array")u=U(h.items,e);else if(h?.properties){const S=na.find(E=>U(h.properties[E],e).type==="array")??Object.keys(h.properties).find(E=>U(h.properties[E],e).type==="array");if(S){u=U(U(h.properties[S],e).items,e);const E=oa.find(M=>M in h.properties);m={rootProperty:S,...E?{totalProperty:E}:{}}}}const f=Object.keys(e.paths).find(S=>S.startsWith(`${o.replace(/\/+$/,"")}/{`)&&/^\/\{[^}/]+\}$/.test(S.slice(o.replace(/\/+$/,"").length))),v=f?f.slice(f.lastIndexOf("{")+1,-1):void 0,w=f?r[`get ${f}`]:void 0,b=w&&_s(w,e)||ca(r[`post ${o}`]??{},e)||u,x=b?.properties?da(b,e):void 0,A=v&&b?.properties?.[v]?v:b?.properties?.id?"id":v??"id";s[d]={path:o,...x?.length?{fields:x}:{},...m?{reader:m}:{},idProperty:A,mapParams:ha(new Set((a.parameters??[]).filter(S=>S.in==="query").map(S=>S.name)))}}return{baseUrl:aa(e),operations:t,resources:s}}class Bs extends vt{operations={};operationInfo;document;constructor(e,t={}){const r=sr(e);super({...t,baseUrl:t.baseUrl??r.baseUrl,resources:{...r.resources,...t.resources}}),this.document=e,this.operationInfo=r.operations;for(const i of r.operations)this.operations[i.name]=(s,o)=>this.call(i.name,s,o)}async call(e,t={},r){const i=this.operationInfo.find(h=>h.name===e);if(!i)throw new Error(`The API has no operation "${e}"`);let s=i.path;const o={},a={};for(const h of i.parameters){const u=t[h.name];if(u==null){if(h.required)throw new Error(`${e}: the "${h.name}" ${h.in} parameter is required`);continue}h.in==="path"?s=s.replace(`{${h.name}}`,encodeURIComponent(String(u))):h.in==="query"?o[h.name]=u:h.in==="header"&&(a[h.name]=String(u))}const l=new Set(i.parameters.map(h=>h.name)),d=r!==void 0?r:i.hasBody&&!l.has("body")?t.body:void 0;if(i.textResponse&&i.method!=="DELETE"){const h=await this.request(s,{method:i.method,params:o,body:d,headers:a,as:"text"});if(typeof h=="string"&&/^".*"$/s.test(h.trim()))try{return JSON.parse(h)}catch{}return h}return this.request(s,{method:i.method,params:o,body:d,headers:a,as:i.method==="DELETE"?"none":"json"})}}async function Us(n,e={}){let t=n;if(typeof n=="string"){const r=n.trim();if(r.startsWith("{"))try{t=JSON.parse(r)}catch{throw new Error("That is not valid JSON")}else if(/^(https?:\/\/|\/|\.\/)/.test(r)){try{t=await Ve(r,{headers:typeof e.headers=="object"?e.headers:void 0,timeout:e.timeout})}catch(s){throw new Error(`Could not read the OpenAPI document at ${r}: ${s.message}`)}const i=sr(t).baseUrl;if(!e.baseUrl&&i&&i!=="/"&&!/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(i)){const s=new URL(r,typeof location<"u"?location.href:"http://localhost/");e={...e,baseUrl:(i.startsWith("/")?new URL(i,s):new URL(i.replace(/\/*$/,"/"),s)).href.replace(/\/$/,"")}}}else throw new Error("YAML is not read here: pass the document as JSON (an object, a JSON string, or a URL that serves JSON)")}return new Bs(t,e)}const nr=(n,e)=>{const t=String(n);return e?encodeURI(t).replace(/%5B/g,"[").replace(/%5D/g,"]"):encodeURIComponent(t)};function or(n){const e=[];for(const t of n.matchAll(/\{([^}]+)\}/g))t[1].replace(/^[+#./;?&]/,"").split(",").forEach(r=>e.push(r.replace(/\*$/,"").split(":")[0]));return e}function yt(n,e={}){return n.replace(/\{([^}]+)\}/g,(t,r)=>{const i=/^[+#./;?&]/.test(r)?r[0]:"",s=r.slice(i.length).split(",").map(a=>({name:a.replace(/\*$/,"").split(":")[0],explode:a.endsWith("*")})),o=[];for(const{name:a,explode:l}of s){const d=e[a];if(d==null)continue;const h=Array.isArray(d)?d:[d];i==="?"||i==="&"?l?h.forEach(u=>o.push(`${a}=${nr(u,!1)}`)):o.push(`${a}=${h.map(u=>nr(u,!1)).join(",")}`):o.push(h.map(u=>nr(u,i==="+"||i==="#")).join(","))}if(!o.length)return"";switch(i){case"?":return`?${o.join("&")}`;case"&":return`&${o.join("&")}`;case"/":return`/${o.join("/")}`;case".":return`.${o.join(".")}`;case"#":return`#${o.join(",")}`;default:return o.join(",")}})}class We{data;links;embeddedRaw;client;constructor(e,t){const{_links:r,_embedded:i,...s}=e&&typeof e=="object"&&!Array.isArray(e)?e:{};this.data=s,this.client=t,this.links={};for(const[o,a]of Object.entries(r&&typeof r=="object"?r:{})){const l=(Array.isArray(a)?a:[a]).filter(d=>d&&typeof d.href=="string");l.length&&(this.links[o]=l)}this.embeddedRaw=i&&typeof i=="object"?i:{}}get self(){return this.links.self?.[0]?.href}has(e){return this.link(e)!==void 0}link(e){return this.linksFor(e)[0]}linksFor(e){if(this.links[e])return this.links[e];const t=Object.keys(this.links).find(r=>ar(r)===e);return t?this.links[t]:[]}href(e,t={}){const r=this.link(e);if(!r)throw new Error(`No "${e}" link here. It offers: ${Object.keys(this.links).join(", ")||"no links"}`);return r.templated||/\{[^}]+\}/.test(r.href)?yt(r.href,t):r.href}follow(e,t={}){return this.client.fetch(this.href(e,t))}embedded(e){const t=Object.keys(this.embeddedRaw).find(i=>i===e||ar(i)===e);if(!t)return[];const r=this.embeddedRaw[t];return(Array.isArray(r)?r:[r]).map(i=>new We(i,this.client))}get embeddedNames(){return Object.keys(this.embeddedRaw)}id(e="id"){const t=this.data[e];if(t!=null&&t!=="")return t;const r=this.self?.split("?")[0].split("/").filter(Boolean).pop();return r?decodeURIComponent(r):void 0}}const ar=n=>n.includes(":")&&!/^[a-z][a-z0-9+.-]*:\/\//i.test(n)?n.slice(n.indexOf(":")+1):n,ua=["size","limit","per_page","perPage","pageSize","page_size"],pa=["page","pageNumber","page_number"],Ks=["q","query","search"];class fa extends dt{hrefs=new Map;cfg;constructor(e){super(e),this.cfg=e}get collection(){return yt(this.cfg.href)}variables(e){const t=new Set(or(this.cfg.href)),r={...this.cfg.extraParams},i=pa.find(l=>t.has(l)),s=ua.find(l=>t.has(l));i&&e.page!==void 0&&(r[i]=Number(e.page)-(this.cfg.zeroBasedPages===!1?0:1)),s&&e.limit!==void 0&&(r[s]=e.limit);const o=l=>{try{return typeof l=="string"?JSON.parse(l):l??[]}catch{return[]}},a=o(e.sort);if(t.has("sort")&&a.length){const l=a.map(d=>`${d.property},${d.direction==="DESC"?"desc":"asc"}`);r.sort=l.length===1?l[0]:l}for(const l of o(e.filter)){const d=this.cfg.filterVariables?.(l);if(d){Object.assign(r,d);continue}if(l.property==="*"){const u=Ks.find(m=>t.has(m));u&&(r[u]=l.value);continue}const h=this.cfg.filterMap?.[l.property]??l.property;t.has(h)&&(r[h]=l.value)}return r}record(e){const t=e.id(this.idProperty),r={...e.data};return t!==void 0&&(r[this.idProperty]===void 0||r[this.idProperty]===null)&&(r[this.idProperty]=t),t!==void 0&&e.self&&this.hrefs.set(String(t),e.self),r}async read(e){const t=await this.cfg.client.fetch(yt(this.cfg.href,this.variables(e??{}))),r=t.embedded(this.cfg.rel),i=r.length||t.embeddedNames.includes(this.cfg.rel)?r:t.embeddedNames.length?t.embedded(t.embeddedNames[0]):[],s=t.data.page?.totalElements??t.data.total??t.data.count??t.data.page?.total;return{data:i.map(o=>this.record(o)),total:typeof s=="number"?s:void 0,success:!0}}async create(e){const t=[];for(const r of e)t.push(this.record(await this.cfg.client.send("POST",this.collection,r)));return t}async update(e){const t=[];for(const r of e){const i=String(r[this.idProperty]),s=this.hrefs.get(i)??`${this.collection.replace(/\/+$/,"")}/${encodeURIComponent(i)}`,o=await this.cfg.client.send("PUT",s,r);t.push(Object.keys(o.data).length?this.record(o):r)}return t}async destroy(e){for(const t of e){const r=this.hrefs.get(String(t))??`${this.collection.replace(/\/+$/,"")}/${encodeURIComponent(String(t))}`;await this.cfg.client.send("DELETE",r),this.hrefs.delete(String(t))}}}co("hal",n=>new fa(n));const ma=new Set(["self","curies","profile","describedby","first","last","next","prev","previous","up","search"]);class Xs{api;entry;rootPromise=null;stores=new Map;constructor(e,t={}){this.entry=e,this.api=new vt(t)}async fetch(e){return new We(await this.api.get(e,void 0,{headers:{Accept:"application/hal+json, application/json"}}),this)}async send(e,t,r){const i=await this.api.request(t,{method:e,body:r,headers:{Accept:"application/hal+json, application/json"}});return new We(i,this)}root(){return this.rootPromise??=this.fetch(this.entry).catch(e=>{throw this.rootPromise=null,e})}async resources(){const e=await this.root();return Object.keys(e.links).filter(t=>!ma.has(t)).map(ar)}async follow(e,t={}){let r=await this.root();for(const i of Array.isArray(e)?e:[e])r=await r.follow(i,t);return r}async store(e,t={}){const r=Object.keys(t).length===0;if(r&&this.stores.has(e))return this.stores.get(e);const s=(await this.root()).link(e);if(!s)throw new Error(`The API has no "${e}" link. It offers: ${(await this.resources()).join(", ")}`);const{zeroBasedPages:o,idProperty:a,filterMap:l,filterVariables:d,...h}=t,u=new Set(or(s.href)),m=new F({idProperty:a,proxy:{type:"hal",client:this,rel:e,href:s.href,zeroBasedPages:o,idProperty:a,filterMap:l,filterVariables:d},remoteSort:u.has("sort"),remoteFilter:Ks.some(f=>u.has(f))||Object.values(l??{}).some(f=>u.has(f))||!!d,...h});return r&&this.stores.set(e,m),m}async register(){const e={};for(const t of await this.resources())e[t]=await this.store(t),F.register(t,e[t]);return e}}function Hs(n,e={}){return new Xs(n,e)}const Ws=100;function Te(n,e,t=0){if(n===e)return!0;if(t>20||typeof n!="object"||typeof e!="object"||n===null||e===null)return Number.isNaN(n)&&Number.isNaN(e);if(n instanceof Date||e instanceof Date)return n instanceof Date&&e instanceof Date&&n.getTime()===e.getTime();if(n instanceof F||e instanceof F||Array.isArray(n)!==Array.isArray(e))return!1;const r=Object.keys(n);return r.length!==Object.keys(e).length?!1:r.every(i=>i in e&&Te(n[i],e[i],t+1))}const xt=n=>String(n).split(".").filter(Boolean);function Ys(n,e){return n===e||n.startsWith(e+".")||e.startsWith(n+".")}function wt(n,e=0){if(e>20||n===null||typeof n!="object")return n;if(n instanceof Date)return new Date(n.getTime());if(Array.isArray(n))return n.map(r=>wt(r,e+1));const t=Object.getPrototypeOf(n);return t!==Object.prototype&&t!==null?n:Object.fromEntries(Object.entries(n).map(([r,i])=>[r,wt(i,e+1)]))}class Ne{data;formulas=new Map;computed=new Map;stores=new Map;storeConfigs;subs=new Set;children=new Set;parent;scheduled=!1;inFlush=!1;chain=0;changed=new Set;destroyed=!1;constructor(e={}){this.data=wt(e.data??{}),this.storeConfigs=e.stores??{},this.parent=e.parent??null,this.parent?.children.add(this);for(const[t,r]of Object.entries(e.formulas??{}))this.formulas.set(t,typeof r=="function"?{get:r}:r),this.computed.set(t,{value:void 0,deps:new Set,dirty:!0})}get(e){const[t,...r]=xt(e);if(t===void 0)return;let i;if(this.formulas.has(t))i=this.evaluate(t);else if(Object.hasOwn(this.data,t))i=this.data[t];else if(this.storeConfigs[t]!==void 0)i=this.getStore(t);else return this.parent?this.parent.get(e):void 0;for(const s of r){if(i==null)return;i=i[s]}return i}set(e,t){if(typeof e!="string"){Object.entries(e).forEach(([o,a])=>this.set(o,a));return}const[r,...i]=xt(e);if(r===void 0)return;const s=this.formulas.get(r);if(s){!i.length&&s.set&&s.set(t,(o,a)=>this.set(o,a));return}if(!Object.hasOwn(this.data,r)&&this.parent&&this.parent.has(r)){this.parent.set(e,t);return}if(i.length){let o=this.data,a=r;for(const l of i)(o[a]===null||typeof o[a]!="object")&&(o[a]={}),o=o[a],a=l;if(Te(o[a],t))return;o[a]=t}else{if(Te(this.data[r],t))return;this.data[r]=t}this.touch(e)}has(e){const t=xt(e)[0];return t!==void 0&&(this.formulas.has(t)||Object.hasOwn(this.data,t)||this.storeConfigs[t]!==void 0||(this.parent?.has(t)??!1))}getStore(e){let t=this.stores.get(e);if(!t&&this.storeConfigs[e]!==void 0){const r=this.storeConfigs[e];t=r instanceof F?r:new F(r),this.stores.set(e,t)}return t??this.parent?.getStore(e)}evaluate(e){const t=this.computed.get(e);if(!t.dirty)return t.value;const r=this.formulas.get(e),i=new Set,s=o=>(i.add(o),this.get(o));t.dirty=!1,t.deps=i;try{t.value=r.get(s)}catch(o){t.value=void 0,console.error(`ViewModel formula "${e}" threw:`,o)}return t.deps=i,t.value}bind(e,t,r={}){const i=this.makeSub(e,t);return this.subs.add(i),r.immediate?this.runSub(i):this.schedule(),{destroy:()=>{i.dead=!0,this.subs.delete(i)}}}makeSub(e,t){let r,i,s=!0;if(Array.isArray(e))r=e.map(o=>o.replace(/^!/,"")),s=!1,i=()=>e.map(o=>o.startsWith("!")?!this.get(o.slice(1)):this.get(o));else{const o=String(e),a=/^\{([\w.$]+)\}$/.exec(o),l=/^!\{?([\w.$]+)\}?$/.exec(o),d=[...o.matchAll(/\{([\w.$]+)\}/g)];a?(r=[a[1]],i=()=>this.get(a[1])):l?(r=[l[1]],i=()=>!this.get(l[1])):d.length?(r=d.map(h=>h[1]),i=()=>{if(!r.map(u=>this.get(u)).some(u=>u===void 0))return o.replace(/\{([\w.$]+)\}/g,(u,m)=>{const f=this.get(m);return f===null?"":String(f)})}):(r=[o],i=()=>this.get(o))}return{paths:r,last:[],single:s,run:t,first:!0,dirty:!0,read:i,dead:!1}}runSub(e){if(e.dead)return;e.dirty=!1;const t=e.read();if(Array.isArray(t)&&!e.single?t.every(s=>s===void 0):t===void 0)return;const i=e.last.length?e.last[0]:void 0;if(!(!e.first&&Te(i,t))){e.first=!1,e.last=[wt(t)];try{e.run(t,i)}catch(s){console.error("ViewModel binding threw:",s)}}}touch(e){this.changed.add(e),this.schedule(),this.children.forEach(t=>t.touchFromParent(e))}touchFromParent(e){const t=xt(e)[0];this.formulas.has(t)||Object.hasOwn(this.data,t)||this.touch(e)}schedule(){if(!(this.scheduled||this.destroyed)){if(this.chain=this.inFlush?this.chain+1:0,this.chain>Ws){console.error("ViewModel: bindings keep changing the data they read (a loop?). Stopped."),this.changed.clear(),this.chain=0;return}this.scheduled=!0,queueMicrotask(()=>this.flush())}}flush(){if(this.scheduled=!1,!this.destroyed){this.inFlush=!0;try{for(let e=0;e<Ws;e++){const t=[...this.changed];this.changed.clear();let r=!1;for(const[i,s]of this.computed)if(!s.dirty&&t.some(o=>[...s.deps].some(a=>Ys(o,a)))){s.dirty=!0;const o=s.value,a=this.evaluate(i);Te(o,a)||(this.changed.add(i),r=!0,this.children.forEach(l=>l.touchFromParent(i)))}if(this.subs.forEach(i=>{(i.dirty||t.some(s=>i.paths.some(o=>Ys(s,o))))&&this.runSub(i)}),!r){this.changed.size&&this.schedule();return}}console.error("ViewModel: formulas keep changing each other (a loop?). Stopped."),this.changed.clear()}finally{this.inFlush=!1}}}destroy(){this.destroyed=!0,this.subs.clear(),this.parent?.children.delete(this),this.children.forEach(e=>e.destroy()),this.children.clear(),this.stores.clear()}createChild(e={}){return new Ne({...e,parent:this})}bindElement(e,t){const r=[],i=[];for(const[s,o]of Object.entries(t)){const a=ga(s);if(a){const h=o.replace(/^\{|\}$/g,""),u=m=>this.set(h,a.read(m,e));e.addEventListener(a.event,u),i.push(()=>e.removeEventListener(a.event,u));continue}const l=h=>va(e,s,h);if(r.push(this.bind(o,l)),(s==="value"||s==="checked")&&/^\{?[\w.$]+\}?$/.test(o)&&!o.startsWith("!")){const h=o.replace(/^\{|\}$/g,""),u=()=>this.set(h,s==="checked"?!!e.checked:e.value);["input","change"].forEach(m=>e.addEventListener(m,u)),i.push(()=>["input","change"].forEach(m=>e.removeEventListener(m,u)))}}return{destroy:()=>{r.forEach(s=>s.destroy()),i.forEach(s=>s())}}}bindAll(e){const t=[],r=[e instanceof Element?e:null,...Array.from(e.querySelectorAll("*"))].filter(i=>!!i);for(const i of r){const s={};for(const o of Array.from(i.attributes)){const a=/^bind-(.+)$/.exec(o.name);if(!a)continue;const l=a[1].replace(/^class-/,"class:").replace(/^attr-/,"attr:").replace(/^event-/,"event:");s[l]=o.value}Object.keys(s).length&&t.push(this.bindElement(i,s))}return{destroy:()=>t.forEach(i=>i.destroy())}}}function ga(n){return n==="selection"?{event:"selection-change",read:(e,t)=>e.detail?.selected??t.getSelected?.()??[]}:n==="selected"?{event:"selection-change",read:(e,t)=>(e.detail?.selected??t.getSelected?.()??[])[0]??null}:n.startsWith("event:")?{event:n.slice(6),read:e=>e.detail}:null}const ba=new Set(["hidden","disabled","readonly","required","checked","selected","open"]);function va(n,e,t){if(e==="store"){n.setStore?.(t);return}if(e==="text"){n.textContent=t==null?"":String(t);return}if(e.startsWith("class:")){n.classList.toggle(e.slice(6),!!t);return}if(e.startsWith("attr:")){const r=e.slice(5);t==null||t===!1?n.removeAttribute(r):n.setAttribute(r,t===!0?"":String(t));return}if(ba.has(e)&&e!=="checked"){n.toggleAttribute(e,!!t);return}n[e]!==t&&(n[e]=t===void 0?"":t)}function Gs(n={}){return new Ne(n)}const ya=new Set(["focus","blur","mouseenter","mouseleave","load","error","scroll","toggle"]);class Js{root;viewModel;ownsModel=!1;cleanups=[];constructor(e){this.root=e.root,e.viewModel instanceof Ne?this.viewModel=e.viewModel:e.viewModel?(this.viewModel=new Ne(e.viewModel),this.ownsModel=!0):this.viewModel=null;const t=new Map;for(const[r,i]of Object.entries(e.control??{}))for(const[s,o]of Object.entries(i))t.has(s)||t.set(s,[]),t.get(s).push([r,Array.isArray(o)?o:[o]]);for(const[r,i]of t){const s=a=>this.dispatch(a,i),o=ya.has(r);this.root.addEventListener(r,s,o),this.cleanups.push(()=>this.root.removeEventListener(r,s,o))}if(this.viewModel&&e.bind!==!1){const r=this.viewModel.bindAll(this.root);this.cleanups.push(()=>r.destroy())}}dispatch(e,t){const r=(e.composedPath?.()??[]).filter(s=>s instanceof Element),i=r.slice(0,r.indexOf(this.root)===-1?r.length:r.indexOf(this.root)+1);for(const[s,o]of t){let a;try{a=i.find(l=>l.matches(s))}catch{continue}if(a)for(const l of o)try{l(e,a,this)}catch(d){console.error(d)}}}lookup(e){const t=`[reference="${CSS?.escape?CSS.escape(e):e.replace(/["\\]/g,"\\$&")}"]`;return this.root.matches(t)?this.root:this.root.querySelector(t)}query(e){return Array.from(this.root.querySelectorAll(e))}destroy(){this.cleanups.forEach(e=>e()),this.cleanups=[],this.ownsModel&&this.viewModel?.destroy()}}function Zs(n){return new Js(n)}class re extends EventTarget{static instance=null;config={};container=null;router=null;scrollPositions=new Map;stores=new Map;viewport=null;ready=!1;constructor(){super()}static create(e){return re.instance?(console.warn("[nx] Application already exists. Returning existing instance."),re.instance):(re.instance=new re,re.instance.configure(e),re.instance)}static get current(){return re.instance}configure(e){if(this.config=e,e.theme&&W.setDefault(e.theme),e.title&&(document.title=e.title),e.plugins?.forEach(t=>t.install(this)),Object.entries(e.stores??{}).forEach(([t,r])=>{const i=r instanceof F?r:new F(r);F.register(t,i),this.stores.set(t,i)}),e.router){const t=Array.isArray(e.router)?{routes:e.router}:e.router;this.router=new Cs(t),this.router.on("navigate",i=>this.handleRouteChange(i)),this.router.on("beforeNavigate",({from:i})=>{const s=this.container?.querySelector("nx-outlet, [data-outlet]");i&&s&&this.scrollPositions.set(i.fullPath,s.scrollTop)});const r=()=>this.container?.querySelector("nx-outlet, [data-outlet]");this.router.on("loading",()=>r()?.setAttribute("aria-busy","true")),this.router.on("loaded",()=>r()?.removeAttribute("aria-busy"))}}launch(){if(this.ready)return console.warn("[nx] Application already launched"),this;if(document.readyState==="loading")return document.addEventListener("DOMContentLoaded",()=>this.launch(),{once:!0}),this;if(this.container=Qs(this.config.el)??null,!this.container)throw new Error(`[nx] Application container "${this.config.el}" not found`);return this.createViewport(),this.stores.forEach((e,t)=>{const r=this.config.stores?.[t];r&&!(r instanceof F)&&r.autoLoad&&!r.data&&e.load().catch(i=>console.error(`[nx] Store "${t}" failed to load`,i))}),this.container.addEventListener("select",e=>{const t=e.detail?.node?.route;t&&this.router&&this.navigate(t)}),this.router?.start(),this.ready=!0,this.dispatchEvent(new CustomEvent("ready")),this.config.ready?.(this),this}createViewport(){const e=this.config.layout??{type:"border",items:this.config.items??[]},t=document.createElement("nx-viewport");t.setAttribute("layout",e.type==="viewport"?"border":e.type??"border"),O.appendItems(t,e.items??[]),this.container.replaceChildren(t),this.viewport=t}async handleRouteChange(e){this.dispatchEvent(new CustomEvent("route",{detail:e}));const t=e.matched[e.matched.length-1];if(!t)return;if(t.title&&(document.title=this.config.title?`${t.title} · ${this.config.title}`:t.title),this.container?.querySelectorAll("nx-tree").forEach(i=>{const s=a=>{for(const l of a??[]){if(l.route===e.path)return l;const d=s(l.children);if(d)return d}return null},o=s(i.getState?.("data")??[]);o&&i.select(o.id??o.text)}),t.layout){this.config.layout=t.layout,this.createViewport();return}const r=this.container?.querySelector("nx-outlet, [data-outlet]");if(!(!r||t.view===void 0))try{const i=e.error!==void 0,s=i?t.errorView??xa:t.view,o=typeof s=="function"?await s(i?e.error:e,e):s;if(this.router?.getCurrentRoute()!==e)return;const a=O.build(o),l=()=>{r.replaceChildren(...a?[a]:[]),this.restoreScroll(r,e)},d=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;this.config.viewTransitions&&!d&&typeof document.startViewTransition=="function"?await document.startViewTransition(l).updateCallbackDone:l()}catch(i){console.error(`[nx] Failed to render route "${e.path}"`,i)}}restoreScroll(e,t){const r=this.scrollPositions.get(t.fullPath);if(t.history&&r!==void 0){e.scrollTop=r;return}const i=t.hash?e.querySelector(`[id="${t.hash.replace(/["\\]/g,"")}"]`):null;i?e.scrollTop+=i.getBoundingClientRect().top-e.getBoundingClientRect().top:e.scrollTop=0}getStore(e){return this.stores.get(e)??F.lookup(e)}getRouter(){return this.router}getViewport(){return this.viewport}toggleRegion(e="west",t){this.viewport?.toggleRegion?.(e,t)}navigate(e,t){this.router?.navigate(e,t)}notify(e,t="info"){Vt(e,{type:t})}modal(e){return Se(e)}getTheme(){return W.current}setTheme(e){W.setTheme(e),this.dispatchEvent(new CustomEvent("themechange",{detail:e}))}}const xa=n=>{const e=document.createElement("div");return e.setAttribute("role","alert"),e.style.padding="1rem",e.textContent=`Something went wrong: ${n instanceof Error?n.message:String(n)}`,e};class wa extends HTMLElement{connectedCallback(){this.style.display=this.style.display||"block",this.style.minHeight="0",this.style.overflow=this.style.overflow||"auto"}}customElements.get("nx-outlet")||customElements.define("nx-outlet",wa),O.alias("outlet","nx-outlet");function Qs(n){return n?typeof n=="string"?document.querySelector(n):n:document.body}function lr(n){return n&&typeof n=="object"&&!Array.isArray(n)}const en={version:"0.1.0",app(n){return re.create(n).launch()},application:n=>re.create(n),create(n,e={}){return typeof n=="string"?O.create(n,e):O.build(n)},render(n,e){const t=Qs(e);if(!t)throw new Error(`[nx] render target "${e}" not found`);const r=(Array.isArray(n)?n:[n]).map(i=>O.build(i)).filter(i=>!!i);return t.append(...r),r},get(n){return document.getElementById(n)},register(n,e){O.register(n,e)},define(n,e){const t=class extends P{static get observedAttributes(){return e.observedAttributes||[]}constructor(){super(),this.attachShadow({mode:"open"})}initializeState(){e.initializeState?.call(this)}render(){return e.render?.call(this)??"<slot></slot>"}styles(){return e.styles?.call(this)??":host { display: block; }"}initialize(){super.initialize(),e.initialize?.call(this)}afterRender(){e.afterRender?.call(this)}},r=["observedAttributes","initializeState","render","styles","initialize","afterRender"];return Object.entries(e).forEach(([i,s])=>{typeof s=="function"&&!r.includes(i)&&(t.prototype[i]=s)}),O.register(n,t),t},get current(){return re.current},store(n,e){return typeof n=="string"?e?F.register(n,new F(e)):F.lookup(n):new F(n)},model:rr,treeStore:Rs,api:js,openapi:Us,hal:Hs,session:Is,viewModel:Gs,controller:Zs,ajax:Ve,state:Cr,format:pt,task:is,stopTasks:ss,menu:je,toast:Vt,alert:Qr,confirm:ei,prompt:ti,dialog:Se,hydrate:Ps,command:nt,theme:{set:n=>W.setTheme(n),get:()=>W.current,toggle:()=>W.toggle(),list:()=>W.getThemes(),register:W.registerTheme.bind(W),extend:W.createTheme.bind(W),onChange:W.subscribe.bind(W)},i18n:se,icons:k,utils:{merge:function n(e,...t){if(!t.length)return e;const r=t.shift();if(lr(e)&&lr(r))for(const i in r)lr(r[i])?(e[i]||Object.assign(e,{[i]:{}}),n(e[i],r[i])):Object.assign(e,{[i]:r[i]});return n(e,...t)},id:(n="nx")=>`${n}-${Math.random().toString(36).slice(2,11)}`,debounce:ts,throttle:rs,formatDate:(n,e="YYYY-MM-DD")=>{const t=typeof n=="string"?new Date(n):n;return e.replace("YYYY",String(t.getFullYear())).replace("MM",String(t.getMonth()+1).padStart(2,"0")).replace("DD",String(t.getDate()).padStart(2,"0"))}}};window.NX=en;const ka=n=>c("nx-button",{...n}),Sa=n=>c("nx-badge",{...n}),Aa=n=>c("nx-pagination",{...n}),Ca=n=>c("nx-splitter",{...n}),Ea=n=>c("nx-chat",{...n}),Pa=n=>c("nx-stepper",{...n}),$a=n=>c("nx-step",{...n}),za=n=>c("nx-avatar",{...n}),Ma=n=>c("nx-alert",{...n}),Ta=n=>c("nx-command",{...n}),Na=n=>c("nx-spinner",{...n}),Da=n=>c("nx-skeleton",{...n}),Oa=n=>c("nx-calendar",{...n}),La=n=>c("nx-timeline",{...n}),Ra=n=>c("nx-timeline-item",{...n}),Fa=n=>c("nx-chart",{...n}),Ia=n=>c("nx-progress",{...n}),ja=n=>c("nx-container",{...n}),Va=n=>c("nx-container",{layout:"hbox",...n}),qa=n=>c("nx-container",{layout:"vbox",...n}),_a=n=>c("nx-container",{layout:"grid",...n}),Ba=n=>c("nx-container",{layout:"stack",...n}),Ua=n=>c("nx-container",{layout:"cluster",...n}),Ka=n=>c("nx-container",{layout:"sidebar",...n}),Xa=n=>c("nx-container",{layout:"switcher",...n}),Ha=n=>c("nx-container",{layout:"center",...n}),Wa=n=>c("nx-container",{layout:"card",...n}),Ya=n=>c("nx-spacer",{...n}),Ga=n=>c("nx-separator",{...n}),Ja=n=>c("nx-divider",{...n}),Za=n=>c("nx-panel",{...n}),Qa=n=>c("nx-toolbar",{...n}),el=n=>c("nx-viewport",{...n}),tl=n=>c("nx-outlet",{...n}),rl=n=>c("nx-card",{...n}),il=({children:n,...e})=>c("div",{slot:"footer",style:"display: contents",...e,children:n}),sl=({children:n,...e})=>c("div",{slot:"header-actions",style:"display: flex; gap: 0.25rem",...e,children:n}),nl=n=>c("nx-tabs",{...n}),ol=n=>c("nx-tab",{...n}),al=n=>c("nx-tree",{...n}),ll=n=>c("nx-stat",{...n}),cl=n=>c("nx-page-header",{...n}),dl=n=>c("nx-empty",{...n}),hl=n=>c("nx-descriptions",{...n}),ul=n=>c("nx-notifications",{...n}),pl=n=>c("nx-code-editor",{...n}),fl=n=>c("nx-property-grid",{...n}),ml=n=>c("nx-nav",{...n}),gl=n=>c("nx-list",{...n}),bl=n=>c("nx-menu",{...n}),vl=n=>c("nx-menubar",{...n}),yl=n=>c("nx-breadcrumb",{...n}),xl=n=>c("nx-accordion",{...n}),wl=n=>c("nx-accordion-item",{...n}),kl=n=>c("nx-drawer",{...n}),Sl=({children:n,...e})=>c("div",{slot:"footer",style:"display: contents",...e,children:n}),tn=n=>c("nx-grid",{...n}),Al=tn,Cl=n=>c("nx-form",{...n}),El=n=>c("nx-input",{...n}),Pl=n=>c("nx-textarea",{...n}),$l=n=>c("nx-select",{...n}),zl=n=>c("nx-checkbox",{...n}),Ml=n=>c("nx-switch",{...n}),Tl=n=>c("nx-radio-group",{...n}),Nl=n=>c("nx-combobox",{...n}),Dl=n=>c("nx-otp-input",{...n}),Ol=n=>c("nx-rating",{...n}),Ll=n=>c("nx-slider",{...n}),Rl=n=>c("nx-file-upload",{...n}),Fl=n=>c("nx-tag-input",{...n}),Il=n=>c("nx-datepicker",{...n}),jl=n=>c("nx-dialog",{...n}),Vl=n=>c("nx-tooltip",{...n}),ql=n=>c("nx-popover",{...n}),_l=({children:n})=>{const e=(Array.isArray(n)?n:[n]).filter(r=>r instanceof Element);e.forEach(r=>r.slot="trigger");const t=document.createDocumentFragment();return t.append(...e),t},Bl=({children:n,...e})=>c("div",{slot:"footer",style:"display: contents",...e,children:n}),Ul=({when:n,children:e,fallback:t})=>{const r=document.createDocumentFragment(),i=n?e:t;return(Array.isArray(i)?i:[i]).forEach(s=>{s instanceof Node?r.append(s):s!=null&&s!==!1&&s!==!0&&r.append(String(s))}),r};async function*rn(n,e){if(!n.body){yield await n.text();return}const t=n.body.getReader(),r=new TextDecoder,i=()=>t.cancel().catch(()=>{});e?.addEventListener("abort",i,{once:!0});try{for(;;){const{done:o,value:a}=await t.read();if(o)break;const l=r.decode(a,{stream:!0});l&&(yield l)}const s=r.decode();s&&(yield s)}finally{e?.removeEventListener("abort",i),t.releaseLock?.()}}async function*Kl(n,e,t={}){let r="";const i=o=>{let a="message",l;const d=[];for(const u of o.split(`
`)){if(!u||u.startsWith(":"))continue;const m=u.indexOf(":"),f=m<0?u:u.slice(0,m),v=m<0?"":u.slice(m+1),w=v.replace(/^ /,"");f==="event"?a=w:f==="data"?d.push(v):f==="id"&&(l=w)}if(!d.length)return null;const h=t.springRawMessage&&a==="message"?d:d.map(u=>u.replace(/^ /,""));return{event:a,data:h.join(`
`),id:l}};for await(const o of rn(n,e)){r+=o.replace(/\r\n?/g,`
`);let a;for(;(a=r.indexOf(`

`))>=0;){const l=i(r.slice(0,a));r=r.slice(a+2),l&&(yield l)}}const s=i(r);s&&(yield s)}const sn=1048576,nn=16384,Xl=32767,Hl=/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g,on=n=>n.replace(Hl,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function kt(n){let e="";for(let t=n+1;t>0;t=Math.floor((t-1)/26))e=String.fromCharCode(65+(t-1)%26)+e;return e}const Wl=(n="Sheet1")=>n.replace(/[\][:*?/\\]/g," ").replace(/^'+|'+$/g,"").trim().slice(0,31)||"Sheet1",cr={header:1,date:2,dateTime:3},Yl=n=>n.getTime()/864e5+25569;function an(n,e,t){const r=t?` s="${t}"`:"";if(e==null||e==="")return t?`<c r="${n}"${r}/>`:"";if(typeof e=="number")return Number.isFinite(e)?`<c r="${n}"${r}><v>${e}</v></c>`:"";if(typeof e=="boolean")return`<c r="${n}" t="b"${r}><v>${e?1:0}</v></c>`;if(e instanceof Date){if(Number.isNaN(e.getTime()))return"";const i=e.getTime()%864e5!==0;return`<c r="${n}" s="${i?cr.dateTime:cr.date}"><v>${Yl(e)}</v></c>`}return`<c r="${n}" t="inlineStr"${r}><is><t xml:space="preserve">${on(String(e).slice(0,Xl))}</t></is></c>`}const Gl=n=>n instanceof Date?19:n==null?0:String(n).length;function Jl(n){const{headers:e,rows:t}=n;if(e.length>nn)throw new RangeError(`Excel sheets hold at most ${nn} columns`);if(t.length+1>sn)throw new RangeError(`Excel sheets hold at most ${sn.toLocaleString("en-US")} rows`);const r=e.map((o,a)=>{if(n.widths?.[a])return n.widths[a];const l=t.slice(0,200).reduce((d,h)=>Math.max(d,Gl(h[a])),o.length);return Math.min(50,Math.max(8,l+2))}),i=[`<row r="1">${e.map((o,a)=>an(`${kt(a)}1`,o,cr.header)).join("")}</row>`,...t.map((o,a)=>{const l=a+2;return`<row r="${l}">${e.map((d,h)=>an(`${kt(h)}${l}`,o[h])).join("")}</row>`})].join(""),s=`${kt(Math.max(0,e.length-1))}${t.length+1}`;return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${r.map((o,a)=>`<col min="${a+1}" max="${a+1}" width="${o}" customWidth="1"/>`).join("")}</cols><sheetData>${i}</sheetData>`+(e.length?`<autoFilter ref="A1:${s}"/>`:"")+"</worksheet>"}const Zl='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="yyyy\\-mm\\-dd"/><numFmt numFmtId="165" formatCode="yyyy\\-mm\\-dd\\ hh:mm:ss"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',Ql=(()=>{const n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function ln(n){let e=4294967295;for(let t=0;t<n.length;t++)e=Ql[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}const cn=20513,dn=0;function hn(n){const e=new TextEncoder,t=[],r=[];let i=0;const s=(u,m)=>{const f=new Uint8Array(u);return m(new DataView(f.buffer)),f};for(const{name:u,data:m}of n){const f=e.encode(u),v=ln(m),w=s(30,b=>{b.setUint32(0,67324752,!0),b.setUint16(4,20,!0),b.setUint16(6,2048,!0),b.setUint16(8,0,!0),b.setUint16(10,dn,!0),b.setUint16(12,cn,!0),b.setUint32(14,v,!0),b.setUint32(18,m.length,!0),b.setUint32(22,m.length,!0),b.setUint16(26,f.length,!0)});t.push(w,f,m),r.push(s(46,b=>{b.setUint32(0,33639248,!0),b.setUint16(4,20,!0),b.setUint16(6,20,!0),b.setUint16(8,2048,!0),b.setUint16(10,0,!0),b.setUint16(12,dn,!0),b.setUint16(14,cn,!0),b.setUint32(16,v,!0),b.setUint32(20,m.length,!0),b.setUint32(24,m.length,!0),b.setUint16(28,f.length,!0),b.setUint32(42,i,!0)}),f),i+=w.length+f.length+m.length}const o=r.reduce((u,m)=>u+m.length,0),a=s(22,u=>{u.setUint32(0,101010256,!0),u.setUint16(8,n.length,!0),u.setUint16(10,n.length,!0),u.setUint32(12,o,!0),u.setUint32(16,i,!0)}),l=[...t,...r,a],d=new Uint8Array(l.reduce((u,m)=>u+m.length,0));let h=0;for(const u of l)d.set(u,h),h+=u.length;return d}function ec(n){const e=new TextEncoder,t=Wl(n.name),r=s=>e.encode(s),i='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';return hn([{name:"[Content_Types].xml",data:r(`${i}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`)},{name:"_rels/.rels",data:r(`${i}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`)},{name:"xl/workbook.xml",data:r(`${i}<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${on(t)}" sheetId="1" r:id="rId1"/></sheets></workbook>`)},{name:"xl/_rels/workbook.xml.rels",data:r(`${i}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`)},{name:"xl/styles.xml",data:r(Zl)},{name:"xl/worksheets/sheet1.xml",data:r(Jl(n))}])}const tc=Object.freeze(Object.defineProperty({__proto__:null,columnName:kt,crc32:ln,createXlsx:ec,zip:hn},Symbol.toStringTag,{value:"Module"}));p.Accordion=xl,p.AccordionItem=wl,p.AjaxError=ye,p.Alert=Ma,p.Api=vt,p.Avatar=za,p.Badge=Sa,p.BaseComponent=P,p.Box=ja,p.Breadcrumb=yl,p.Button=ka,p.Calendar=Oa,p.Card=rl,p.CardActions=sl,p.CardFooter=il,p.CardLayout=Wa,p.Center=Ha,p.Chart=Fa,p.Chat=Ea,p.Checkbox=zl,p.Cluster=Ua,p.CodeEditor=pl,p.Combobox=Nl,p.Command=Ta,p.ComponentRegistry=O,p.Controller=Js,p.DIRECTION_CSS=Ge,p.DataGrid=tn,p.DataTable=Al,p.DatePicker=Il,p.Descriptions=hl,p.Dialog=jl,p.DialogFooter=Bl,p.Divider=Ja,p.Drawer=kl,p.DrawerFooter=Sl,p.Empty=dl,p.FileUpload=Rl,p.Form=Cl,p.Format=pt,p.Fragment=xe,p.Grid=_a,p.HStack=Va,p.HalClient=Xs,p.HalResource=We,p.HttpProxy=$i,p.Icons=k,p.Input=El,p.List=gl,p.LocalStorageProxy=zi,p.MIRROR_CSS=fe,p.MemoryProxy=qt,p.Menu=bl,p.MenuBar=vl,p.Model=Ns,p.NX=en,p.NXAccordion=Mr,p.NXAccordionItem=Tr,p.NXAlert=li,p.NXApplication=re,p.NXAvatar=ai,p.NXBadge=Nr,p.NXBreadcrumb=Dr,p.NXButton=_r,p.NXCalendar=ki,p.NXCard=Wr,p.NXChart=vi,p.NXChat=Hr,p.NXCheckbox=ft,p.NXCodeEditor=Qi,p.NXCombobox=gs,p.NXCommand=di,p.NXContainer=yr,p.NXDataTable=As,p.NXDatePicker=Ss,p.NXDescriptions=cs,p.NXDialog=Zr,p.NXDivider=kr,p.NXDrawer=Yr,p.NXEmpty=ls,p.NXField=B,p.NXFileUpload=ws,p.NXForm=hs,p.NXGrid=er,p.NXInput=us,p.NXList=Ni,p.NXLoader=Gr,p.NXMenu=Rr,p.NXMenuBar=Jr,p.NXMenuPopup=Lr,p.NXModal=Rt,p.NXNav=es,p.NXNotifications=ns,p.NXOtpInput=ys,p.NXPageHeader=as,p.NXPagination=ii,p.NXPanel=Ar,p.NXPopover=ni,p.NXProgress=hi,p.NXPropertyGrid=Li,p.NXRadioGroup=ms,p.NXRating=vs,p.NXRegion=zr,p.NXSelect=fs,p.NXSeparator=wr,p.NXSkeleton=pi,p.NXSlider=bs,p.NXSpacer=xr,p.NXSpinner=fi,p.NXSplitter=Pr,p.NXStat=os,p.NXStepper=mi,p.NXSwitch=ds,p.NXTab=Si,p.NXTabPanel=jt,p.NXTabs=Ai,p.NXTagInput=ks,p.NXTextField=mt,p.NXTextarea=ps,p.NXTimeline=yi,p.NXToast=Ci,p.NXToolbar=Ei,p.NXTooltip=qr,p.NXTree=ve,p.NXViewport=$r,p.Nav=ml,p.Notifications=ul,p.OpenApiClient=Bs,p.OtpInput=Dl,p.Outlet=tl,p.PageHeader=cl,p.Pagination=Aa,p.Panel=Za,p.Popover=ql,p.PopoverTrigger=_l,p.Progress=Ia,p.PropertyGrid=fl,p.Proxy=dt,p.RadioGroup=Tl,p.Rating=Ol,p.Router=Cs,p.Select=$l,p.Separator=Ga,p.Session=Fs,p.Show=Ul,p.Sidebar=Ka,p.Skeleton=Da,p.Slider=Ll,p.Spacer=Ya,p.Spinner=Na,p.Splitter=Ca,p.Stack=Ba,p.Stat=ll,p.StateProvider=tt,p.Step=$a,p.Stepper=Pa,p.Store=F,p.Switch=Ml,p.Switcher=Xa,p.Tab=ol,p.Tabs=nl,p.TagInput=Fl,p.Textarea=Pl,p.ThemeManager=W,p.Timeline=La,p.TimelineItem=Ra,p.Toolbar=Qa,p.Tooltip=Vl,p.Tree=al,p.TreeStore=Ls,p.TreeStoreNode=He,p.VStack=qa,p.ViewModel=Ne,p.Viewport=el,p.acceptsFile=xs,p.ajax=Ve,p.alert=Qr,p.cn=Je,p.codeLanguageForFile=Gi,p.command=nt,p.commandScore=ci,p.confirm=ei,p.createApi=js,p.createController=Zs,p.createHal=Hs,p.createProxy=Be,p.createSession=Is,p.createStore=uo,p.createTreeStore=Rs,p.createViewModel=Gs,p.debounce=ts,p.define=C,p.defineModel=rr,p.dialog=Se,p.escapeHTML=ur,p.eventName=Oe,p.expandTemplate=yt,p.findCodeLanguage=Yt,p.h=Cn,p.hydrate=Ps,p.i18n=se,p.icon=Nn,p.initials=oi,p.inlineStep=G,p.isRtl=St,p.jsx=c,p.jsxs=g,p.listCodeLanguages=Yi,p.niceScale=bi,p.openApiClient=Us,p.pageItems=ri,p.parseApiError=ct,p.parseISODate=X,p.parseSize=Zt,p.pathGet=zs,p.place=oe,p.prompt=ti,p.readOpenApi=sr,p.readSSE=Kl,p.readText=rn,p.registerCodeEngine=po,p.registerCodeEngineLoader=fo,p.registerCodeLanguage=Wi,p.renderMarkdown=st,p.resolveCodeLanguage=Ke,p.routeDataScript=Ho,p.safeHref=Br,p.sameData=Te,p.showMenu=je,p.startTask=is,p.state=Cr,p.stopAllTasks=ss,p.templateVariables=or,p.throttle=rs,p.toKebab=ne,p.toast=Vt,p.tokenizeCode=Ji,p.variants=ee,Object.defineProperty(p,Symbol.toStringTag,{value:"Module"})});
