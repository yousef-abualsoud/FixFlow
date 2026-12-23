const express = require('express');
const mongoose = require('mongoose');
const Ticket = require('../models/Ticket');
const router = express.Router();

const options = {
    categories: ['Plumbing', 'Electrical', 'Heating', 'Elevator', 'Other'],
    urgencies: ['Low', 'Medium', 'High'],
    statuses: ['Open', 'In Progress', 'Resolved']
};

function fields(body) {
    return {
        title: body.title,
        category: body.category,
        location: body.location,
        description: body.description,
        urgency: body.urgency,
        status: body.status
    };
}

function form(res, ticket, action, error = '', status = 200) {
    return res.status(status).render('ticket-form', {
        title: ticket._id ? 'Edit Ticket' : 'New Ticket',
        ticket, action, error, ...options
    });
}

function notFound(res) {
    return res.status(404).render('error404', { title: 'Ticket Not Found' });
}

router.use((req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).render('error', {
            title: 'Database Unavailable',
            message: 'Connect MongoDB and restart the application.'
        });
    }
    next();
});

router.get('/', async (req, res, next) => {
    try {
        const tickets = await Ticket.find().sort({ createdAt: -1 });
        res.render('tickets', { title: 'Maintenance Tickets', tickets });
    } catch (error) { next(error); }
});

router.get('/new', (req, res) => {
    form(res, { urgency: 'Medium', status: 'Open' }, '/tickets');
});

router.post('/', async (req, res, next) => {
    const ticket = fields(req.body);
    try {
        const created = await Ticket.create(ticket);
        res.redirect('/tickets/' + created._id);
    } catch (error) {
        if (error.name === 'ValidationError') {
            return form(res, ticket, '/tickets', 'Please check the required fields.', 400);
        }
        next(error);
    }
});

router.get('/:id/edit', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) return notFound(res);
        form(res, ticket, '/tickets/' + ticket._id + '/edit');
    } catch (error) { next(error); }
});

router.post('/:id/edit', async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
    const ticket = fields(req.body);
    try {
        const updated = await Ticket.findById(req.params.id);
        if (!updated) return notFound(res);
        updated.set(ticket);
        await updated.save();
        res.redirect('/tickets/' + updated._id);
    } catch (error) {
        if (error.name === 'ValidationError') {
            return form(res, { ...ticket, _id: req.params.id }, '/tickets/' + req.params.id + '/edit', 'Please check the required fields.', 400);
        }
        next(error);
    }
});

router.post('/:id/delete', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
        const deleted = await Ticket.findByIdAndDelete(req.params.id);
        if (!deleted) return notFound(res);
        res.redirect('/tickets');
    } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) return notFound(res);
        res.render('ticket-detail', { title: 'Ticket Details', ticket });
    } catch (error) { next(error); }
});

module.exports = router;
