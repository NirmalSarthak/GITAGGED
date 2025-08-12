import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap/dist/css/bootstrap.min.css";
import { IoReorderThreeOutline } from "react-icons/io5";
import Searchbar from "../Searchbar/Searchbar";
import Offcannav from "../Offcannav/Offcannav";
import './Offcanvas1.css'

function Offcanvas1() {
  return (
    <div className="canva">
      <a
        class="btn"
        data-bs-toggle="offcanvas"
        href="#offcanvasExample"
        role="button"
        aria-controls="offcanvasExample"
      >
        <IoReorderThreeOutline size={28}/>
      </a>

      <div
      
        className="offcanvas offcanvas-start"
        tabindex="-1"
        id="offcanvasExample"
        aria-labelledby="offcanvasExampleLabel"
      >
        <div class="offcanvas-header">
          <button
            type="button"
            class="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div class="offcanvas-body">
            <Searchbar/>
            <Offcannav/>
        </div>
      </div>
    </div>
  );
}

export default Offcanvas1;
