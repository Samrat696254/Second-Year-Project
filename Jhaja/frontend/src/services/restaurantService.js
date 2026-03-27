import api from './api';

export const getRestaurants = async () => {
  const { data } = await api.get('/restaurants');
  return data;
};

export const getRestaurantById = async (id) => {
  const { data } = await api.get(`/restaurants/${id}`);
  return data;
};

export const createRestaurant = async (restaurantData) => {
  const { data } = await api.post('/restaurants', restaurantData);
  return data;
};

export const addMenuItem = async (restaurantId, menuItemData) => {
  const { data } = await api.post(`/restaurants/${restaurantId}/menu`, menuItemData);
  return data;
};
