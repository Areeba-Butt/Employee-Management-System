
import { useEffect, useState } from "react";
import { Alert, Button, Container, Form } from "react-bootstrap"
import { useNavigate, useParams } from "react-router-dom";
import { getEmployeeById, updateEmployee } from "../api/api";
//array for rank list 
const RANK = [
    "HR",
    "Manager",
    "IT Engineer",
    "Web Developer",
    "AI Engineer",
    "Mobile App Developer",
  ];
const EditEmployee = () => {
  //reads the id from URL as a parameter
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', email: '', rank: '', city: ''
  })
  //state for handling the error
  const [error, setError] = useState({});
  //hook to showing the messages
  const [message, setMessage] = useState(null);

  //fetch the student saved data once the page load
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const data = await getEmployeeById(id)
        //finally giving all data from database to hook
        setFormData({
          name: data.data.name,
          email: data.data.email,
          rank: data.data.rank,
          city: data.data.city,
        })
      } catch (err) {
        console.log(err);
      }
    }
    fetchStudent();
  }, [id])
  //function to capture every character of input fields
  const handleChange = (e) => {
    //key value pair to get data from input fields in json format
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    console.log('updated data: ', { ...formData, [name]: value })
  }

  //function that will run when we submit the form
  const handleSubmit = async (e) => {
    //prevent button to reload the page
    e.preventDefault();
    try {
      //finally saving the data into database
      const data = await updateEmployee(id, { ...formData })
      //showing the success message after saving the data
      setMessage({ variant: 'success', text: data.message })
      //redirecting the user to main page
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setMessage({ variant: 'danger', text: 'Could not update Employee!' })
    }
  }
  return (
    <div>
      <Container>
        <h1>Edit Employee Record</h1>
        {message && <Alert variant={message.variant}>{message.text}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Name:</Form.Label>
            <Form.Control value={formData.name} onChange={handleChange} type="text" name="name" placeholder="Enter name" />
            <Form.Text className="text-muted">
              Please enter your full name
            </Form.Text>
          </Form.Group>


          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email:</Form.Label>
            <Form.Control value={formData.email} onChange={handleChange} type="email" name="email" placeholder="Enter your email" />
            <Form.Text className="text-muted">
              Please enter your valid email address
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicRank">
        <Form.Label>Select Rank:</Form.Label>
       <Form.Select name="rank" onChange={handleChange}>
       <option>--- Select a Rank ---</option>
       {RANK.map(c => <option value={c}>{c}</option>)}
       </Form.Select>
      </Form.Group> 

          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>City:</Form.Label>
            <Form.Control value={formData.city} onChange={handleChange} type="text" name="city" placeholder="Enter your city" />
          </Form.Group>

          <div className="d-flex gap-2">
            <Button type="submit" variant="primary">Edit Employee</Button>
          </div>
        </Form>
      </Container>
    </div>
  )
}
export default EditEmployee;
