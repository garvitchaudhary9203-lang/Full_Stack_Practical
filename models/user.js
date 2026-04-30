const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    // gender must be type String and mandatory (required)
    gender: { 
        type: String, 
        required: true 
    },
    // number must be type Number and mandatory
    number: { 
        type: Number, 
        required: true 
    },
    // coursesEnrolled: array of objects
    // example provided: { courseName: "WEB" }
    coursesEnrolled: [
        {
            courseName: { 
                type: String 
            }
        }
    ],
    // Adding a name field to satisfy Rule #5 (show persons name on top right)
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('User', userSchema);