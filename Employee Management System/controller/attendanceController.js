const Attendance = require('../models/Attendance');
const Employee = require('../models/employees');

// Check in an employee for today
exports.checkInEmployee = async (req, res) => {
    //validate request body
    try {
        const { employeeId, notes } = req.body;

        if (!employeeId) {
            return res.status(400).json({ success: false, message: 'Employee ID is required' });
        }

        // Verify if employee exists
        const employee = await Employee.findById(employeeId);
        if (!employee) {
            return res.status(404).json({ success: false, message: 'Employee not found' });
        }

        // Today's date string (YYYY-MM-DD)
        const todayStr = new Date().toLocaleDateString('en-CA');

        // Check if attendance already exists
        const existingRecord = await Attendance.findOne({ employeeId, date: todayStr });
        if (existingRecord) {
            return res.status(400).json({ success: false, message: 'Employee has already checked in today' });
        }

        // Check if late (after 09:00 AM)
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const checkTimeInMinutes = hours * 60 + minutes;
        const lateThresholdInMinutes = 9 * 60; // 9:00 AM

        const status = checkTimeInMinutes > lateThresholdInMinutes ? 'Late' : 'Present';

        const newAttendance = new Attendance({
            employeeId,
            date: todayStr,
            checkIn: now,
            status,
            notes: notes || ''
        });

        await newAttendance.save();
        
        // Populate employee info for response
        const populated = await newAttendance.populate('employeeId', 'name email rank city');

        res.status(201).json({
            success: true,
            message: `Check-in successful! Status: ${status}`,
            data: populated
        });
    } catch (error) {
        console.error("Check-in error:", error);
        res.status(500).json({ success: false, message: 'Server error during check-in', error: error.message });
    }
};

// Check out an employee for today
exports.checkOutEmployee = async (req, res) => {
    try {
        const { employeeId } = req.body;

        if (!employeeId) {
            return res.status(400).json({ success: false, message: 'Employee ID is required' });
        }

        const todayStr = new Date().toLocaleDateString('en-CA');

        // Find today's attendance record
        const record = await Attendance.findOne({ employeeId, date: todayStr });
        if (!record) {
            return res.status(404).json({ success: false, message: 'No check-in record found for today. Please check in first.' });
        }

        if (record.checkOut) {
            return res.status(400).json({ success: false, message: 'Employee has already checked out today' });
        }

        record.checkOut = new Date();
        await record.save();

        const populated = await record.populate('employeeId', 'name email rank city');

        res.status(200).json({
            success: true,
            message: 'Check-out successful!',
            data: populated
        });
    } catch (error) {
        console.error("Check-out error:", error);
        res.status(500).json({ success: false, message: 'Server error during check-out', error: error.message });
    }
};

// Get today's attendance logs
exports.getTodayAttendance = async (req, res) => {
    try {
        const todayStr = new Date().toLocaleDateString('en-CA');
        const logs = await Attendance.find({ date: todayStr })
            .populate('employeeId', 'name email rank city')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: logs
        });
    } catch (error) {
        console.error("Get today attendance error:", error);
        res.status(500).json({ success: false, message: 'Server error fetching attendance data', error: error.message });
    }
};

// Get attendance history for a single employee
exports.getEmployeeAttendance = async (req, res) => {
    try {
        const { employeeId } = req.params;
        const records = await Attendance.find({ employeeId })
            .sort({ date: -1 });

        res.status(200).json({
            success: true,
            data: records
        });
    } catch (error) {
        console.error("Get employee attendance error:", error);
        res.status(500).json({ success: false, message: 'Server error fetching employee attendance history', error: error.message });
    }
};
