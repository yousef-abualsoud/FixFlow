// Temporary in-memory data store for Phase 2 (no database yet).
// Phase 3 replaces this module with Mongoose models backed by MongoDB.

const tickets = [
    {
        id: 1,
        title: 'Water Leak',
        category: 'Plumbing',
        location: 'Building A',
        unitNumber: 12,
        description: 'Water leaking from the kitchen pipe.',
        urgency: 'High',
        status: 'Open',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-20T09:00:00Z')
    },
    {
        id: 2,
        title: 'Electrical Problem',
        category: 'Electrical',
        location: 'Building B',
        unitNumber: 7,
        description: 'Lights are not working in the hallway.',
        urgency: 'Medium',
        status: 'In Progress',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-21T11:30:00Z')
    },
    {
        id: 3,
        title: 'Broken Heater',
        category: 'Heating',
        location: 'Building C',
        unitNumber: 3,
        description: 'The heater is not working.',
        urgency: 'Low',
        status: 'Resolved',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-22T14:15:00Z')
    },
    {
        id: 4,
        title: 'Elevator Out of Service',
        category: 'Elevator',
        location: 'Building A',
        unitNumber: 1,
        description: 'The elevator stops between the first and second floors.',
        urgency: 'High',
        status: 'Open',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-23T08:45:00Z')
    }
];

let nextTicketId = tickets.length + 1;

function listTickets() {
    return [...tickets].sort((a, b) => b.createdAt - a.createdAt);
}

function getTicket(id) {
    return tickets.find(ticket => ticket.id === id) || null;
}

function createTicket(data) {
    const ticket = { ...data, id: nextTicketId++, createdAt: new Date() };
    tickets.push(ticket);
    return ticket;
}

function updateTicket(id, data) {
    const ticket = getTicket(id);
    if (!ticket) return null;
    Object.assign(ticket, data);
    return ticket;
}

function deleteTicket(id) {
    const index = tickets.findIndex(ticket => ticket.id === id);
    if (index === -1) return false;
    tickets.splice(index, 1);
    return true;
}

module.exports = {
    listTickets,
    getTicket,
    createTicket,
    updateTicket,
    deleteTicket
};
