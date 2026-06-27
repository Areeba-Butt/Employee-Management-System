import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
const AppNavbar = () => {
  const { pathname } = useLocation();
  return (
    <Navbar bg='dark' variant='dark' expand='lg' className="shadow-sm py-3" sticky='top'>
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 d-flex align-items-center">
          <span className="me-2">🏢</span> EMS Portal
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="Employee-nav" />
        <Navbar.Collapse id="Employee-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" active={pathname === '/'} className="fw-medium px-3">Home</Nav.Link>
            <Nav.Link as={Link} to="/employees" active={pathname === '/employees'} className="fw-medium px-3">All Employees</Nav.Link>
            <Nav.Link as={Link} to="/attendance" active={pathname === '/attendance'} className="fw-medium px-3">Attendance</Nav.Link>
            <Nav.Link as={Link} to="/login" active={pathname === '/login'} className="fw-medium px-3">Login</Nav.Link>
            <Nav.Link as={Link} to="/register" active={pathname === '/register'} className="fw-medium px-3">Register</Nav.Link>
            <Nav.Link as={Link} to="/admin-dashboard" active={pathname === '/admin-dashboard'} className="fw-medium px-3">Admin</Nav.Link>
          </Nav>
          {pathname === '/admin-dashboard' && (
            <Button variant="primary" as={Link} to="add" className="rounded-pill px-4 fw-bold shadow-sm">Add Employee</Button>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
export default AppNavbar;