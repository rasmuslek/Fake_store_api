import { BASE_URL } from './index.js';

export const getProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`);

    if (!response.ok) {
      throw new Error('Ebaõnnestus');
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getProductsById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);

    if (!response.ok) {
      throw new Error('Ebaõnnestus');
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const createProduct = async (product) => {
  try {
    const response = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product), // <- body, not data
    });

    if (!response.ok) {
      throw new Error('Ebaõnnestus');
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const updateProduct = async (id, product) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product), // <- body, not data
    });

    if (!response.ok) {
      throw new Error('Ebaõnnestus');
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};