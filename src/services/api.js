import axios from 'axios';

const BASE_URL = 'http://localhost:3001/reservas';

export const getReservations = () => axios.get(BASE_URL);
export const createReservation = (data) => axios.post(BASE_URL, data);
export const updateReservation = (id, data) => axios.put(`${BASE_URL}/${id}`, data);
export const deleteReservation = (id) => axios.delete(`${BASE_URL}/${id}`);