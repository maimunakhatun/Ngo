
import React, { useState } from "react";
import Logo from "../assets/logo.png";
import { NavLink, Link } from "react-router-dom";

const MenuBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [show, setShow] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setShow(false);
  };

  return (
    <header className="container-fluid header-menu">
      <div className="row align-items-center">

        {/* Logo */}
        <div className="col-8 col-md-2 col-lg-2">
          <div className="logo mt-2">
            <img src={Logo} alt="Nourish Earth Logo" />
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="col-4 mobile-toggle">
          <button
            className="navbar-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
          </button>
        </div>

        {/* Navigation */}
        <div className={`col-md-8 col-lg-8 menu-column ${menuOpen ? "menu-open" : ""}`}>
          <div className="menu-area">
            <nav>
              <ul>
                <li>
                  <NavLink to="/" className="menutab" onClick={closeMenu}>
                    HOME
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/About" className="menutab" onClick={closeMenu}>
                    ABOUT US
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/Howitworks" className="menutab" onClick={closeMenu}>
                    HOW IT WORKS
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/Impact" className="menutab" onClick={closeMenu}>
                    IMPACT
                  </NavLink>
                </li>

                <li className="dropdown-parent">
                  <span
                    className="menutab dropdown-trigger"
                    onClick={() => setShow(!show)}
                  >
                    GET INVOLVED ▾
                  </span>

                  {show && (
                    <div className="dropdown-menu show">
                      <Link to="/donor" className="dropdown-item" onClick={closeMenu}>
                        As a Donor
                      </Link>
                      <Link to="/member" className="dropdown-item" onClick={closeMenu}>
                        As a Member
                      </Link>
                      <Link to="/volunteer" className="dropdown-item" onClick={closeMenu}>
                        As a Volunteer
                      </Link>
                    </div>
                  )}
                </li>

                <li>
                  <NavLink to="/Contact" className="menutab" onClick={closeMenu}>
                    CONTACT US
                  </NavLink>
                </li>

                <li className="mobile-donate">
                  <Link to="/donor" className="btn" onClick={closeMenu}>
                    Donate <i className="fa-regular fa-heart"></i>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Desktop Donate Button */}
        <div className="col-md-2 col-lg-2 top-right desktop-donate">
          <Link to="/donor">
            <button type="button" className="btn">
              Donate <i className="fa-regular fa-heart"></i>
            </button>
          </Link>
        </div>

      </div>
    </header>
  );
};

export default MenuBar;
