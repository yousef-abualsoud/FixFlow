const express = require('express');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');

const router = express.Router();
const users = [];

// Register: عرض الصفحة
router.get('/register', (req, res) => {
    res.render('register', {
        title: 'Register',
        name: '',
        email: '',
        errors: []
    });
});

// قواعد التحقق من بيانات التسجيل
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

// Register: استقبال النموذج وإنشاء الحساب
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
            passwordHash
        });

        return res.redirect(303, '/login');
    } catch (error) {
        return next(error);
    }
});

// Login: عرض الصفحة
router.get('/login', (req, res) => {
    res.render('login', {
        title: 'Login',
        email: '',
        error: ''
    });
});

// Login: التحقق من الحساب وحفظ الجلسة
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
                error: 'Incorrect email or password.'
            });
        }

        req.session.regenerate(error => {
            if (error) return next(error);

            req.session.user = {
                id: user.id,
                name: user.name,
                email: user.email
            };

            req.session.save(error => {
                if (error) return next(error);
                return res.redirect(303, '/');
            });
        });
    } catch (error) {
        return next(error);
    }
});

module.exports = router;