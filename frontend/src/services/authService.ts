import axios from 'axios'

const API_URL = '/api'

export const authService = {
  async login(email: string, password: string) {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password })
    return response.data
  },

  async signup(data: any) {
    const response = await axios.post(`${API_URL}/auth/signup`, data)
    return response.data
  },

  async verifyToken(token: string) {
    const response = await axios.get(`${API_URL}/auth/verify`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  }
}

