import { Router } from 'express';
import { PokemonController } from '../controllers/imageController';

const router = Router();
const pokemonController = new PokemonController();

// Obtener lista de Pokémon con paginación
router.get('/', pokemonController.getPokemons.bind(pokemonController));

// Obtener Pokémon específico por ID
router.get('/:id', pokemonController.getPokemonById.bind(pokemonController));

export default router;
