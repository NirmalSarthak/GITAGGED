import "bootstrap/dist/css/bootstrap.min.css";
import './Navbar.css';
import { FaHome } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import {Link} from 'react-router-dom';

function Navbar() {  
    return (
        <div className="list-all container-fluid d-flex justify-content-center align-items-center">
            <ul className="list1 d-flex justify-content-center">
                <li className="home">
                    <Link to="/"><FaHome size={48} /></Link>
                </li>
                <li>
                    <Link to="/linkeg">Grocery &nbsp;<IoIosArrowDown size={14} /></Link>
                    <ul className="submenu">
                        <li><Link to="/spices">Spices</Link></li>
                        <li><Link to="/linkeg" href="">Cereals & Pulses</Link></li>
                    </ul>
                </li>
                <li>
                    <Link to="/painting">Paintings &nbsp;<IoIosArrowDown size={14} /></Link>
                    <ul className="submenu">
                        <li><Link to="/linkeg">Airpan Art Uttarakhand</Link></li>
                        <li><Link to="/linkeg">Bengal Pattachitra</Link></li>
                    </ul>
                </li>
                <li>
                    <Link to="/handicraft">Handicraft &nbsp;<IoIosArrowDown size={14} /></Link>
                    <ul className="submenu">
                        <li><Link to="/linkeg">Stone Craft</Link></li>
                        <li><Link to="/linkeg">Natural Craft</Link></li>
                    </ul>
                </li>
                <li>
                    <Link to="/textiles">Handlooms & Textiles &nbsp;<IoIosArrowDown size={14} /></Link>
                    <ul className="submenu">
                        <li><Link to="/linkeg">Clothing</Link></li>
                        <li><Link to="/linkeg">Cotton</Link></li>
                    </ul>
                </li>
                <li>
                    <Link to="/linkeg">Accessories &nbsp;<IoIosArrowDown size={14} /></Link>
                    <ul className="submenu">
                        <li><Link to="/linkeg">Jewelry</Link></li>
                        <li><Link to="/linkeg">Jewelry by category</Link></li>
                    </ul>
                </li>
                <li>
                    <Link to="/linkeg">Home & Living &nbsp;<IoIosArrowDown size={14} /></Link>
                    <ul className="submenu">
                        <li><Link to="/linkeg">Home Linen</Link></li>
                        <li><Link to="/linkeg">Decor</Link></li>
                    </ul>
                </li>
                <li>
                    <Link to="/linkeg">Wall Décor &nbsp;<IoIosArrowDown size={14} /></Link>
                    <ul className="submenu">
                        <li><Link to="/linkeg">Metal Craft Decor</Link></li>
                        <li><Link to="/linkeg">Fabric Craft Decor</Link></li>
                    </ul>
                </li>                
            </ul>
        </div>
    );
}

export default Navbar;
