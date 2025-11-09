import React, { useState } from "react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import ParticipantContext from "../context/Participants/ParticipantContext.js";
import "./Register.css";

const Register = () => {
  const { addParticipant } = useContext(ParticipantContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    twitterUser: "",
    occupation: "",
    avatarURL: "",
  });
  const [acceptTerms, setAcceptTerms] = useState(false);

  const avatars = Array.from({ length: 8 }, (_, i) => `avatar_${i + 1}.png`);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAvatarSelect = (avatarName) => {
    setFormData({
      ...formData,
      avatarURL: `/avatars/${avatarName}`,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.avatarURL) {
      alert("Por favor, selecciona un avatar");
      return;
    }

    if (!acceptTerms) {
      alert("Debes aceptar los términos y condiciones");
      return;
    }

    const response = await addParticipant(formData);
    if (response) {
      alert("Participante registrado exitosamente");
      setFormData({
        name: "",
        lastName: "",
        email: "",
        twitterUser: "",
        occupation: "",
        avatarURL: "",
      });
      setAcceptTerms(false);
      navigate("/participantes");
    } else {
      alert("Error al registrar participante");
    }
  };

  return (
    <>
      <div className="register-container">
        <div className="register-card">
          <h1>Registro de Participantes</h1>
          <p className="register-subtitle">
            Congreso en Tecnologías de la Información 2025
          </p>

          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label>Nombre(s): *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Ingresa tu nombre"
              />
            </div>

            <div className="form-group">
              <label>Apellidos: *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                placeholder="Ingresa tus apellidos"
              />
            </div>

            <div className="form-group">
              <label>Correo electrónico: *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="ejemplo@correo.com"
              />
            </div>

            <div className="form-group">
              <label>Usuario de Twitter:</label>
              <input
                type="text"
                name="twitterUser"
                value={formData.twitterUser}
                onChange={handleChange}
                placeholder="@usuario"
              />
            </div>

            <div className="form-group">
              <label>Ocupación: *</label>
              <input
                type="text"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                required
                placeholder="Ej: Estudiante, Desarrollador, etc."
              />
            </div>

            <div className="form-group">
              <label>Selecciona tu avatar: *</label>
              <div className="avatar-grid">
                {avatars.map((avatar, index) => (
                  <div
                    key={index}
                    className={`avatar-option ${
                      formData.avatarURL === `/avatars/${avatar}`
                        ? "selected"
                        : ""
                    }`}
                    onClick={() => handleAvatarSelect(avatar)}
                    role="button"
                    tabIndex={0}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") handleAvatarSelect(avatar);
                    }}
                  >
                    <img
                      src={`/avatars/${avatar}`}
                      alt={`Avatar ${index + 1}`}
                      className="avatar-image"
                    />
                    <span className="avatar-number">{index + 1}</span>
                  </div>
                ))}
              </div>
              {formData.avatarURL && (
                <div className="selected-avatar-preview">
                  <p>Avatar seleccionado:</p>
                  <img src={formData.avatarURL} alt="Avatar seleccionado" />
                </div>
              )}
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="checkbox-input"
                />
                <span>Acepto los términos y condiciones del congreso *</span>
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Guardar
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
