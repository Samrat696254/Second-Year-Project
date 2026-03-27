import { useState, useEffect } from 'react';
import { getRestaurants } from '../services/restaurantService';

export const useRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    
    const fetchRestaurants = async () => {
      try {
        const data = await getRestaurants();
        if (mounted) {
          setRestaurants(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Failed to fetch restaurants');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchRestaurants();

    return () => {
      mounted = false;
    };
  }, []);

  return { restaurants, loading, error };
};
