const express = require('express');
const router = express.Router();
const User = require('../models/user');

// REGISTER: Render form
router.get('/register', (req, res) => {
    res.render('auth/register');
});

// REGISTER: Handle logic
router.post('/register', async (req, res) => {
    try {
        const { name, gender, number, password } = req.body;
        // Creating a new user based on the userSchema from the lab table
        await User.create({ name, gender, number, password });
        res.redirect('/login');
    } catch (err) {
        res.send("Registration failed. Ensure all mandatory fields are filled.");
    }
});

// LOGIN: Render form
router.get('/login', (req, res) => {
    res.render('auth/login');
});

// LOGIN: Handle logic
router.post('/login', async (req, res) => {
    const { name, password } = req.body;
    const user = await User.findOne({ name, password });

    if (user) {
        // Rule #6: Use session to perform relevant tasks
        req.session.user = { id: user._id, name: user.name };
        res.redirect('/courses');
    } else {
        res.send("Invalid credentials");
    }
});

// LOGOUT: Handle logic
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

module.exports = router;