// Middleware that protects routes which require a logged-in user.
function requireLogin(req, res, next) {
    if (!req.session.user) {
        return res.redirect('/login?loginRequired=1');
    }
    next();
}

// Middleware that keeps logged-in users away from login/register pages.
function requireGuest(req, res, next) {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }
    next();
}

module.exports = { requireLogin, requireGuest };
