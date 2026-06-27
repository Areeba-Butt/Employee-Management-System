import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Home.css';

const HomePage = () => {
    const features = [
        {
            title: "Employee Directory",
            description: "Browse, filter, and search through all team members with our high-speed directory. Track employee ranks, emails, and base cities.",
            icon: "👥",
            iconClass: "icon-purple",
            link: "/employees",
            actionText: "View Directory"
        },
        {
            title: "Real-Time Attendance",
            description: "Monitor daily workforce presence with live check-in/check-out capabilities, automatic delay flags, and statistics dashboard.",
            icon: "⏱️",
            iconClass: "icon-green",
            link: "/attendance",
            actionText: "Track Attendance"
        },
        {
            title: "Admin Dashboard",
            description: "Access deep analytical tools, manage pending requests, monitor live metrics, and add new hires instantly from the command center.",
            icon: "📊",
            iconClass: "icon-blue",
            link: "/admin-dashboard",
            actionText: "Open Dashboard"
        }
    ];

    return (
        <div className="home-container">
            <Container className="py-4">
                {/* Hero Section */}
                <div className="hero-wrapper text-center">
                    <div className="glow-blob blob-1"></div>
                    <div className="glow-blob blob-2"></div>
                    
                    <div className="hero-content">
                        <h1 className="hero-title-premium">
                            Manage Your Workforce,<br/>Simpler & Smarter
                        </h1>
                        <p className="hero-subtitle-premium">
                            Empower your organization with our unified Employee Management System. Monitor activity, manage staff records, and track real-time attendance in one seamless workflow.
                        </p>
                        <div className="d-flex justify-content-center gap-3 flex-wrap">
                            <Button as={Link} to="/employees" className="btn-premium-cta px-5 py-3 shadow-lg">
                                Explore Directory
                            </Button>
                            <Button as={Link} to="/attendance" className="btn-premium-secondary px-5 py-3">
                                Live Attendance
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Metrics Section */}
                <div className="premium-metrics text-center">
                    <Row className="gy-4">
                        <Col xs={6} md={3}>
                            <div className="metric-card-premium">
                                <div className="metric-number-premium">100%</div>
                                <div className="metric-label-premium">Reliable Database</div>
                            </div>
                        </Col>
                        <Col xs={6} md={3}>
                            <div className="metric-card-premium">
                                <div className="metric-number-premium">Realtime</div>
                                <div className="metric-label-premium">Attendance Tracking</div>
                            </div>
                        </Col>
                        <Col xs={6} md={3}>
                            <div className="metric-card-premium">
                                <div className="metric-number-premium">Secure</div>
                                <div className="metric-label-premium">JWT Authentication</div>
                            </div>
                        </Col>
                        <Col xs={6} md={3}>
                            <div className="metric-card-premium">
                                <div className="metric-number-premium">24/7</div>
                                <div className="metric-label-premium">Admin Command Center</div>
                            </div>
                        </Col>
                    </Row>
                </div>

                {/* Capabilities Grid */}
                <div className="features-section text-center mt-5">
                    <h2 className="fw-bold mb-2 fs-1 text-white" style={{ letterSpacing: '-1.5px' }}>
                        Core Capabilities
                    </h2>
                    <p className="text-muted mb-5 max-width-600 mx-auto" style={{ fontSize: '1.05rem' }}>
                        Designed to cater to human resources, administrators, and employees alike, offering premium speeds and absolute clarity.
                    </p>
                    
                    <Row className="g-4">
                        {features.map((feature, idx) => (
                            <Col key={idx} md={4}>
                                <Card className="glass-feature-card h-100 text-start">
                                    <Card.Body className="d-flex flex-column p-0">
                                        <div className={`premium-icon-box ${feature.iconClass}`}>
                                            {feature.icon}
                                        </div>
                                        <h3 className="premium-card-title">{feature.title}</h3>
                                        <p className="premium-card-text flex-grow-1">{feature.description}</p>
                                        <Link 
                                            to={feature.link} 
                                            className="premium-card-link mt-3 text-decoration-none"
                                        >
                                            {feature.actionText} <span className="ms-2">→</span>
                                        </Link>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>

                {/* Footer */}
                <footer className="text-center mt-5 pt-5 text-muted border-top border-secondary-subtle">
                    <p className="small mb-0">© {new Date().getFullYear()} EMS Portal. Crafted for maximum efficiency and modern design.</p>
                </footer>
            </Container>
        </div>
    );
};

export default HomePage;
