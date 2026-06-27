import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Badge, Button, Spinner, Alert } from 'react-bootstrap';
import { getAllEmployee } from '../api/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        const response = await getAllEmployee();
        setEmployees(response.data || []);
      } catch (err) {
        console.error("Error fetching employees:", err);
        setError("Failed to load dashboard data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchEmployees();
  }, []);

  const totalEmployees = employees.length;
  // A simple mockup logic for other stats based on the employees
  const activeProjects = Math.max(5, Math.floor(totalEmployees * 1.5));
  const pendingRequests = Math.max(0, Math.floor(totalEmployees * 0.2));

  const stats = [
    { label: 'Total Employees', value: totalEmployees, icon: '👥', color: 'primary' },
    { label: 'Active Projects', value: activeProjects, icon: '🚀', color: 'success' },
    { label: 'Pending Requests', value: pendingRequests, icon: '⏳', color: 'warning' }
  ];

  // Get 5 most recent employees (assuming last added are at the end)
  const recentActivity = [...employees].reverse().slice(0, 5);

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Row className="mb-4 align-items-center">
        <Col md={8}>
          <h1 className="fw-bold">Admin Dashboard</h1>
          <p className="text-muted">Welcome back, Admin. Here's a live overview of your workforce.</p>
        </Col>
        <Col md={4} className="text-md-end">
           <Button variant="primary" as={Link} to="/add" className="shadow-sm py-2 px-4 fw-bold rounded-pill">
             + Add Employee
           </Button>
        </Col>
      </Row>

      <Row className="mb-4">
        {stats.map((stat, index) => (
          <Col md={4} key={index} className="mb-3 mb-md-0">
            <Card className={`border-0 shadow-sm border-start border-4 border-${stat.color} h-100 rounded-4`}>
              <Card.Body className="d-flex align-items-center p-4">
                <div className="fs-1 me-4">{stat.icon}</div>
                <div>
                  <h2 className="mb-1 fw-bold">{stat.value}</h2>
                  <p className="text-muted mb-0 fw-medium">{stat.label}</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row>
        <Col lg={8} className="mb-4 mb-lg-0">
          <Card className="border-0 shadow-sm h-100 rounded-4">
            <Card.Header className="bg-white border-0 pt-4 pb-0 px-4 d-flex justify-content-between align-items-center">
              <h4 className="fw-bold m-0">Recent Employees</h4>
              <Link to="/employees" className="text-decoration-none fw-medium text-primary">View All →</Link>
            </Card.Header>
            <Card.Body className="p-4">
              {employees.length === 0 ? (
                <div className="text-center text-muted py-5">
                  <p>No employees found. Start by adding some.</p>
                  <Button variant="outline-primary" as={Link} to="/add" className="rounded-pill mt-2">Add First Employee</Button>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-light text-muted">
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Rank</th>
                        <th>City</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentActivity.map(emp => (
                        <tr key={emp._id}>
                          <td className="fw-medium">{emp.name}</td>
                          <td>{emp.email}</td>
                          <td><Badge bg="info" text="dark" pill className="fw-normal">{emp.rank}</Badge></td>
                          <td>{emp.city}</td>
                          <td>
                            <Link to={`/edit/${emp._id}`} className="btn btn-sm btn-outline-secondary rounded-pill me-2">Edit</Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm h-100 rounded-4">
            <Card.Header className="bg-white border-0 pt-4 pb-0 px-4">
              <h4 className="fw-bold">New Hires</h4>
            </Card.Header>
            <Card.Body className="px-4">
              {recentActivity.length === 0 ? (
                <p className="text-muted text-center py-4">No recent activity</p>
              ) : (
                <ul className="list-unstyled mb-0">
                  {recentActivity.map(activity => (
                    <li key={activity._id} className="d-flex mb-3 align-items-center border-bottom pb-3">
                      <Badge bg="primary" pill className="me-3 fs-5 d-flex align-items-center justify-content-center shadow-sm" style={{ width: '45px', height: '45px' }}>
                        {activity.name.charAt(0).toUpperCase()}
                      </Badge>
                      <div>
                        <p className="mb-0 text-dark fw-bold">{activity.name}</p>
                        <small className="text-muted fw-medium text-capitalize">{activity.rank} • Joined recently</small>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
