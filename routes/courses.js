const express = require('express');
const router = express.Router();
const Course = require('../models/course');

// READ: Show all courses ('/courses')
router.get('/courses', async (req, res) => {
    try {
        const allCourses = await Course.find({});
        res.render('courses/index', { allCourses });
    } catch (err) {
        res.send("Error fetching courses");
    }
});

// CREATE: Render form ('/course/new')
router.get('/course/new', (req, res) => {
    res.render('courses/new');
});

// CREATE: Handle submission
router.post('/courses', async (req, res) => {
    try {
        await Course.create(req.body);
        res.redirect('/courses');
    } catch (err) {
        res.send("Error creating course");
    }
});

// SHOW: Show specific course ('/courses/:id')
router.get('/courses/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        res.render('courses/show', { course });
    } catch (err) {
        res.send("Course not found");
    }
});

// EDIT: Render edit form ('/courses/:id/edit')
router.get('/courses/:id/edit', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        res.render('courses/edit', { course });
    } catch (err) {
        res.send("Error loading edit form");
    }
});

// UPDATE: Handle edit logic (Rule #4: courseName cannot change)
router.post('/courses/:id/edit', async (req, res) => {
    try {
        const { price, image, duration, courseStartDate } = req.body;
        // We exclude courseName from the update to ensure it remains unchanged
        await Course.findByIdAndUpdate(req.params.id, { 
            price, 
            image, 
            duration, 
            courseStartDate 
        });
        res.redirect(`/courses/${req.params.id}`);
    } catch (err) {
        res.send("Error updating course");
    }
});

// DELETE: Handle deletion ('/courses/:id/delete')
// Note: Using POST for deletion as standard forms don't support DELETE
router.post('/courses/:id/delete', async (req, res) => {
    try {
        await Course.findByIdAndDelete(req.params.id);
        res.redirect('/courses');
    } catch (err) {
        res.send("Error deleting course");
    }
});

module.exports = router;