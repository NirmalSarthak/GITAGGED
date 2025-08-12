import React from "react";
import { FaHome } from "react-icons/fa";
import { LiaOpencart } from "react-icons/lia";
import { IoIosArrowDown } from "react-icons/io";
import { BsFillTelephoneFill } from "react-icons/bs";
import { FaBuilding } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Offcannav.css";
import Accordion from "react-bootstrap/Accordion";
import {Link} from 'react-router-dom';

const Offcannav = () => {


  return (
    <div className="container-fluid p-0" id="offmain">
      <div className="flex">
        <div className="uphead d-flex justify-content-between align-items-center">
          <div className="logo">
            <Link data-bs-dismiss="offcanvas" id="myBtn" to="/">
              <FaHome size={40} />
            </Link >
          </div>
          <div className="login">
            <div className="i1">
              <Link data-bs-dismiss="offcanvas" to="/">Login / Register</Link >
            </div>
          </div>
        </div>

        <div className="drop">
          <Accordion className="MainAc">
            <Accordion.Item eventKey="0" className="AI">
              <Accordion.Header className="Acli">
                <Link data-bs-dismiss="offcanvas" to="/">Grocery</Link >
              </Accordion.Header>
              <Accordion.Body>
                <div className="linksin d-flex flex-column Acli">
                  <Link data-bs-dismiss="offcanvas" to="/">Spices</Link >
                  <Link data-bs-dismiss="offcanvas" to="/">Cereals & Pulses</Link >
                </div>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1" className="AI">
              <Accordion.Header className="Acli"><Link data-bs-dismiss="offcanvas" to="/">Paintings</Link ></Accordion.Header>
              <Accordion.Body>
                <div className="linksin d-flex flex-column Acli">
                  <Link data-bs-dismiss="offcanvas" to="/">Airpan Art Uttarakhand</Link >
                  <Link data-bs-dismiss="offcanvas" to="/">Bengal Pattachitra</Link >
                </div>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2" className="AI">
              <Accordion.Header className="Acli"><Link to="/">Handicraft</Link ></Accordion.Header>
              <Accordion.Body>
                <div className="linksin d-flex flex-column Acli">
                  <Link data-bs-dismiss="offcanvas" to="/">Stone Craft</Link >
                  <Link data-bs-dismiss="offcanvas" to="/">Natural Craft</Link >
                </div>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="3" className="AI">
              <Accordion.Header className="Acli"><Link to="/">Handlooms & Textiles</Link ></Accordion.Header>
              <Accordion.Body>
                <div className="linksin d-flex flex-column Acli">
                  <Link data-bs-dismiss="offcanvas" to="/">Clothing</Link >
                  <Link data-bs-dismiss="offcanvas" to="/">Cotton</Link >
                </div>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="4" className="AI">
              <Accordion.Header className="Acli"><Link to="/">Accessories</Link ></Accordion.Header>
              <Accordion.Body>
                <div className="linksin d-flex flex-column Acli">
                  <Link data-bs-dismiss="offcanvas" to="/">Jwellery</Link >
                  <Link data-bs-dismiss="offcanvas" to="/">Jwellery by category</Link >
                </div>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="5" className="AI">
              <Accordion.Header className="Acli"><Link to="/linkeg">Home & Living</Link ></Accordion.Header>
              <Accordion.Body>
                <div className="linksin d-flex flex-column Acli">
                  <Link data-bs-dismiss="offcanvas" to="/">Home Linen</Link >
                  <Link data-bs-dismiss="offcanvas" to="/">Decor</Link >
                </div>
              </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="6" className="AI">
              <Accordion.Header className="Acli"><Link to="/">Wall Décor</Link ></Accordion.Header>
              <Accordion.Body>
                <div className="linksin d-flex flex-column Acli">
                  <Link data-bs-dismiss="offcanvas" to="/">Metal Craft Decor</Link >
                  <Link data-bs-dismiss="offcanvas" to="/">Fabric Craft Decor</Link >
                </div>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>
        <div className="info">
          <p className="need-as">Need Assistance?</p>
          <p className="cinfo">
            {" "}
            <span className="call">
              <BsFillTelephoneFill /> Call Us –
            </span>{" "}
            +91-9743482660 (10 Am – 7.30 Pm IST)
          </p>
          <p className="cinfo">
            {" "}
            <span className="build">
              <FaBuilding /> Visit Our Retail Store –
            </span>
            <a href="">Get Directions</a >
          </p>
        </div>
      </div>
    </div>
  );
};

export default Offcannav;
