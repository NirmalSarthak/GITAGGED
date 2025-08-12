import React from "react";
import "./UpperNav.css";
import "bootstrap/dist/css/bootstrap.min.css";
import img44 from "../../assets/images/GiTAGGED-Logo.svg";
import Offcanvas1 from "../Offcanvas1/Offcanvas1";
import Searchbar from "../Searchbar/Searchbar";
import { IoIosArrowDown } from "react-icons/io";
import { PiShoppingCartLight } from "react-icons/pi";
import { Link } from "react-router-dom";
import Navbardemo from "../Login/Navbardemo";

function UpperNav() {
  return (
    <div className="upnav-main">
      <div className="Upnav">
        <div className="offcanasA">
          <Offcanvas1 />
        </div>
        <div className="Logo">
          <img src={img44} alt="GittagedLogo" className="logoimg" />
          <div className="logodesc d-flex">
            <p className="inpara">
              I AM INDIA &nbsp;&nbsp; मैं भारत हूँ &nbsp;&nbsp; ನಾನೇ ಭಾರತ
            </p>
          </div>
        </div>
        <div className="searchbar">
          <Searchbar />
        </div>
        <div className="btn-section">
          <div className="linkbtn1">
            <Link to="/login" className="pt-0"><Navbardemo/></Link>
          </div>
          <div className="linkbtn1">
            <Link to="/">
              Your Cart <IoIosArrowDown />
            </Link>
          </div>
        </div>
        <div className="CartLogo">
          <Link to="/">
          <PiShoppingCartLight size={28}/>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default UpperNav;
