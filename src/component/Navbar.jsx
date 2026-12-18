import "./Navbar.css";
import { Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top Navbar */}
      <div className="top">
        <div className="top-nav">

          <div className="top-left">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/3/37/Jumpman_logo.svg"
              alt=""
            />
            <img
              src="https://logos-world.net/wp-content/uploads/2020/06/Converse-Logo.png"
              alt=""
            />
          </div>

          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li>|</li>
            <li><Link to="/store">Find a Store</Link></li>
            <li>|</li>
            <li><Link to="/help">Help</Link></li>
            <li>|</li>
            <li><Link to="/join">Join Us</Link></li>
            <li>|</li>
            <li><Link to="/signin">Sign In</Link></li>
          </ul>

        </div>
      </div>

      {/* Main Navbar */}

      <div className="main-nav">

        <div className="logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
            alt=""
          />
        </div>

        <ul className={open ? "menu active" : "menu"}>
          <li><Link to="/">Men</Link></li>
          <li><Link to="/">Women</Link></li>
          <li><Link to="/">Kids</Link></li>
          <li><Link to="/">Jordan</Link></li>
          <li><Link to="/">NikeSKIMS</Link></li>
          <li><Link to="/">Back to School</Link></li>
          <li><Link to="/">Sale</Link></li>


          
        </ul>


        <div className="right-icons">

          <div className="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search" />
          </div>

          <Heart size={24} />
          <ShoppingBag size={24} />

          <div className="hamburger">
            {open ? (
              <X size={28} onClick={() => setOpen(false)} />
            ) : (
              <Menu size={28} onClick={() => setOpen(true)} />
            )}
          </div>

        </div>
      </div>


    </>
  );
}

export default Navbar;