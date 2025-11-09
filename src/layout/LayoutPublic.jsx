import React from "react";
import { useNavigation } from "react-router-dom";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import "./LayoutPublic.css";

const LayoutPublic = () => {
  const navigation = useNavigation();
  return (
    <div className="layout-public">
      <Navbar></Navbar>
      <main className="main-content">
        {navigation.state === "loading" && (
            <div className="loading-spinner">
              <div className="spinner"></div>
              <p>Cargando...</p>
            </div>
        )}
        <Outlet></Outlet>
      </main>
      <footer className="footer">
        <p>&copy; 2025 Universidad Tecnológica de León - Congreso en Tecnologías de la Información 2025</p>
      </footer>
    </div>
  );
};

export default LayoutPublic;
