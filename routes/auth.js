const express = require('express');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const { requireGuest } = require('../middleware/auth');

const router = express.Router();
const users = [];

// Show the registration page.
router.get('/register', requireGuest, (req, res) => {
    res.render('register', {
        title: 'Register',
        name: '',
        email: '',
        errors: []
    });
});

// Validation rules for registration.
const registerRules = [
    body('name')
        .isString().withMessage('Please enter your name.')
        .bail()
        .trim()
        .isLength({ min: 2, max: 80 })
        .withMessage('Name must be between 2 and 80 characters.'),

    body('email')
        .isString().withMessage('Please enter your email.')
        .bail()
        .trim()
        .isEmail().withMessage('Please enter a valid email address.')
        .bail()
        .toLowerCase(),

    body('password')
        .isString().withMessage('Please enter a password.')
        .bail()
        .isLength({ min: 8 })
        .withMessage('Password must contain at least 8 characters.')
        .bail()
        .custom(value => Buffer.byteLength(value, 'utf8') <= 72)
        .withMessage('Password is too long.'),

    body('confirmPassword')
        .custom((value, { req }) => value === req.body.password)
        .withMessage('The passwords do not match.')
];

// Handle the registration form and create the account.
router.post('/register', registerRules, async (req, res, next) => {
    const { name, email, password } = req.body;
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(422).render('register', {
            title: 'Register',
            name: typeof name === 'string' ? name : '',
            email: typeof email === 'string' ? email : '',
            errors: errors.array().map(error => error.msg)
        });
    }

    try {
        const passwordHash = await bcrypt.hash(password, 12);

        if (users.some(user => user.email === email)) {
            return res.status(409).render('register', {
                title: 'Register',
                name,
                email,
                errors: ['This email is already registered.']
            });
        }

        users.push({
            id: users.length + 1,
            name,
            email,
            passwordHash,
            role: 'resident'
        });

        return res.redirect(303, '/login?registered=1');
    } catch (error) {
        return next(error);
    }
});

// Show the login page.
router.get('/login', requireGuest, (req, res) => {
    let notice = '';
    if (req.query.loggedOut) {
        notice = 'You have been logged out.';
    } else if (req.query.loginRequired) {
        notice = 'Please log in to continue.';
    } else if (req.query.registered) {
        notice = 'Account created. You can log in now.';
    }

    res.render('login', {
        title: 'Login',
        email: '',
        error: '',
        notice
    });
});

// Handle the login form and save the user in the session.
router.post('/login', async (req, res, next) => {
    const email = typeof req.body.email === 'string'
        ? req.body.email.trim().toLowerCase()
        : '';

    const password = req.body.password;
    const user = users.find(user => user.email === email);

    try {
        const validLogin = user
            && typeof password === 'string'
            && Buffer.byteLength(password, 'utf8') <= 72
            && await bcrypt.compare(password, user.passwordHash);

        if (!validLogin) {
            return res.status(401).render('login', {
                title: 'Login',
                email,
                error: 'Incorrect email or password.',
                notice: ''
            });
        }

        req.session.regenerate(error => {
            if (error) return next(error);

            req.session.user = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            };

            req.session.save(error => {
                if (error) return next(error);
                return res.redirect(303, '/dashboard');
            });
        });
    } catch (error) {
        return next(error);
    }
});

// Log out: destroy the session and clear the session cookie.
router.post('/logout', (req, res, next) => {
    req.session.destroy(error => {
        if (error) return next(error);
        res.clearCookie('connect.sid');
        res.redirect('/login?loggedOut=1');
    });
});

module.exports = router;
