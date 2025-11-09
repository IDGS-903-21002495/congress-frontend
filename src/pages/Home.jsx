import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="logos-section">
          <div className="utl-logo">
            <img src="/logo_utl.png" alt="Universidad Tecnológica de León" />
          </div>
          
        </div>

        <div className="welcome-section">
          <h1 className="congress-title">Congreso de</h1>
          <h2 className="congress-subtitle">Tecnologías de la Información 2025</h2>
          <p className="congress-description">
            Únete al evento más importante de tecnología del año. 
            Conecta con expertos, descubre las últimas tendencias en tecnología
            y amplía tus conocimientos.
          </p>
        </div>

        <button className="enter-button" onClick={() => navigate("/participantes")}>
          Entrar
        </button>

        <div className="home-info">
          <p>8 de Noviembre, 2025</p>
          <p>Universidad Tecnológica de León</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
