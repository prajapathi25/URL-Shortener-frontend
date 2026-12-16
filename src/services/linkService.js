// client/src/services/linkService.js

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const getUserLinks = async (token) => {
  const config = {
    headers: {
      'x-auth-token': token,
    },
  };

  try {
    const response = await axios.get(
      API_URL + 'links/my-links',
      config
    );

    return response.data;
  } catch (error) {
    console.error(
      'API Error: Failed to fetch user links',
      error
    );

    if (error.response && error.response.data) {
      throw error.response.data;
    }

    throw new Error(
      'An unexpected error occurred while fetching your links.'
    );
  }
};
