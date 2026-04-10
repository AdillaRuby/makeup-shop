// src/services/api.js
// Service to fetch makeup products from the API using native fetch

const API_URL = 'http://makeup-api.herokuapp.com/api/v1/products.json';

/**
 * Fetches all makeup products from the API
 * @returns {Promise<Array>} Array of product objects
 */
export const fetchProducts = async () => {
  try {
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

