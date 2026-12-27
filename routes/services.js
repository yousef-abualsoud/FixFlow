const express = require('express');
const router = express.Router();

// Each service maps to a ticket category used by /tickets/search?category=...
const services = [
    {
        name: 'Plumbing',
        category: 'Plumbing',
        description: 'Report leaking pipes, blocked drains, or broken taps.'
    },
    {
        name: 'Electrical Repairs',
        category: 'Electrical',
        description: 'Report faulty lights, switches, or power outlets.'
    },
    {
        name: 'Heating',
        category: 'Heating',
        description: 'Report a broken heater or a heating system issue.'
    },
    {
        name: 'Elevator Maintenance',
        category: 'Elevator',
        description: 'Report an elevator that is out of service.'
    }
];

router.get('/', (req, res) => {
    res.render('services', {
        title: 'Services',
        services: services
    });
});

module.exports = router;
