const express = require('express');
const store = require('../data/store');
const { requireLogin } = require('../middleware/auth');
const router = express.Router();

const options = {
    categories: ['Plumbing', 'Electrical', 'Heating', 'Elevator', 'Other'],
    urgencies: ['Low', 'Medium', 'High'],
    statuses: ['Open', 'In Progress', 'Resolved']
};

function fields(body) {
    return {
        title: typeof body.title === 'string' ? body.title.trim() : '',
        category: body.category,
        location: typeof body.location === 'string' ? body.location.trim() : '',
        description: typeof body.description === 'string' ? body.description.trim() : '',
        urgency: body.urgency,
        status: body.status
    };
}

function validate(ticket) {
    const errors = [];
    if (!ticket.title) {
        errors.push('Title is required.');
    } else if (ticket.title.length > 100) {
        errors.push('Title must be 100 characters or fewer.');
    }
    if (!options.categories.includes(ticket.category)) {
        errors.push('Please choose a valid category.');
    }
    if (!ticket.location) {
        errors.push('Location is required.');
    } else if (ticket.location.length > 120) {
        errors.push('Location must be 120 characters or fewer.');
    }
    if (!ticket.description) {
        errors.push('Description is required.');
    } else if (ticket.description.length > 1000) {
        errors.push('Description must be 1000 characters or fewer.');
    }
    if (!options.urgencies.includes(ticket.urgency)) {
        errors.push('Please choose a valid urgency.');
    }
    if (!options.statuses.includes(ticket.status)) {
        errors.push('Please choose a valid status.');
    }
    return errors;
}

function parseId(value) {
    if (!/^\d+$/.test(value)) return null;
    const id = Number(value);
    return id > 0 ? id : null;
}

function form(res, ticket, action, error = '', status = 200) {
    return res.status(status).render('ticket-form', {
        title: ticket.id ? 'Edit Ticket' : 'New Ticket',
        ticket, action, error, ...options
    });
}

function notFound(res) {
    return res.status(404).render('error404', { title: 'Ticket Not Found' });
}

function forbidden(res) {
    return res.status(403).render('error', {
        title: 'Not Allowed',
        message: 'You can only edit or delete tickets that you submitted.'
    });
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

router.post('/', requireLogin, (req, res) => {
    const ticket = fields(req.body);
    const errors = validate(ticket);
    if (errors.length) {
        return form(res, ticket, '/tickets', errors.join(' '), 400);
    }
    const created = store.createTicket({
        ...ticket,
        submittedBy: req.session.user.id,
        submittedByName: req.session.user.name
    });
    res.redirect('/tickets/' + created.id);
});

router.get('/:id/edit', requireLogin, (req, res) => {
    const id = parseId(req.params.id);
    const ticket = id && store.getTicket(id);
    if (!ticket) return notFound(res);
    if (!isOwner(ticket, req.session.user)) return forbidden(res);
    form(res, ticket, '/tickets/' + ticket.id + '/edit');
});

router.post('/:id/edit', requireLogin, (req, res) => {
    const id = parseId(req.params.id);
    const ticket = id && store.getTicket(id);
    if (!ticket) return notFound(res);
    if (!isOwner(ticket, req.session.user)) return forbidden(res);
    const updated = fields(req.body);
    const errors = validate(updated);
    if (errors.length) {
        return form(res, { ...updated, id: ticket.id }, '/tickets/' + ticket.id + '/edit', errors.join(' '), 400);
    }
    store.updateTicket(ticket.id, updated);
    res.redirect('/tickets/' + ticket.id);
});

router.post('/:id/delete', requireLogin, (req, res) => {
    const id = parseId(req.params.id);
    const ticket = id && store.getTicket(id);
    if (!ticket) return notFound(res);
    if (!isOwner(ticket, req.session.user)) return forbidden(res);
    store.deleteTicket(ticket.id);
    res.redirect('/tickets');
});

router.get('/:id', (req, res) => {
    const id = parseId(req.params.id);
    const ticket = id && store.getTicket(id);
    if (!ticket) return notFound(res);
    res.render('ticket-detail', { title: 'Ticket Details', ticket });
});

module.exports = router;
