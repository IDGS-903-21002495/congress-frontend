import React, { useContext, useEffect } from "react";
import ParticipantContext from "../context/Participants/ParticipantContext";
import "./Badge.css";

const Badge = () => {
  const { badge, getBadge } = useContext(ParticipantContext);

  useEffect(() => {
    const pathParts = window.location.pathname.split("/");
    const id = pathParts[pathParts.length - 1];

    if (id && id !== "gafete") {
      getBadge(id);
    }
  }, [getBadge]);

  if (!badge) {
    return (
      <div className="badge-loading">
        <div className="loading-content">
          <div className="spinner-badge"></div>
          <p>Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="badge-container">
      <h1 className="badge-title">Gafete del Participante</h1>

      <div className="badge-wrapper">
        <div className="badge-side">
          <div className="badge-label">FRENTE</div>
          <div className="badge-card badge-front">
            <div className="badge-decorative-corner top-left"></div>
            <div className="badge-decorative-corner top-right"></div>
            <div className="badge-decorative-corner bottom-left"></div>
            <div className="badge-decorative-corner bottom-right"></div>

            <div className="badge-header">
              <img
                src="/logo_utl.png"
                alt="UTL Logo"
                className="badge-logo-small"
              />
              <div className="badge-header-text">
                <h3>CONGRESO TIC's</h3>
                <p>2025</p>
              </div>
            </div>

            <div className="badge-avatar-section">
              <div className="badge-avatar-container">
                <img
                  src={badge.avatarURL}
                  alt="Avatar"
                  className="badge-avatar"
                />
              </div>
            </div>

            <div className="badge-info-section">
              <h2 className="badge-name">
                {badge.name} {badge.lastName}
              </h2>
              <p className="badge-occupation">{badge.occupation}</p>
            </div>

            <div className="badge-footer"></div>
          </div>
        </div>

        <div className="badge-side">
          <div className="badge-label">REVERSO</div>
          <div className="badge-card badge-back">
            <div className="badge-decorative-corner top-left"></div>
            <div className="badge-decorative-corner top-right"></div>
            <div className="badge-decorative-corner bottom-left"></div>
            <div className="badge-decorative-corner bottom-right"></div>

            <div className="badge-back-header">
              <img
                src="/logo_utl.png"
                alt="UTL Logo"
                className="badge-logo-large"
              />
              <h3 className="badge-institution">
                Universidad Tecnológica de León
              </h3>
              <p className="badge-event-name">
                Congreso en Tecnologías de la Información
              </p>
              <span className="badge-year">2025</span>
            </div>

            <div className="badge-contact-section">
              <h4 className="contact-section-title">
                INFORMACIÓN DEL PARTICIPANTE
              </h4>

              <div className="contact-field">
                <div className="field-label">NOMBRE COMPLETO</div>
                <div className="field-value">
                  {badge.name} {badge.lastName}
                </div>
              </div>

              <div className="contact-field">
                <div className="field-label">CORREO ELECTRÓNICO</div>
                <div className="field-value">{badge.email}</div>
              </div>

              <div className="contact-field">
                <div className="field-label">TWITTER</div>
                <div className="field-value twitter-value">
                  <img
                    src="/twitter.png"
                    alt="Twitter"
                    className="twitter-icon-small"
                  />
                  {badge.twitterUser}
                </div>
              </div>

              <div className="contact-field">
                <div className="field-label">OCUPACIÓN</div>
                <div className="field-value">{badge.occupation}</div>
              </div>
            </div>
            <div className="badge-footer"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Badge;
