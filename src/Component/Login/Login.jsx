import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import eventBus from './eventBus';

const Login = () => {

  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value })
  }

  const handleFormSubmit = async (event) => {

    event.preventDefault();

    try {

      const response = await axios.post('http://localhost:3000/api/check-login-data', data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {

        console.log("login successful");
        eventBus.emit('updateBtn', true);
        navigate("/mainpage");

      }
      // else if (response.status === 400) {

      //   alert("INVALID USER");
      // } 
      else {
        console.log("error in login side");
      }

    } catch (error) {
      if (error.response) {
        if (error.response.status === 404) {
          alert("INVALID USER");
        } else {
          console.error("Unexpected error:", error.response);
          alert("INVALID USER");
        }
      } else {
        console.error("Network or server error:", error);
        alert("INVALID USER");
      }

    }
  }

  return (
    <>
      <Container className="mt-3 h-w">
        <Form onSubmit={handleFormSubmit}>
          <Row>
            <Col xs={6} sm={6} md={6} lg={6} className="text-end p-2">
              <Button variant="light">Login</Button>
            </Col>
            <Col xs={6} sm={6} md={6} lg={6} className="text-start p-2">
              <Link to={"/register"}>
                <Button variant="light">Register</Button>
              </Link>
            </Col>
            <Col sm={12} md={12} lg={12} className="p-3">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" name="email" value={data.email} onChange={handleChange} placeholder="Enter email" />
            </Col>
            <Col sm={12} md={12} lg={12} className="p-3">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" name="password" value={data.password} onChange={handleChange} placeholder="Password" />
            </Col>
            <Col xs={6} sm={6} md={6} lg={6} className="p-3">
              <Button variant="danger" type="submit" style={{ backgroundColor: '#9e2a2b' }}>Sign In</Button>
            </Col>
            <Col xs={6} sm={6} md={6} lg={6} className="p-3 forgot">
              <Link to={"/otp"}><a href="">Forgot Password?</a></Link>
            </Col>
          </Row>
        </Form>
      </Container>
    </>
  );
};

export default Login;
