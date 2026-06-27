const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'employees',
        required: [true, 'Employee ID is required']
    },
    date: {
        type: String, // Store as YYYY-MM-DD for easier querying by date
        required: true
    },
    checkIn: {
        type: Date,
        default: null
    },
    checkOut: {
        type: Date,
        default: null
    },
    status: {
        type: String,
        enum: ['Present', 'Late', 'On Leave'],
        default: 'Present'
    },
    notes: {
        type: String,
        trim: true
    }
}, { timestamps: true });

// Ensure an employee can have at most one attendance record per day
attendanceSchema.index({ employeeId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
