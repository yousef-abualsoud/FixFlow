const express = require('express');
const store = require('../data/store');
const { requireLogin } = require('../middleware/auth');
const router = express.Router();

// The dashboard is only visible to logged-in users.
router.get('/', requireLogin, (req, res) => {
    const user = req.session.user;
    const allTickets = store.listTickets();
    const myTickets = allTickets.filter(ticket => ticket.submittedBy === user.id);

    res.render('dashboard', {
        title: 'Dashboard',
        stats: {
            total: allTickets.length,
            open: allTickets.filter(ticket => ticket.status === 'Open').length,
            mine: myTickets.length
        },
        recent: myTickets.slice(0, 5),
        lastVisited: req.cookies.lastVisited || ''
    });
});

module.exports = router;
