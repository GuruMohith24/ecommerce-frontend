const API_BASE_URL = 'http://localhost:8080/api';

export const productApi = {
    getAll: async (page = 0, size = 10) => {
        const response = await fetch(`${API_BASE_URL}/products?page=${page}&size=${size}`);
        if (!response.ok) throw new Error('Failed to fetch products');
        return response.json();
    },

    getById: async (id) => {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error('Product not found');
        return response.json();
    },

    search: async (keyword) => {
        const response = await fetch(`${API_BASE_URL}/products/search?keyword=${keyword}`);
        if (!response.ok) throw new Error('Search failed');
        return response.json();
    }
};

export const orderApi = {
    create: async (userId, items) => {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, items })
        });
        if (!response.ok) throw new Error('Failed to create order');
        return response.json();
    },

    getByUser: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/orders/user/${userId}`);
        if (!response.ok) throw new Error('Failed to fetch orders');
        return response.json();
    }
};

export const userApi = {
    create: async (userData) => {
        const response = await fetch(`${API_BASE_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        if (!response.ok) throw new Error('Failed to create user');
        return response.json();
    }
};
