import { useState, useEffect } from 'react';
import { Container, Row, Col, Alert, Form, InputGroup, Button, Spinner, Table, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getAllEmployee, deleteEmployee } from '../api/api';
import './Employees.css';

const EmployeesPage = () => {
    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);
    const [filteredEmployees, setFilteredEmployees] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRank, setSelectedRank] = useState('All');
    const [viewType, setViewType] = useState('grid'); // 'grid' or 'table'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);

    const ranks = ['All', 'HR', 'Manager', 'IT Engineer', 'Web Developer', 'AI Engineer', 'Mobile App Developer'];

    const fetchEmployeeData = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await getAllEmployee();
            console.log("API RESPONSE:", data);
            const empList = data.data || [];
            setEmployees(empList);
            setFilteredEmployees(empList);
        } catch (error) {
            setError('Error fetching Employee Data');
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployeeData();
    }, []);

    // Filter and Search logic combined
    useEffect(() => {
        let result = employees;

        // Apply Rank Filter
        if (selectedRank !== 'All') {
            result = result.filter(emp => emp.rank === selectedRank);
        }

        // Apply Search Query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(emp =>
                emp.name?.toLowerCase().includes(query) ||
                emp.email?.toLowerCase().includes(query) ||
                emp.city?.toLowerCase().includes(query)
            );
        }

        setFilteredEmployees(result);
    }, [searchQuery, selectedRank, employees]);

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete employee "${name}"?`)) {
            try {
                const data = await deleteEmployee(id);
                setEmployees(prev => prev.filter(s => s._id !== id));
                setMessage({ variant: 'success', text: data.message || `Deleted "${name}" successfully!` });
            } catch (error) {
                setMessage({ variant: 'danger', text: "Could not delete employee data" });
            } finally {
                setTimeout(() => setMessage(null), 4000);
            }
        }
    };

    const handleEdit = (id) => navigate(`/edit/${id}`);

    // Helper to get initials
    const getInitials = (name) => {
        if (!name) return 'EMP';
        const parts = name.split(' ');
        if (parts.length > 1) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return name.slice(0, 2).toUpperCase();
    };

    // Helper to assign a specific gradient background based on character code
    const getAvatarGradient = (name) => {
        const gradients = [
            'linear-gradient(135deg, #aa3bff 0%, #60a5fa 100%)', // Purple-blue
            'linear-gradient(135deg, #10b981 0%, #059669 100%)', // Green
            'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', // Orange
            'linear-gradient(135deg, #ec4899 0%, #db2777 100%)', // Pink
            'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'  // Deep blue
        ];
        if (!name) return gradients[0];
        const code = name.charCodeAt(0) + name.length;
        return gradients[code % gradients.length];
    };

    // Helper to get rank badge class name
    const getRankBadgeClass = (rank) => {
        if (!rank) return '';
        const r = rank.toLowerCase();
        if (r.includes('hr')) return 'rank-badge-hr';
        if (r.includes('manager')) return 'rank-badge-manager';
        if (r.includes('engineer')) return 'rank-badge-engineer';
        return 'rank-badge-developer';
    };

    return (
        <div className="employees-container">
            <Container>
                {/* Header section */}
                <Row className="mb-4 align-items-center text-start">
                    <Col md={6}>
                        <h1 className="fw-bold text-dark mb-1" style={{ letterSpacing: '-1.5px' }}>Employees Directory</h1>
                        <p className="text-muted">Manage roles, profiles, and information for your workforce.</p>
                    </Col>
                    <Col md={6} className="text-md-end mt-2 mt-md-0 d-flex gap-2 justify-content-md-end">
                        <Button
                            variant={viewType === 'grid' ? 'primary' : 'outline-primary'}
                            onClick={() => setViewType('grid')}
                            className="view-toggle-btn rounded-pill px-3"
                        >
                            Grid View 📱
                        </Button>
                        <Button
                            variant={viewType === 'table' ? 'primary' : 'outline-primary'}
                            onClick={() => setViewType('table')}
                            className="view-toggle-btn rounded-pill px-3"
                        >
                            Table View 📋
                        </Button>
                    </Col>
                </Row>

                {/* Filter and Search controls */}
                <Card className="border-0 shadow-sm p-4 mb-4 text-start rounded-4 bg-white">
                    <Row className="g-3">
                        <Col lg={4}>
                            <Form.Label className="fw-bold text-muted small">Search Directory</Form.Label>
                            <InputGroup className="rounded-pill shadow-none border">
                                <InputGroup.Text className="bg-white border-0 text-muted px-3">🔍</InputGroup.Text>
                                <Form.Control
                                    placeholder="Search by name, email, city..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="border-0 py-2 focus-ring-none"
                                    style={{ boxShadow: 'none' }}
                                />
                            </InputGroup>
                        </Col>
                        <Col lg={8}>
                            <Form.Label className="fw-bold text-muted small">Filter by Role</Form.Label>
                            <div className="d-flex flex-wrap">
                                {ranks.map((rank) => (
                                    <button
                                        key={rank}
                                        onClick={() => setSelectedRank(rank)}
                                        className={`filter-pill ${selectedRank === rank ? 'active' : ''}`}
                                    >
                                        {rank}
                                    </button>
                                ))}
                            </div>
                        </Col>
                    </Row>
                </Card>

                {message && (
                    <Alert variant={message.variant} className="border-0 shadow-sm rounded-3 text-start">
                        {message.text}
                    </Alert>
                )}

                {error && (
                    <Alert variant="danger" className="border-0 shadow-sm rounded-3 text-start">
                        {error}
                    </Alert>
                )}

                {loading ? (
                    <div className="d-flex justify-content-center align-items-center my-5 py-5">
                        <Spinner animation="border" variant="primary" style={{ width: '3.5rem', height: '3.5rem' }} />
                    </div>
                ) : filteredEmployees.length === 0 ? (
                    <div className="text-center py-5 border rounded-4 bg-white shadow-sm my-4">
                        <span className="fs-1 d-block mb-3">📁</span>
                        <h4 className="fw-bold text-dark">No Employees Found</h4>
                        <p className="text-muted">Try adjusting your filters or search query.</p>
                    </div>
                ) : viewType === 'grid' ? (
                    /* Grid Layout */
                    <Row xs={1} md={2} lg={3} className="g-4 text-start">
                        {filteredEmployees.map((emp) => (
                            <Col key={emp._id}>
                                <Card className="emp-card-premium h-100 p-4">
                                    <Card.Body className="d-flex flex-column p-0">
                                        <div
                                            className="emp-avatar-circle"
                                            style={{ background: getAvatarGradient(emp.name) }}
                                        >
                                            {getInitials(emp.name)}
                                        </div>
                                        <h3 className="fw-bold text-dark fs-4 mb-1">{emp.name}</h3>
                                        <div>
                                            <span className={`rank-badge-pill ${getRankBadgeClass(emp.rank)}`}>
                                                💼 {emp.rank}
                                            </span>
                                        </div>
                                        <div className="emp-info-line">
                                            <span className="icon">📧</span>
                                            <span>{emp.email}</span>
                                        </div>
                                        <div className="emp-info-line mb-4">
                                            <span className="icon">📍</span>
                                            <span>{emp.city}</span>
                                        </div>
                                        <div className="emp-card-footer d-flex gap-2 mt-auto">
                                            <Button
                                                variant="outline-primary"
                                                className="btn-emp-edit w-50"
                                                onClick={() => handleEdit(emp._id)}
                                            >
                                                Edit Profile
                                            </Button>
                                            <Button
                                                variant="outline-danger"
                                                className="btn-emp-delete w-50"
                                                onClick={() => handleDelete(emp._id, emp.name)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                ) : (
                    /* Table Layout */
                    <Card className="emp-table-card border-0 shadow-sm p-4 text-start rounded-4">
                        <div className="table-responsive">
                            <Table hover className="align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th>Employee</th>
                                        <th>Rank</th>
                                        <th>Email</th>
                                        <th>City</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredEmployees.map((emp) => (
                                        <tr key={emp._id}>
                                            <td>
                                                <div className="d-flex align-items-center gap-3">
                                                    <div
                                                        className="table-avatar-circle"
                                                        style={{ background: getAvatarGradient(emp.name) }}
                                                    >
                                                        {getInitials(emp.name).slice(0, 1)}
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold text-dark">{emp.name}</div>
                                                        <small className="text-muted">ID: {emp._id.slice(-6)}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`rank-badge-pill ${getRankBadgeClass(emp.rank)} m-0`}>
                                                    {emp.rank}
                                                </span>
                                            </td>
                                            <td className="fw-semibold">{emp.email}</td>
                                            <td>📍 {emp.city}</td>
                                            <td className="text-end">
                                                <Button
                                                    variant="sm btn-outline-primary"
                                                    className="me-2 rounded-pill px-3"
                                                    onClick={() => handleEdit(emp._id)}
                                                >
                                                    Edit
                                                </Button>
                                                <Button
                                                    variant="sm btn-outline-danger"
                                                    className="rounded-pill px-3"
                                                    onClick={() => handleDelete(emp._id, emp.name)}
                                                >
                                                    Delete
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    </Card>
                )}
            </Container>
        </div>
    );
};

export default EmployeesPage;
