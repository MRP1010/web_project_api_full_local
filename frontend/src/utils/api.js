class Api {
  constructor(options) {
    this._baseUrl = options.baseUrl;
    this._headers = options.headers;
  }

  setToken(token) {
    this._headers["Authorization"] = `Bearer ${token}`;
  }

  _getHeaders() {
    const token = localStorage.getItem("jwt");
    if (token) {
      return {
        ...this._headers,
        Authorization: `Bearer ${token}`,
      };
    }
    return this._headers;
  }

  _checkResponse(res) {
    if (res.ok) {
      return res.json();
    }
    return Promise.reject(`Error: ${res.status}`);
  }

  getUserInfo() {
    return fetch(`${this._baseUrl}/users/me`, {
      headers: this._getHeaders(),
    }).then(this._checkResponse);
  }

  getInitialCards() {
    return fetch(`${this._baseUrl}/cards`, {
      headers: this._getHeaders(),
    }).then(this._checkResponse);
  }

  updateUserInfo({ name, about }) {
    return fetch(`${this._baseUrl}/users/me`, {
      method: "PATCH",
      headers: this._getHeaders(),
      body: JSON.stringify({
        name: name,
        about: about,
      }),
    }).then(this._checkResponse);
  }

  addCard({ name, link }) {
    return fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: this._getHeaders(),
      body: JSON.stringify({
        name: name,
        link: link,
      }),
    }).then(this._checkResponse);
  }

  changeLikeStatus(cardId, isLiked) {
    // isLiked es el estado actual antes de hacer clic
    // Si ya le gusta, mandamos DELETE, si no, mandamos PUT
    return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: isLiked ? "DELETE" : "PUT",
      headers: this._getHeaders(),
    }).then(this._checkResponse);
  }

  deleteCard(cardId) {
    return fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this._getHeaders(),
    }).then(this._checkResponse);
  }

  setUserAvatar({ avatar }) {
    return fetch(`${this._baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this._getHeaders(),
      body: JSON.stringify({
        avatar: avatar,
      }),
    }).then(this._checkResponse);
  }

  // Para encontrar el error
  _checkResponse(res) {
    if (res.ok) {
      return res.json();
    }
    // Si falla, leemos el JSON del error para ver qué escribimos mal
    return res.json().then((err) => {
      console.error("Detalle del error 400 desde el servidor:", err);
      return Promise.reject(
        `Error: ${res.status} - ${err.message || JSON.stringify(err)}`,
      );
    });
  }
}

// Creamos la instancia con tus credenciales
const api = new Api({
  baseUrl: "http://localhost:3001", // https://api.examplearound.chickenkiller.com   http://localhost:3000
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
