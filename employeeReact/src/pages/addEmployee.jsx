import { useState } from "react";
import { Row, Col, Form, Button, Alert } from "react-bootstrap";
import { addEmployee } from "../api/api";
import { useNavigate } from 'react-router-dom';


//array for courses list 
const RANK = ["HR",
  "Manager",
  "IT Engineer",
  "Web Developer",
  "AI Engineer",
  "Mobile App Developer",]
const AddEmployee = () => {
  //using navigator to redirect the page
  const navigate = useNavigate();

      //state for handling the form input fields
      const [formData, setFormData] = useState({
        name:'', email:'', rank:'', city:'' 
      })
      //state for handling the loading
      const [loading, setLoading] = useState(false);
      //state for handling the error
      const [error, setError] = useState({});
      //hook to showing the messages
      const [message, setMessage] = useState(null);

      //function to capture every character of input fields
      const handleChange = (e) => {
        //key value pair to get data from input fields in json format
        const {name,value} = e.target;
        setFormData(prev => ({...prev, [name]:value}));
        console.log('updated data: ',{ ...formData,[name]:value})
      }

      //function that will run when we submit the form
      const handleSubmit = async (e) => {
        //prevent button to reload the page
        e.preventDefault();
        try{
        //finally saving the data into database
        const data = await addEmployee({...formData})
        //showing the success message after saving the data
        setMessage({ variant:'success', text:data.message })
        //redirecting the user to main page
        setTimeout(() => navigate('/'),2000);
        }catch(err){
          setMessage({ variant:'danger', text:'Could not add Employee!' })
        }
      }
    return(
       
       <Row className="justify-content-center">
        <Col md={6} lg={8}>
         <h1>Add Employee</h1>
         {message && <Alert variant={message.variant}>{message.text}</Alert>}
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicName">
        <Form.Label>Name:</Form.Label>
        <Form.Control onChange={handleChange} type="text" name="name" placeholder="Enter name" />
        <Form.Text className="text-muted">
          Please enter your full name
        </Form.Text>
      </Form.Group>


      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email:</Form.Label>
        <Form.Control onChange={handleChange} type="email" name="email" placeholder="Enter your email" />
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


       <Form.Group className="mb-3" controlId="formBasicCity">
        <Form.Label>City:</Form.Label>
        <Form.Control onChange={handleChange} type="text" name="city" placeholder="Enter your city" />
      </Form.Group> 

      <div className="d-flex gap-2">
        <Button type="submit" variant="primary">Save Employee</Button>
      </div>
      </Form>
        </Col>
       </Row>
    )
}
export default AddEmployee;