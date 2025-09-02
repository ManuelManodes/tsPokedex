import { Request, Response } from 'express';
import { PokemonService } from '../services/imageService';
import { PaginationParams } from '../types';

export class PokemonController {
  private pokemonService: PokemonService;

  constructor() {
    this.pokemonService = new PokemonService();
  }

  async getPokemons(req: Request, res: Response): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      
      const params: PaginationParams = { page, limit };
      const result = await this.pokemonService.getPokemons(params);
      
      res.json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Error interno del servidor'
      });
    }
  }

  async getPokemonById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const pokemon = await this.pokemonService.getPokemonById(id);
      
      res.json({
        data: pokemon,
        success: true
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        error: error instanceof Error ? error.message : 'Pokémon no encontrado'
      });
    }
  }
}
