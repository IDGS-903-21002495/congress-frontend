import {
    GET_BADGE,
    GET_PARTICIPANTS,
    ADD_PARTICIPANT,
    SEARCH_PARTICIPANT
} from "../types.js";

export default (state, action) => {

    const { type, payload } = action;

    switch (type){
        case GET_PARTICIPANTS: 
            return {
                ...state, 
                participants: payload,
            }; 
        case ADD_PARTICIPANT:
            return {
                ...state,
                participants: [...state.participants, payload],
            };
        case SEARCH_PARTICIPANT:
            return {
                ...state,
                participants: payload,
            };
        case GET_BADGE:
            return {
                ...state,
                badge: payload,
            };
        default:
            return state;
    }
}