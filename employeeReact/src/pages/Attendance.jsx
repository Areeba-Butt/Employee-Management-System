import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Table, Badge, Alert, Spinner } from 'react-bootstrap';
import { getAllEmployee, getTodayAttendance, checkIn, checkOut } from '../api/api';
import './Attendance.css';

const AttendancePage = () => {
    const [employees, setEmployees] = useState([]);
    const [todayLogs, setTodayLogs] = useState([]);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [alert, setAlert] = useState(null);

    const loadData = async () => {
        try {
            setLoading(true);
            const [empData, logsData] = await Promise.all([
                getAllEmployee(),
                getTodayAttendance()
            ]);
            setEmployees(empData.data || []);
            setTodayLogs(logsData.data || []);
        } catch (error) {
            console.error("Error loading attendance page data:", error);
            setAlert({ variant: 'danger', message: 'Failed to load directory or logs.' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Find if the currently selected employee has today's attendance record
    const selectedEmpLog = todayLogs.find(log => log.employeeId && log.employeeId._id === selectedEmployeeId);

    const handleCheckIn = async (e) => {
        e.preventDefault();
        if (!selectedEmployeeId) {
            setAlert({ variant: 'warning', message: 'Please select an employee.' });
            return;
        }

        try {
            setSubmitting(true);
            setAlert(null);
            const res = await checkIn({ employeeId: selectedEmployeeId, notes });
            if (res.success) {
                setAlert({ variant: 'success', message: res.message || 'Checked in successfully!' });
                setNotes('');
                // Refetch today's logs to update view
                const logsData = await getTodayAttendance();
                setTodayLogs(logsData.data || []);
            } else {
                setAlert({ variant: 'danger', message: res.message || 'Check-in failed.' });
            }
        } catch (error) {
            console.error(error);
            setAlert({ 
                variant: 'danger', 
                message: error.response?.data?.message || 'Error occurred during check-in.' 
            });
        } finally {
            setSubmitting(false);
        }
    };

    const handleCheckOut = async (e) => {
        e.preventDefault();
        if (!selectedEmployeeId) {
            setAlert({ variant: 'warning', message: 'Please select an employee.' });
            return;
        }

        try {
            setSubmitting(true);
            setAlert(null);
            const res = await checkOut({ employeeId: selectedEmployeeId });
            if (res.success) {
                setAlert({ variant: 'success', message: res.message || 'Checked out successfully!' });
                // Refetch today's logs to update view
                const logsData = await getTodayAttendance();
                setTodayLogs(logsData.data || []);
            } else {
                setAlert({ variant: 'danger', message: res.message || 'Check-out failed.' });
            }
        } catch (error) {
            console.error(error);
            setAlert({ 
                variant: 'danger', 
                message: error.response?.data?.message || 'Error occurred during check-out.' 
            });
        } finally {
            setSubmitting(false);
        }
    };

    // Calculate metrics
    const totalPresent = todayLogs.length;
    const totalLate = todayLogs.filter(log => log.status === 'Late').length;
    const totalOnTime = totalPresent - totalLate;
    const activeShifts = todayLogs.filter(log => !log.checkOut).length;

    // Helper to format timestamps
    const formatTime = (timeStr) => {
        if (!timeStr) return '';
        const d = new Date(timeStr);
        return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    if (loading) {
        return (
            <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
                <Spinner animation="border" variant="primary" style={{ width: '3.5rem', height: '3.5rem' }} />
            </Container>
        );
    }

    return (
        <div className="attendance-container">
            <Container>
                <Row className="mb-4">
                    <Col>
                        <h1 className="fw-bold text-dark text-start" style={{ letterSpacing: '-1.5px' }}>Real-Time Attendance Portal</h1>
                        <p className="text-muted text-start">Log daily shifts, view live presence analytics, and manage delay statuses.</p>
                    </Col>
                </Row>

                {/* Metrics row */}
                <Row className="g-3 mb-5">
                    <Col xs={6} md={3}>
                        <div className="stat-box text-start">
                            <div className="stat-icon">👥</div>
                            <div className="stat-value">{totalPresent}</div>
                            <div className="stat-title">Present Today</div>
                        </div>
                    </Col>
                    <Col xs={6} md={3}>
                        <div className="stat-box text-start">
                            <div className="stat-icon">⏰</div>
                            <div className="stat-value text-warning">{totalLate}</div>
                            <div className="stat-title">Late Arrivals</div>
                        </div>
                    </Col>
                    <Col xs={6} md={3}>
                        <div className="stat-box text-start">
                            <div className="stat-icon">✅</div>
                            <div className="stat-value text-success">{totalOnTime}</div>
                            <div className="stat-title">On Time</div>
                        </div>
                    </Col>
                    <Col xs={6} md={3}>
                        <div className="stat-box text-start">
                            <div className="stat-icon">⚡</div>
                            <div className="stat-value text-primary">{activeShifts}</div>
                            <div className="stat-title">Active Shifts</div>
                        </div>
                    </Col>
                </Row>

                <Row className="g-4">
                    {/* Check In / Out Control Panel */}
                    <Col lg={4}>
                        <Card className="attendance-card p-4 text-start h-100">
                            <Card.Body>
                                <h3 className="fw-bold mb-4 text-dark">Shift Logging</h3>
                                {alert && (
                                    <Alert variant={alert.variant} className="border-0 shadow-sm rounded-3">
                                        {alert.message}
                                    </Alert>
                                )}

                                <Form>
                                    <Form.Group className="mb-3" controlId="employeeSelect">
                                        <Form.Label className="fw-bold text-muted small">Select Employee</Form.Label>
                                        <Form.Select 
                                            value={selectedEmployeeId} 
                                            onChange={(e) => {
                                                setSelectedEmployeeId(e.target.value);
                                                setAlert(null);
                                            }}
                                            className="rounded-3 py-2"
                                        >
                                            <option value="">-- Choose Employee --</option>
                                            {employees.map(emp => (
                                                <option key={emp._id} value={emp._id}>
                                                    {emp.name} ({emp.rank})
                                                </option>
                                            ))}
                                        </Form.Select>
                                    </Form.Group>

                                    {/* Context-aware UI based on selection */}
                                    {selectedEmployeeId && (
                                        <div className="mb-4 p-3 bg-light rounded-3 border border-light">
                                            {selectedEmpLog ? (
                                                <div>
                                                    <p className="mb-1 text-dark"><strong>Status today:</strong> Checked In</p>
                                                    <p className="mb-1 text-muted small">Time: {formatTime(selectedEmpLog.checkIn)}</p>
                                                    {selectedEmpLog.checkOut ? (
                                                        <Badge bg="secondary" className="mt-1">Completed Shift</Badge>
                                                    ) : (
                                                        <Badge bg="success" className="mt-1">Active Now</Badge>
                                                    )}
                                                </div>
                                            ) : (
                                                <div>
                                                    <p className="mb-1 text-dark"><strong>Status today:</strong> Not Checked In</p>
                                                    <p className="mb-0 text-muted small">Ready to check in.</p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Show check-in notes only if not checked in */}
                                    {!selectedEmpLog && (
                                        <Form.Group className="mb-4" controlId="checkInNotes">
                                            <Form.Label className="fw-bold text-muted small">Check-in Notes (Optional)</Form.Label>
                                            <Form.Control 
                                                type="text" 
                                                placeholder="e.g., Working remotely, client site"
                                                value={notes}
                                                onChange={(e) => setNotes(e.target.value)}
                                                className="rounded-3 py-2"
                                            />
                                        </Form.Group>
                                    )}

                                    {/* Action button */}
                                    {!selectedEmployeeId ? (
                                        <Button variant="secondary" className="w-100 rounded-pill py-2.5 fw-bold" disabled>
                                            Select Employee
                                        </Button>
                                    ) : selectedEmpLog?.checkOut ? (
                                        <Button variant="secondary" className="w-100 rounded-pill py-2.5 fw-bold" disabled>
                                            Shift Completed
                                        </Button>
                                    ) : selectedEmpLog ? (
                                        <Button 
                                            variant="danger" 
                                            onClick={handleCheckOut} 
                                            className="w-100 rounded-pill py-2.5 fw-bold shadow-sm"
                                            disabled={submitting}
                                        >
                                            {submitting ? 'Checking Out...' : 'Check Out Shift 🚪'}
                                        </Button>
                                    ) : (
                                        <Button 
                                            variant="success" 
                                            onClick={handleCheckIn} 
                                            className="w-100 rounded-pill py-2.5 fw-bold shadow-sm"
                                            disabled={submitting}
                                        >
                                            {submitting ? 'Checking In...' : 'Check In Shift 📝'}
                                        </Button>
                                    )}
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* Today's logs table */}
                    <Col lg={8}>
                        <Card className="attendance-card p-4 text-start h-100">
                            <Card.Body className="d-flex flex-column">
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <h3 className="fw-bold mb-0 text-dark">Today's Live Logs</h3>
                                    <Badge bg="dark" className="px-3 py-2 rounded-pill">
                                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                                    </Badge>
                                </div>

                                {todayLogs.length === 0 ? (
                                    <div className="text-center py-5 my-auto">
                                        <span className="fs-1 d-block mb-3">🕒</span>
                                        <h5 className="fw-bold text-muted">No attendance logs logged yet</h5>
                                        <p className="text-muted small">Select an employee on the left to record the first check-in.</p>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <Table className="logs-table align-middle">
                                            <thead>
                                                <tr>
                                                    <th>Employee</th>
                                                    <th>Rank</th>
                                                    <th>Check In</th>
                                                    <th>Check Out</th>
                                                    <th>Status</th>
                                                    <th>Notes</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {todayLogs.map(log => (
                                                    <tr key={log._id}>
                                                        <td>
                                                            <div className="fw-bold text-dark">{log.employeeId?.name || 'Deleted Employee'}</div>
                                                            <small className="text-muted">{log.employeeId?.email}</small>
                                                        </td>
                                                        <td>
                                                            <Badge bg="info" text="dark" className="fw-normal">{log.employeeId?.rank}</Badge>
                                                        </td>
                                                        <td className="fw-medium">{formatTime(log.checkIn)}</td>
                                                        <td className="fw-medium">
                                                            {log.checkOut ? (
                                                                formatTime(log.checkOut)
                                                            ) : (
                                                                <span className="d-flex align-items-center text-success">
                                                                    <span className="pulse-indicator"></span> Active
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <span className={`status-badge ${
                                                                log.status === 'Late' ? 'badge-late' : 'badge-present'
                                                            }`}>
                                                                {log.status}
                                                            </span>
                                                        </td>
                                                        <td className="text-muted small italic">{log.notes || '—'}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </div>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default AttendancePage;
