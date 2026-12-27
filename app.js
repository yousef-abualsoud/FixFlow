require('dotenv').config();
const express = require('express');
const session = require('express-session');
const { randomBytes } = require('node:crypto');
const authRouter = require('./routes/auth');
const mongoose = require('mongoose');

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

app.use('/', authRouter);

// Routers
const indexRouter = require('./routes/index');
const servicesRouter = require('./routes/services');
const ticketsRouter = require('./routes/tickets');
const contactRouter = require('./routes/contact');

app.use('/', indexRouter);
app.use('/services', servicesRouter);
app.use('/tickets', ticketsRouter);
app.use('/contact', contactRouter);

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

// MongoDB connection. Set MONGODB_URI to use MongoDB Atlas if needed.
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fixflow';
mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB connection failed:', err.message));

app.listen(PORT, () => {
    console.log(`FixFlow running at http://localhost:${PORT}`);
});
