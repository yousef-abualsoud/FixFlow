const mongoose = require('mongoose');

const categories = ['Plumbing', 'Electrical', 'Heating', 'Elevator', 'Other'];
const urgencies = ['Low', 'Medium', 'High'];
const statuses = ['Open', 'In Progress', 'Resolved'];

const ticketSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true, maxlength: 100 },
    category: { type: String, required: true, enum: categories },
    location: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    urgency: { type: String, required: true, enum: urgencies, default: 'Medium' },
    status: { type: String, required: true, enum: statuses, default: 'Open' }
}, { timestamps: true });

module.exports = mongoose.model('Ticket', ticketSchema);
