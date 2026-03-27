import api from './api';

export const placeOrder = async (orderData) => {
    const { data } = await api.post('/orders', orderData);
    return data.data;
};

export const getAllOrders = async () => {
    const { data } = await api.get('/orders');
    return data.data;
};

export const getOrders = getAllOrders; // Alias for backward compatibility

export const getUserOrders = async (userId) => {
    const { data } = await api.get(`/orders/user/${userId}`);
    return data.data;
};

export const updateOrderStatus = async (orderId, status) => {
    const { data } = await api.put(`/orders/${orderId}/status`, { status });
    return data;
};
