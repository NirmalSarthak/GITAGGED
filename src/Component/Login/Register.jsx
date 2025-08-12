import axios from "axios";
import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {

  const [data, setData] = useState({ fname: "", lname: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setData({ ...data, [name]: value });
  }

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    try {

      const response = await axios.post("http://localhost:3000/api/check-register-data", data, {
        headers: {
          "Content-Type": "application/json",
        }
      })

      if (response.status === 200) {
        const response1 = await axios.post("http://localhost:3000/api/post-register-data", data);
        setMsg(response1.data.message || "User registered successfully");
        setData({ fname: "", lname: "", email: "", password: "" });
        navigate("/login");
      }
      // else if (response.status === 400) {
      //   alert("Entered values have already used by someone please enter another values");
      // }
      else {
        console.log("error while registration");

      }

    } catch (error) {
      // console.log(error.response);
      if (error.response) {
        if (error.response.status === 400) {
          alert("User already exsits enter unique values...")
        } else if (error.response.status === 500) {
          alert("ENTER ALL THE INFORMATION...");
        } 
         else {
          console.log("Network or server error", error);
          alert("ENTER ALL THE INFORMATION...");
        }
      }
    }
  }

  return (
    <>
      <Container className="mt-3 h-w">
        <Form onSubmit={handleFormSubmit}>
          <Row>
            <Col xs={6} sm={6} md={6} lg={6} className="text-end p-2">
              <Link to={"/login"}><Button variant="light">Login</Button></Link>
            </Col>
            <Col xs={6} sm={6} md={6} lg={6} className="text-start p-2">
              <Link to={"/register"}><Button variant="light" >Register</Button></Link>
            </Col>
            <Col sm={6} md={6} lg={6} className="p-3">
              <Form.Label>FIRST NAME</Form.Label>
              <Form.Control type="text" name="fname" value={data.fname} onChange={handleChange} />
            </Col>
            <Col sm={6} md={6} lg={6} className="p-3 media-pad">
              <Form.Label>LAST NAME</Form.Label>
              <Form.Control type="text" name="lname" value={data.lname} onChange={handleChange} />
            </Col>
            <Col sm={12} md={12} lg={12} className="p-3 media-pad">
              <Form.Label>EMAIL ADDRESS</Form.Label>
              <Form.Control type="email" name="email" value={data.email} onChange={handleChange} />
            </Col>
            <Col sm={12} md={12} lg={12} className="p-3 media-pad">
              <Form.Label>PASSWORD</Form.Label>
              <Form.Control type="password" name="password" value={data.password} onChange={handleChange} />
            </Col>
            <Col xs={6} sm={6} md={6} lg={6} className="p-3">
              <Button variant="dark" type="submit" style={{ backgroundColor: '#9e2a2b' }}>Register</Button>
            </Col>
          </Row>
        </Form>
      </Container>
    </>
  );
};

export default Register
