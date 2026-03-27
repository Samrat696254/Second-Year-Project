import api from './api';

export const getProducts = async () => {
    const { data } = await api.get('/products');
    return data.data; // Backend returns { success: true, data: [...] }
};

export const getProductById = async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data.data;
};
