import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'user'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:4000/api/login/login', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      if (!data.user) {
        throw new Error("Server returned success but user data is missing. Please restart your backend server to apply the latest code changes!");
      }

      // Save token to localStorage (optional, but standard for auth)
      localStorage.setItem('token', data.token);
      localStorage.setItem('userRole', data.user.role);

      // Redirect based on role
      if (data.user.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/');
      }
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', padding: '2rem 0' }}>
      <Card style={{ width: '100%', maxWidth: '450px' }} className="shadow border-0 rounded-4">
        <Card.Body className="p-4 p-md-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-2">Welcome Back</h2>
            <p className="text-muted">Please enter your details to sign in.</p>
          </div>
          
          {error && <Alert variant="danger" className="border-0 shadow-sm">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4" controlId="email">
              <Form.Label className="fw-medium">Email Address</Form.Label>
              <Form.Control 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="john@example.com"
                className="py-2"
                required 
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="password">
              <Form.Label className="fw-medium">Password</Form.Label>
              <Form.Control 
                type="password" 
                name="password" 
                value={formData.password} 
                onChange={handleChange} 
                placeholder="••••••••"
                className="py-2"
                required 
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="role">
              <Form.Label className="fw-medium">Login As</Form.Label>
              <Form.Select 
                name="role" 
                value={formData.role} 
                onChange={handleChange} 
                className="py-2"
                required
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </Form.Select>
            </Form.Group>

            <div className="d-flex justify-content-center mb-4">
               <Link to="/register" className="text-decoration-none text-primary fw-medium">Don't have an account? Sign up</Link>
            </div>

            <Button variant="primary" type="submit" className="w-100 py-2 fw-bold shadow-sm" disabled={loading}>
              {loading ? <><Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2"/> Signing In...</> : 'Sign In'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;
