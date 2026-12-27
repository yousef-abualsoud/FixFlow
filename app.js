require('dotenv').config();
const express = require('express');
const session = require('express-session');
const { randomBytes } = require('node:crypto');
const authRouter = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(session({
    secret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax'
    }
}));

// Make the logged-in user and any flash message available to every EJS template.
app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    res.locals.flash = req.session.flash || null;
    if (req.session.flash) delete req.session.flash;
    next();
});

app.use('/', authRouter);

// Routers
const indexRouter = require('./routes/index');
const servicesRouter = require('./routes/services');
const ticketsRouter = require('./routes/tickets');
const contactRouter = require('./routes/contact');
const dashboardRouter = require('./routes/dashboard');

app.use('/', indexRouter);
app.use('/services', servicesRouter);
app.use('/tickets', ticketsRouter);
app.use('/contact', contactRouter);
app.use('/dashboard', dashboardRouter);

// Catch-all 404 middleware
app.use((req, res) => {
    res.status(404).render('error404', { title: 'Page Not Found' });
});

// Central error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('error', {
        title: 'Server Error',
        message: 'Something went wrong. Please try again.'
    });
});

app.listen(PORT, () => {
    console.log(`FixFlow running at http://localhost:${PORT}`);
});
