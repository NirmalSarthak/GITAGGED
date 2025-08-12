import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import "./Searchbar.css";
import { IoIosSearch } from "react-icons/io";

const Searchbar = () => {
  return (
    <div classNameName="container d-flex justify-content-center align-items-center">
      <div className="input-group">
        <div className="input-group-append inc-btn">
          <button className="btn btn-outline-secondary cbtn" type="button">
            <IoIosSearch size={21} />
          </button>
        </div>
        <input class="form-control border-secondary py-2 sbar" type="text" placeholder="Search Products.."/>
      </div>
    </div>
  );
};

export default Searchbar;
