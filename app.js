require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const { randomBytes } = require('node:crypto');
const authRouter = require('./routes/auth');
const { capitalizeName, firstName } = require('./utils/names');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');

// Name formatting helpers available to every EJS template.
app.locals.capitalizeName = capitalizeName;
app.locals.firstName = firstName;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(cookieParser());
app.use(session({
    secret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax'
    }
}));

// Make the logged-in user, flash message, and theme cookie available to every EJS template.
app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    res.locals.flash = req.session.flash || null;
    res.locals.theme = req.cookies.theme === 'dark' ? 'dark' : 'light';
    if (req.session.flash) delete req.session.flash;
    next();
});

// Track the last page visited in a cookie (read on the dashboard and preferences pages).
app.use((req, res, next) => {
    if (req.method === 'GET') {
        res.cookie('lastVisited', req.originalUrl, {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: 'lax'
        });
    }
    next();
});

app.use('/', authRouter);

// Routers
const indexRouter = require('./routes/index');
const servicesRouter = require('./routes/services');
const ticketsRouter = require('./routes/tickets');
const contactRouter = require('./routes/contact');
const dashboardRouter = require('./routes/dashboard');
const preferencesRouter = require('./routes/preferences');

app.use('/', indexRouter);
app.use('/services', servicesRouter);
app.use('/tickets', ticketsRouter);
app.use('/contact', contactRouter);
app.use('/dashboard', dashboardRouter);
app.use('/preferences', preferencesRouter);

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
