import axios from 'axios';
import { FETCH_USER } from './types';

export const getCurrentUser = () => async dispatch => {
  const response = await axios.get('/api/current_user');

  dispatch({ type: FETCH_USER, payload: response.data });
};

export const processPayment = paymentToken => async dispatch => {
  const response = await axios.post('/api/stripe', paymentToken);

  dispatch({ type: FETCH_USER, payload: response.data });
};

export const createSurvey = (formData, navigationHistory) => async dispatch => {
  const response = await axios.post('/api/surveys', formData);

  navigationHistory.push('/surveys');
  dispatch({ type: FETCH_USER, payload: response.data });
};
