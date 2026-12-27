// Temporary in-memory data store for Phase 2 (no database yet).
// Phase 3 replaces this module with Mongoose models backed by MongoDB.

// Sample tickets: three per category, each with a different status
// (Open, In Progress, Resolved) so search and filters can be demonstrated.
const tickets = [
    // Plumbing
    {
        id: 1,
        title: 'Water Leak',
        category: 'Plumbing',
        location: 'Building A',
        unitNumber: 12,
        description: 'Water leaking from the kitchen pipe under the sink.',
        urgency: 'High',
        status: 'Open',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-20T09:00:00Z')
    },
    {
        id: 2,
        title: 'Blocked Drain',
        category: 'Plumbing',
        location: 'Building B',
        unitNumber: 7,
        description: 'Kitchen sink drains very slowly and backs up.',
        urgency: 'Medium',
        status: 'In Progress',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-21T10:15:00Z')
    },
    {
        id: 3,
        title: 'Broken Tap',
        category: 'Plumbing',
        location: 'Building C',
        unitNumber: 3,
        description: 'Bathroom tap is dripping constantly and wasting water.',
        urgency: 'Low',
        status: 'Resolved',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-22T14:15:00Z')
    },

    // Electrical
    {
        id: 4,
        title: 'Faulty Power Outlet',
        category: 'Electrical',
        location: 'Building A',
        unitNumber: 5,
        description: 'Living room power outlet sparks when a plug is inserted.',
        urgency: 'High',
        status: 'Open',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-23T08:30:00Z')
    },
    {
        id: 5,
        title: 'Hallway Lights Out',
        category: 'Electrical',
        location: 'Building B',
        unitNumber: 7,
        description: 'Lights are not working in the second-floor hallway.',
        urgency: 'Medium',
        status: 'In Progress',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-24T11:30:00Z')
    },
    {
        id: 6,
        title: 'Flickering Light Switch',
        category: 'Electrical',
        location: 'Building C',
        unitNumber: 9,
        description: 'Bedroom light switch flickers and buzzes when switched on.',
        urgency: 'Low',
        status: 'Resolved',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-25T16:45:00Z')
    },

    // Heating
    {
        id: 7,
        title: 'Broken Heater',
        category: 'Heating',
        location: 'Building C',
        unitNumber: 3,
        description: 'The heater is not working and the room stays cold.',
        urgency: 'High',
        status: 'Open',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-26T09:20:00Z')
    },
    {
        id: 8,
        title: 'Noisy Boiler',
        category: 'Heating',
        location: 'Building A',
        unitNumber: 8,
        description: 'Boiler makes a loud knocking sound during the night.',
        urgency: 'Medium',
        status: 'In Progress',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-27T13:10:00Z')
    },
    {
        id: 9,
        title: 'Thermostat Malfunction',
        category: 'Heating',
        location: 'Building B',
        unitNumber: 2,
        description: 'Thermostat display is blank and the heating stays off.',
        urgency: 'Low',
        status: 'Resolved',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-28T15:00:00Z')
    },

    // Elevator
    {
        id: 10,
        title: 'Elevator Out of Service',
        category: 'Elevator',
        location: 'Building A',
        unitNumber: 1,
        description: 'The elevator stops between the first and second floors.',
        urgency: 'High',
        status: 'Open',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-29T08:45:00Z')
    },
    {
        id: 11,
        title: 'Elevator Door Stuck',
        category: 'Elevator',
        location: 'Building B',
        unitNumber: 1,
        description: 'Elevator doors stay open and will not close.',
        urgency: 'Medium',
        status: 'In Progress',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-11-30T12:05:00Z')
    },
    {
        id: 12,
        title: 'Elevator Alarm Beeping',
        category: 'Elevator',
        location: 'Building C',
        unitNumber: 1,
        description: 'Elevator alarm beeps continuously even when the cabin is empty.',
        urgency: 'Low',
        status: 'Resolved',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-12-01T17:30:00Z')
    },

    // Other
    {
        id: 13,
        title: 'Broken Window',
        category: 'Other',
        location: 'Building D',
        unitNumber: 4,
        description: 'Stairwell window is cracked and lets in cold air.',
        urgency: 'Medium',
        status: 'Open',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-12-02T09:40:00Z')
    },
    {
        id: 14,
        title: 'Loose Handrail',
        category: 'Other',
        location: 'Building A',
        unitNumber: 6,
        description: 'Stairwell handrail is loose near the second floor.',
        urgency: 'Medium',
        status: 'In Progress',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-12-03T11:20:00Z')
    },
    {
        id: 15,
        title: 'Broken Mailbox',
        category: 'Other',
        location: 'Building C',
        unitNumber: 11,
        description: 'Mailbox door is hanging off its hinge and will not lock.',
        urgency: 'Low',
        status: 'Resolved',
        submittedBy: null,
        submittedByName: 'Sample resident',
        createdAt: new Date('2026-12-04T14:55:00Z')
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
