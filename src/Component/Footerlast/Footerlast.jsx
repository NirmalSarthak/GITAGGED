import React from "react";
import "./Footerlast.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { IoLogoYoutube } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const Footerlast = () => {
  return (
    <Container fluid className="foot-color">
      <Row className="frow" >
        <div className="eight">
          <Col className="img1 wh">
            <img src="Images/GiTAGGED-Logo-Last.png" alt="" />
          </Col>

          <Col>
            <div className="d-flex flex-column align-items-start wh">
              <div className="githead">
                <h4>GiTAGGED</h4>
              </div>
              <div className="gitlist">
                <ul className="d-flex flex-column align-items-start pa">
                  <li>
                    <a href="/about">About Us</a>
                  </li>
                  <li>
                    <a href="/contact">Contact Us</a>
                  </li>
                  <li> 
                    <a href="">Customer Help & FAQ's</a>
                  </li>
                  <li>
                    <a href="">Privacy Policy</a>
                  </li>
                </ul>
              </div>
            </div>
          </Col>

          <Col>
            <div className="d-flex flex-column align-items-start pa wh">
              <div className="githead">
                <h4>CONTACT</h4>
              </div>
              <div className="gitlist">
                <ul className="d-flex flex-column align-items-start">
                  <li>✆ HQ : +91 7353011117</li>
                  <li>✆ Sales : +91 9743482660</li>
                  <li>✆ Care: +91 9743482660</li>
                  <li>✉️ care@gitagged.com</li>
                </ul>
              </div>
            </div>
          </Col>

          <Col>
            <div className="d-flex flex-column pa wh">
              <div className="Medialogo d-flex">
                <a href="#" className="yt">
                  <div className="youtube">
                    <IoLogoYoutube size={28} className="ycolor" />
                  </div>
                </a>

                <a href="#" className="fc">
                  <div className="facebook">
                    <FaFacebook size={28} className="fcolor" />
                  </div>
                </a>

                <a href="#" className="in">
                  <div className="insta">
                    <FaInstagram size={28} className="icolor" />
                  </div>
                </a>
              </div>
              <div className="ratingimg d-flex justify-content-start">
                <img src="../../assets/images/Reviews-Ratings.png" alt="Review" />
              </div>
            </div>
          </Col>
        </div>
      </Row>

      <Row>
        <Col>
          <div className="footline">
            © GiTAGGED | Geographical Indications Tagged World Premium Products
            Pvt Ltd (2016-2025)
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Footerlast;
