// Middleware that protects routes which require a logged-in user.
function requireLogin(req, res, next) {
    if (!req.session.user) {
        return res.redirect('/login?loginRequired=1');
    }
    next();
}

module.exports = { requireLogin };
