import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Form from "react-bootstrap/Form";

const Checkout = () => {
  

  return (
    <>
      {/* heading-section  */}
      <Container className="d-flex justify-content-between">
        <div>
          <img
            className="gitagged"
            src="https://www.gitagged.com/wp-content/uploads/2021/02/GiTAGGED-Logo.svg"
            alt=""
          />
          <div className="subtitle">I AM INDIA मैं भारत हूँ ನಾನೇ ಭಾರತ</div>
        </div>
        <div className="checkout">Checkout</div>
      </Container>
      <hr className="full-width-hr" />

      {/* body-section  */}

      <Container>
        <Row>
          <Col
            sm={12}
            md={12}
            lg={12}
            className="bg-color d-flex justify-content-center align-items-center"
          >
            Returning customer?
            <a href="#" className="click-login">
              {" "}
              Click here to login
            </a>
          </Col>
        </Row>
        <Row className="gx-5 mt-5">
          {/* Billing detials section */}
          <Col sm={12} md={12} lg={12} xl={6}>
            <Row>
              <Col
                sm={12}
                md={12}
                lg={12}
                xl={12}
                className=" text-light billing"
              >
                Billing details
              </Col>
              <Col sm={12} md={12} lg={12} xl={6} className="fw-semibold pt-4">
                <Form.Label>First name</Form.Label>
                <Form.Control type="text" placeholder="" />
              </Col>
              <Col sm={12} md={12} lg={12} xl={6} className="fw-semibold pt-4">
                <Form.Label>Last name</Form.Label>
                <Form.Control type="text" placeholder="" />
              </Col>
              <Col sm={12} md={12} lg={12} xl={12} className="fw-semibold pt-4">
                <Form.Label>State</Form.Label>
                <Form.Select aria-label="Default select example">
                  <option>Maharashtra</option>
                  <option value="1">Gujrat</option>
                  <option value="2">Madhya Pradesh</option>
                  <option value="3">Bihar</option>
                </Form.Select>
              </Col>
              <Col sm={12} md={12} lg={12} xl={12} className="fw-semibold pt-4">
                <Form.Label>Town / City </Form.Label>
                <Form.Control type="text" />
              </Col>
              <Col sm={12} md={12} lg={12} xl={12} className="fw-semibold pt-4">
                <Form.Label>Street address </Form.Label>
                <Form.Control
                  className="address"
                  type="text"
                  placeholder="House number and street name"
                />
              </Col>
              <Col sm={12} md={12} lg={12} xl={12} className="fw-semibold pt-4">
                <Form.Label>PIN code </Form.Label>
                <Form.Control type="number" />
              </Col>
              <Col sm={12} md={12} lg={12} xl={12} className="fw-semibold pt-4">
                <Form.Label>Mobile Number</Form.Label>
                <Container fluid className="d-flex align-items-center p-0">
                  <div>+91</div>
                  <div className="w-100 input-mar">
                    <Form.Control
                      id="mobileNumber"
                      type="tel"
                      pattern="[6-9][0-9]{9}"
                      title="Mobile number should start with 6, 7, 8, or 9 and must be 10 digits long"
                      required
                    />
                  </div>
                </Container>
              </Col>
              <Col sm={12} md={12} lg={12} xl={12} className="fw-semibold pt-4">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" />
              </Col>
              <Col sm={12} md={12} lg={12} xl={12} className="fw-semibold pt-4">
                <Form.Check type="checkbox" label="Create an account ?" />
              </Col>
              <Col sm={12} md={12} lg={12} xl={12} className="fw-semibold pt-4">
                <hr className="full-width-hr" />
              </Col>
              <Col sm={12} md={12} lg={12} xl={12} className="fw-semibold pt-4">
                <Form.Group
                  className="mb-3"
                  controlId="exampleForm.ControlTextarea1"
                >
                  <Form.Label>Order notes (optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    placeholder="Notes about your order, e.g. special notes for delivery."
                    rows={3}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Col>

          {/* Your order section  */}
          <Col sm={12} md={12} lg={12} xl={6}>
            <Row>
              <Col
                sm={12}
                md={12}
                lg={12}
                xl={12}
                className=" text-light order"
              >
                Your order
              </Col>
              <Col sm={12} md={12} lg={12} xl={12}>
               
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Checkout;
