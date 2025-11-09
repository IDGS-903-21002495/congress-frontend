import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ParticipantContext from "../context/Participants/ParticipantContext.js";
import "./Participants.css";

const Participants = () => {
  const { participants, getParticipants, searchParticipant } =
    useContext(ParticipantContext);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    getParticipants();
  }, [getParticipants]);

  const handleAvatarClick = (participantId) => {
    navigate(`/gafete/${participantId}`);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (searchTerm.trim() === "") {
      getParticipants();
    } else {
      await searchParticipant(searchTerm.trim());
    }
  };

  const handleClearSearch = () => {
    setSearchTerm("");
    getParticipants();
  };

  return (
    <div className="participants-container">
      <div className="participants-header">
        <h1>Participantes del Congreso</h1>
        <p className="participants-subtitle">
          Asistentes al Congreso TIC's 2025
        </p>

        <div className="search-section">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              className="search-input"
              placeholder="Buscar por nombre..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <button type="submit" className="search-btn">
              Buscar
            </button>
            {searchTerm && (
              <button
                type="button"
                className="clear-btn"
                onClick={handleClearSearch}
              >
                Limpiar
              </button>
            )}
          </form>
        </div>
      </div>

      {participants.length === 0 ? (
        <div className="no-participants">
          <p>No se encontraron participantes.</p>
          <button onClick={handleClearSearch} className="btn btn-primary">
            Ver todos
          </button>
        </div>
      ) : (
        <div className="participants-grid">
          {participants.map((participant, index) => (
            <div key={index} className="participant-card">
              <div
                className="participant-avatar"
                onClick={() => handleAvatarClick(participant.id)}
                style={{ cursor: "pointer" }}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === "Enter") handleAvatarClick(participant.id);
                }}
              >
                <img
                  src={participant.avatarURL}
                  alt={`${participant.fullName} Avatar`}
                  onError={(e) => {
                    e.target.src = "/avatars/avatar_1.png";
                  }}
                />
              </div>
              <div className="participant-info">
                <h2 className="participant-name">{participant.fullName}</h2>

                <p className="participant-twitter">
                  <span className="twitter-icon">
                    <img src="/twitter.png" alt="Twitter" />
                  </span>
                  {participant.twitterUser}
                </p>

                <p className="participant-occupation">
                  {participant.occupation}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Participants;
