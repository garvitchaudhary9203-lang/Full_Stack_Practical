const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    // courseName must be required and trimmed
    courseName: { 
        type: String, 
        required: true, 
        trim: true 
    },
    // price must be required
    price: { 
        type: Number, 
        required: true 
    },
    // image (URL) must be required
    image: { 
        type: String, 
        required: true 
    },
    // duration must be required
    duration: { 
        type: String, 
        required: true 
    },
    // courseStartDate must be required
    courseStartDate: { 
        type: Date, 
        required: true 
    }
});

module.exports = mongoose.model('Course', courseSchema);