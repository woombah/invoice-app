@include extensions/controllers/groovy/invoice.groovy

def renderPage(req, res, chain, sec) {
    if (!(req.method in ['GET', 'HEAD'])) {
        res.setHeader('Allow', 'GET, HEAD')
        res.sendError(405)
        return null
    }
    res.setHeader('Cache-Control', 'no-store')
    show(req, res, sec)
}
