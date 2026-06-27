import { Card, Button, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const EmployeeCard = ({ employee, onDelete }) => {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm(`Do You want to delete "${employee.name}"?`)) {
      onDelete(employee._id);
    }
  };

  const handleEdit = () => navigate(`/edit/${employee._id}`);

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ height: "32vh" }}>
      <Card className="shadow rounded-4" style={{ width: "28rem" }}>
        <Card.Body>
          <Card.Title style={{ fontSize: "2.25rem" }}>
            {employee.name}
          </Card.Title>

          <Card.Text as="div">
            <div><strong>Employee email:</strong>{employee.email}</div>
            <div><strong>Employee rank:</strong>{employee.rank}</div>
            <div><strong>Employee city:</strong>{employee.city}</div>
          </Card.Text>
        </Card.Body>

        <Card.Footer className="text-muted pt-4">
          <Button variant="warning" className="float-end mx-2" onClick={handleEdit}>
            Edit
          </Button>
          <Button variant="danger" className="float-end" onClick={handleDelete}>
            Delete
          </Button>
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default EmployeeCard;