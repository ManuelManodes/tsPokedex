import axios from 'axios';
import { TransformedPokemon, PaginatedResponse } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const pokemonApi = {
  async getPokemons(page: number = 1, limit: number = 20): Promise<PaginatedResponse<TransformedPokemon>> {
    const response = await api.get(`/pokemon?page=${page}&limit=${limit}`);
    return response.data;
  },

  async getPokemonById(id: string): Promise<TransformedPokemon> {
    const response = await api.get(`/pokemon/${id}`);
    return response.data.data;
  },
};

export default api;
