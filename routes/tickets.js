const express = require('express');
const { body, validationResult } = require('express-validator');
const store = require('../data/store');
const { requireLogin } = require('../middleware/auth');
const router = express.Router();

const options = {
    categories: ['Plumbing', 'Electrical', 'Heating', 'Elevator', 'Other'],
    urgencies: ['Low', 'Medium', 'High'],
    statuses: ['Open', 'In Progress', 'Resolved']
};

const ticketRules = [
    body('title')
        .isString().withMessage('Title is required.')
        .bail()
        .trim()
        .isLength({ min: 3, max: 100 })
        .withMessage('Title must be between 3 and 100 characters.'),

    body('category')
        .isIn(options.categories)
        .withMessage('Please choose a valid category.'),

    body('location')
        .isString().withMessage('Location is required.')
        .bail()
        .trim()
        .isLength({ min: 2, max: 120 })
        .withMessage('Location must be between 2 and 120 characters.'),

    body('unitNumber')
        .isInt({ min: 1, max: 9999 })
        .withMessage('Unit number must be a whole number between 1 and 9999.')
        .toInt(),

    body('description')
        .isString().withMessage('Description is required.')
        .bail()
        .trim()
        .isLength({ min: 10, max: 1000 })
        .withMessage('Description must be between 10 and 1000 characters.'),

    body('urgency')
        .isIn(options.urgencies)
        .withMessage('Please choose a valid urgency.'),

    body('status')
        .isIn(options.statuses)
        .withMessage('Please choose a valid status.')
];

function fields(body) {
    return {
        title: typeof body.title === 'string' ? body.title.trim() : '',
        category: body.category,
        location: typeof body.location === 'string' ? body.location.trim() : '',
        unitNumber: Number(body.unitNumber),
        description: typeof body.description === 'string' ? body.description.trim() : '',
        urgency: body.urgency,
        status: body.status
    };
}

function parseId(value) {
    if (!/^\d+$/.test(value)) return null;
    const id = Number(value);
    return id > 0 ? id : null;
}

function form(res, ticket, action, errors = {}, status = 200) {
    return res.status(status).render('ticket-form', {
        title: ticket.id ? 'Edit Ticket' : 'New Ticket',
        ticket, action, errors, ...options
    });
}

function notFound(res) {
    return res.status(404).render('error404', { title: 'Ticket Not Found' });
}

function forbidden(req, res) {
    req.session.flash = { type: 'danger', text: 'You can only edit or delete tickets that you submitted.' };
    return res.redirect('/tickets');
}

function isOwner(ticket, user) {
    return Boolean(user) && ticket.submittedBy === user.id;
}

router.get('/', (req, res) => {
    res.render('tickets', { title: 'Maintenance Tickets', tickets: store.listTickets() });
});

router.get('/new', requireLogin, (req, res) => {
    form(res, { urgency: 'Medium', status: 'Open' }, '/tickets');
});

router.get('/mine', requireLogin, (req, res) => {
    const tickets = store.listTickets().filter(ticket => ticket.submittedBy === req.session.user.id);
    res.render('my-submissions', { title: 'My Submissions', tickets });
});

router.get('/search', (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const category = typeof req.query.category === 'string' ? req.query.category : '';
    const status = typeof req.query.status === 'string' ? req.query.status : '';

    let results = store.listTickets();
    if (q) {
        const needle = q.toLowerCase();
        results = results.filter(ticket =>
            ticket.title.toLowerCase().includes(needle) ||
            ticket.description.toLowerCase().includes(needle) ||
            ticket.location.toLowerCase().includes(needle)
        );
    }
    if (options.categories.includes(category)) {
        results = results.filter(ticket => ticket.category === category);
    }
    if (options.statuses.includes(status)) {
        results = results.filter(ticket => ticket.status === status);
    }

    res.render('ticket-search', {
        title: 'Search Tickets',
        query: { q, category, status },
        results,
        ...options
    });
});

router.post('/', requireLogin, ticketRules, (req, res) => {
    const errors = validationResult(req).mapped();
    if (Object.keys(errors).length) {
        return form(res, req.body, '/tickets', errors, 400);
    }
    const created = store.createTicket({
        ...fields(req.body),
        submittedBy: req.session.user.id,
        submittedByName: req.session.user.name
    });
    req.session.flash = { type: 'success', text: 'Ticket created successfully.' };
    res.redirect('/tickets/' + created.id);
});

router.get('/:id/edit', requireLogin, (req, res) => {
    const id = parseId(req.params.id);
    const ticket = id && store.getTicket(id);
    if (!ticket) return notFound(res);
    if (!isOwner(ticket, req.session.user)) return forbidden(req, res);
    form(res, ticket, '/tickets/' + ticket.id + '/edit');
});

router.post('/:id/edit', requireLogin, ticketRules, (req, res) => {
    const id = parseId(req.params.id);
    const ticket = id && store.getTicket(id);
    if (!ticket) return notFound(res);
    if (!isOwner(ticket, req.session.user)) return forbidden(req, res);
    const errors = validationResult(req).mapped();
    if (Object.keys(errors).length) {
        return form(res, { ...req.body, id: ticket.id }, '/tickets/' + ticket.id + '/edit', errors, 400);
    }
    store.updateTicket(ticket.id, fields(req.body));
    req.session.flash = { type: 'success', text: 'Ticket updated successfully.' };
    res.redirect('/tickets/' + ticket.id);
});

router.post('/:id/delete', requireLogin, (req, res) => {
    const id = parseId(req.params.id);
    const ticket = id && store.getTicket(id);
    if (!ticket) return notFound(res);
    if (!isOwner(ticket, req.session.user)) return forbidden(req, res);
    store.deleteTicket(ticket.id);
    req.session.flash = { type: 'success', text: 'Ticket deleted successfully.' };
    res.redirect('/tickets');
});

router.get('/:id', (req, res) => {
    const id = parseId(req.params.id);
    const ticket = id && store.getTicket(id);
    if (!ticket) return notFound(res);
    res.render('ticket-detail', { title: 'Ticket Details', ticket });
});

module.exports = router;
