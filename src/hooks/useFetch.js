// src/hooks/useFetch.js
// Custom hook for fetching data with loading and error states

import { useState, useEffect } from 'react';
import { fetchProducts } from '../services/api.js';

/**
 * Custom hook to fetch makeup products
 * @returns {Object} { data, loading, error }
 */
export const useFetch = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const products = await fetchProducts();
        setData(products);
      } catch (err) {
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { data, loading, error };
};

