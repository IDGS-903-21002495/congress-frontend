import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo y Título */}
        <div className="navbar-brand">
          <img
            src="./assets/logo_utl.png"
            alt="Logo UTL"
            className="navbar-logo"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          <div className="navbar-title">
            <h1>Congreso TIC's 2025</h1>
            <span className="navbar-subtitle">
              Universidad Tecnológica de León
            </span>
          </div>
        </div>

        <button
          className={`navbar-toggle ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <div className={`navbar-menu ${isMenuOpen ? "active" : ""}`}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={closeMenu}
          >
            Inicio
          </NavLink>
          <NavLink
            to="/participantes"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={closeMenu}
          >
            Participantes
          </NavLink>
          <NavLink
            to="/registro"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={closeMenu}
          >
            Registro
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
