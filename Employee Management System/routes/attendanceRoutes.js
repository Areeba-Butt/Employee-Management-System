const express = require('express');
const router = express.Router();
const attendanceController = require('../controller/attendanceController');

router.post('/checkin', attendanceController.checkInEmployee);
router.post('/checkout', attendanceController.checkOutEmployee);
router.get('/today', attendanceController.getTodayAttendance);
router.get('/history/:employeeId', attendanceController.getEmployeeAttendance);

module.exports = router;
