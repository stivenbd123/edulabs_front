import { API_URL } from './api.js';

export async function loginUser(email, password) {
    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json' // Lo que pediste, manual y explícito
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Error en las credenciales');
    }

    return data;
}

export async function registerUser(name, email, password, password_confirmation) {
    const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({ name, email, password, password_confirmation })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Error al registrar el usuario');
    }

    return data;
}