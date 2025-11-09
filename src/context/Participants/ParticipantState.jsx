import React, { useReducer, useCallback } from "react";
import axios from "axios";
import ParticipantContext from "./ParticipantContext.js";
import ParticipantReducer from "./ParticipantReducer";
import {
  GET_PARTICIPANTS,
  GET_BADGE,
  SEARCH_PARTICIPANT,
  ADD_PARTICIPANT,
} from "../types.js";

const ParticipantState = (props) => {
  // Estado inicial
  const initialState = {
    participants: [],
    badge: null,
  };

  const [state, dispatch] = useReducer(ParticipantReducer, initialState);

  const getParticipants = useCallback(async () => {
    const res = await axios.get(
      "https://congress-backend.onrender.com/api/listado"
    );
    console.log(res.data);
    dispatch({
      type: GET_PARTICIPANTS,
      payload: res.data,
    });
  }, []);

  const getBadge = useCallback(async (id) => {
    const res = await axios.get(
      `https://congress-backend.onrender.com/api/participante/${id}`
    );
    console.log(res.data);
    dispatch({
      type: GET_BADGE,
      payload: res.data,
    });
  }, []);

  const addParticipant = useCallback(async (participant) => {
    try {
      const res = await axios.post(
        "https://congress-backend.onrender.com/api/registro",
        participant
      );
      console.log("Participante agregado");
      if (res.status === 201) {
        dispatch({
          type: ADD_PARTICIPANT,
          payload: res.data,
        });
        return res.data;
      }
    } catch (error) {
      console.error("Error al agregar participante:", error);
      return null;
    }
  }, []);

  const searchParticipant = useCallback(async (name) => {
    try {
      const res = await axios.get(
        `https://congress-backend.onrender.com/api/listado/search?name=${name}`
      );
      console.log(res.data);
      dispatch({
        type: SEARCH_PARTICIPANT,
        payload: res.data,
      });
    } catch (error) {
      console.error("Error al buscar participante:", error);
      return null;
    }
  }, []);

  return (
    <ParticipantContext.Provider
      value={{
        participants: state.participants,
        badge: state.badge,
        getParticipants,
        getBadge,
        addParticipant,
        searchParticipant,
      }}
    >
      {props.children}
    </ParticipantContext.Provider>
  );
};

export default ParticipantState;
