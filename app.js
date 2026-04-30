const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');
const app = express();

// 1. Database Connection
mongoose.connect('mongodb://127.0.0.1:27017/labExamDB')
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.log(err));

// 2. Settings & Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// 3. Session Setup (Rule #6)
app.use(session({
    secret: 'labsecretkey',
    resave: false,
    saveUninitialized: false
}));

// 4. Global Middleware for Navbar (Rule #5)
// Makes the user's name available to the top right of the UI if logged in
app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    next();
});

// 5. Routes
const courseRoutes = require('./routes/courses');
const authRoutes = require('./routes/auth');

app.use(courseRoutes);
app.use(authRoutes);

app.get('/', (req, res) => res.redirect('/courses'));

app.listen(3000, () => {
    console.log("Server started on http://localhost:3000");
});