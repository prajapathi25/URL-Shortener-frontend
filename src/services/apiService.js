
// client/src/services/apiService.js

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Create a shortened URL
 */
export const createShortUrl = async (longUrl) => {
  try {
    const token = localStorage.getItem('token');

    if (!token) {
      throw new Error('Please log in to shorten a URL.');
    }

    const response = await api.post(
      API_URL+'/shorten',
      { longUrl },
      {
        headers: {
          'x-auth-token': token,
        },
      }
    );

    return response.data;

  } catch (error) {
    console.error(
      'API Error: Failed to create short URL',
      error
    );

    if (error.response?.data) {
      throw error.response.data;
    }

    throw new Error(
      error.message ||
      'An unexpected error occurred. Please try again.'
    );
  }
};
