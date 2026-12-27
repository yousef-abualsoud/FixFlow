const express = require('express');
const router = express.Router();

const themes = ['light', 'dark'];

function currentTheme(req) {
    return req.cookies.theme === 'dark' ? 'dark' : 'light';
}

// Show the cookie preference page.
router.get('/', (req, res) => {
    res.render('preferences', {
        title: 'Preferences',
        themes,
        currentTheme: currentTheme(req),
        lastVisited: req.cookies.lastVisited || ''
    });
});

// Save the theme preference in a cookie.
router.post('/', (req, res) => {
    const theme = req.body.theme;

    if (!themes.includes(theme)) {
        return res.status(400).render('preferences', {
            title: 'Preferences',
            themes,
            currentTheme: currentTheme(req),
            lastVisited: req.cookies.lastVisited || '',
            error: 'Please choose a valid theme.'
        });
    }

    res.cookie('theme', theme, {
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
        httpOnly: true,
        sameSite: 'lax'
    });
    req.session.flash = { type: 'success', text: 'Theme preference saved.' };
    res.redirect('/preferences');
});

module.exports = router;
