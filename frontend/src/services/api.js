const API_URL = 'http://localhost:5000/api';

async function request(path, options = {}) {
    const res = await fetch(`${API_URL}${path}`, {
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
        ...options,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        throw new Error(data.message || 'მოთხოვნის შეცდომა');
    }
    return data;
}

export const authenticateUser = (mode, payload) =>
    request(mode === 'login' ? '/auth/login' : '/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
    });

export const getGames = (userId) =>
    request(`/games?userId=${encodeURIComponent(userId)}`);

export const createGame = (gameData) =>
    request('/games', {
        method: 'POST',
        body: JSON.stringify(gameData),
    });

export const updateGameStatus = (gameId, status) =>
    request(`/games/${gameId}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
    });

export const deleteGameById = (gameId) =>
    request(`/games/${gameId}`, {
        method: 'DELETE',
    });