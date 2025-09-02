import axios from 'axios';
import { ExternalPokemon, TransformedPokemon, PaginationParams, PaginatedResponse } from '../types';

export class PokemonService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2';
  private readonly maxPokemon = 151; // Limitamos a la primera generación para el ejemplo

  async getPokemons(params: PaginationParams): Promise<PaginatedResponse<TransformedPokemon>> {
    try {
      // Obtener lista de Pokémon
      const offset = (params.page - 1) * params.limit;
      const response = await axios.get(`${this.baseUrl}/pokemon?limit=${params.limit}&offset=${offset}`);
      
      // Obtener detalles de cada Pokémon
      const pokemonPromises = response.data.results.map((pokemon: any) => 
        axios.get(pokemon.url)
      );
      
      const pokemonResponses = await Promise.all(pokemonPromises);
      const pokemons = pokemonResponses.map(res => res.data);
      
      // Transformar datos
      const transformedPokemons = pokemons.map(pokemon => this.transformPokemon(pokemon));
      
      return {
        data: transformedPokemons,
        success: true,
        pagination: {
          page: params.page,
          limit: params.limit,
          total: Math.min(this.maxPokemon, response.data.count),
          totalPages: Math.ceil(Math.min(this.maxPokemon, response.data.count) / params.limit)
        }
      };
    } catch (error) {
      throw new Error(`Error al obtener Pokémon: ${error}`);
    }
  }

  async getPokemonById(id: string): Promise<TransformedPokemon> {
    try {
      const response = await axios.get<ExternalPokemon>(`${this.baseUrl}/pokemon/${id}`);
      return this.transformPokemon(response.data);
    } catch (error) {
      throw new Error(`Error al obtener Pokémon con ID ${id}: ${error}`);
    }
  }

  private transformPokemon(externalPokemon: ExternalPokemon): TransformedPokemon {
    // Capitalizar nombre
    const displayName = externalPokemon.name.charAt(0).toUpperCase() + externalPokemon.name.slice(1);
    
    // Obtener imagen oficial o sprite por defecto
    const imageUrl = externalPokemon.sprites.other['official-artwork']?.front_default || 
                    externalPokemon.sprites.other.dream_world?.front_default ||
                    externalPokemon.sprites.front_default;
    
    const shinyImageUrl = externalPokemon.sprites.other['official-artwork']?.front_shiny ||
                          externalPokemon.sprites.front_shiny;
    
    // Extraer tipos
    const types = externalPokemon.types.map(t => t.type.name);
    
    // Transformar habilidades
    const abilities = externalPokemon.abilities.map(ability => ({
      name: ability.ability.name.replace('-', ' ').split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' '),
      isHidden: ability.is_hidden
    }));
    
    // Transformar estadísticas
    const stats = externalPokemon.stats.map(stat => ({
      name: this.getStatDisplayName(stat.stat.name),
      value: stat.base_stat,
      maxValue: 255 // Valor máximo típico en Pokémon
    }));
    
    // Generar descripción
    const description = this.generatePokemonDescription(externalPokemon);
    
    // 🌟 Calcular rareza del Pokémon
    const rarity = this.calculatePokemonRarity(externalPokemon);
    
    // ⚡ Calcular poder total del Pokémon
    const powerLevel = this.calculatePowerLevel(externalPokemon);
    
    return {
      id: externalPokemon.id.toString(),
      name: externalPokemon.name,
      displayName,
      imageUrl,
      shinyImageUrl,
      types,
      height: externalPokemon.height / 10, // Convertir a metros
      weight: externalPokemon.weight / 10, // Convertir a kg
      baseExperience: externalPokemon.base_experience,
      abilities,
      stats,
      description,
      rarity, // 🌟 RAREZA
      powerLevel // ⚡ PODER TOTAL
    };
  }

  private getStatDisplayName(statName: string): string {
    const statNames: { [key: string]: string } = {
      'hp': '❤️ PS',
      'attack': '⚔️ Ataque',
      'defense': '🛡️ Defensa',
      'special-attack': '🔮 Ataque Especial',
      'special-defense': '✨ Defensa Especial',
      'speed': '🏃 Velocidad'
    };
    return statNames[statName] || statName;
  }

  private generatePokemonDescription(pokemon: ExternalPokemon): string {
    const typeNames = pokemon.types.map(t => t.type.name).join(' y ');
    const height = (pokemon.height / 10).toFixed(1);
    const weight = (pokemon.weight / 10).toFixed(1);
    
    // 🎨 DESCRIPCIÓN PERSONALIZADA Y DIVERTIDA
    const getRandomPhrase = () => {
      const phrases = [
        '¡Es súper genial!',
        '¡Un Pokémon increíble!',
        '¡Totalmente épico!',
        '¡Simplemente asombroso!',
        '¡Un verdadero campeón!',
        '¡Poder en estado puro!',
        '¡La envidia de otros Pokémon!',
        '¡Un compañero perfecto!'
      ];
      return phrases[Math.floor(Math.random() * phrases.length)];
    };
    
    return `¡${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} ${getRandomPhrase()} 🎮⚡
            
            Es de tipo ${typeNames} y tiene una altura de ${height}m. 
            Su peso es de ${weight}kg y su experiencia base es ${pokemon.base_experience} puntos.
            
            ¡Prepárate para la batalla! 🔥💪`;
  }

  // 🎨 FUNCIÓN PARA COLORES PERSONALIZADOS DE TIPOS
  private getTypeColor(type: string): string {
    const typeColors: { [key: string]: string } = {
      'normal': 'bg-gray-600 hover:bg-gray-700',
      'fire': 'bg-black-600 hover:bg-black-700 animate-pulse',
      'water': 'bg-blue-600 hover:bg-blue-700',
      'electric': 'bg-yellow-500 hover:bg-yellow-600',
      'grass': 'bg-green-600 hover:bg-green-700',
      'ice': 'bg-cyan-400 hover:bg-cyan-500',
      'fighting': 'bg-red-800 hover:bg-red-900',
      'poison': 'bg-purple-600 hover:bg-purple-700',
      'ground': 'bg-amber-600 hover:bg-amber-700',
      'flying': 'bg-indigo-500 hover:bg-indigo-600',
      'psychic': 'bg-pink-600 hover:bg-pink-700',
      'bug': 'bg-lime-500 hover:bg-lime-600',
      'rock': 'bg-amber-800 hover:bg-amber-900',
      'ghost': 'bg-purple-800 hover:bg-purple-900',
      'dragon': 'bg-indigo-800 hover:bg-indigo-900',
      'dark': 'bg-gray-800 hover:bg-gray-900',
      'steel': 'bg-slate-500 hover:bg-slate-600',
      'fairy': 'bg-pink-400 hover:bg-pink-500'
    };
    return typeColors[type] || 'bg-gray-400 hover:bg-gray-500';
  }

  // 🌟 FUNCIÓN PARA CALCULAR RAREZA DEL POKÉMON
  private calculatePokemonRarity(pokemon: ExternalPokemon): string {
    const totalStats = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
    
    if (totalStats > 500) return '🌟 LEGENDARIO 🌟';
    if (totalStats > 450) return '💎 MUY RARO 💎';
    if (totalStats > 400) return '✨ RARO ✨';
    if (totalStats > 350) return '⭐ COMÚN ⭐';
    return '🔰 BÁSICO 🔰';
  }

  // ⚡ FUNCIÓN PARA CALCULAR PODER TOTAL DEL POKÉMON
  private calculatePowerLevel(pokemon: ExternalPokemon): number {
    const totalStats = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
    return totalStats;
  }

  // 💬 FUNCIÓN PARA GENERAR FRASES MOTIVACIONALES
  private generateMotivationalQuote(pokemon: ExternalPokemon): string {
    const quotes = [
      '¡El poder está en ti! 💪',
      '¡Nunca te rindas! 🚀',
      '¡Eres más fuerte de lo que piensas! ⚡',
      '¡Cada batalla te hace más fuerte! 🔥',
      '¡La victoria está a tu alcance! 🏆',
      '¡Confía en tus habilidades! ✨',
      '¡Eres un verdadero guerrero! ⚔️',
      '¡El éxito está en el horizonte! 🌟'
    ];
    
    // Usar el ID del Pokémon para seleccionar una frase consistente
    const quoteIndex = pokemon.id % quotes.length;
    return quotes[quoteIndex];
  }

  // 🎭 FUNCIÓN PARA GENERAR NOMBRES ÉPICOS DE POKÉMON
  private generateEpicPokemonName(pokemon: ExternalPokemon): string {
    const baseName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
    const totalStats = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
    
    // Agregar títulos épicos basados en estadísticas
    if (totalStats > 500) {
      return `🔥 ${baseName} EL LEGENDARIO 🔥`;
    } else if (totalStats > 450) {
      return `💎 ${baseName} EL INVICTO 💎`;
    } else if (totalStats > 400) {
      return `✨ ${baseName} EL VALIENTE ✨`;
    } else if (totalStats > 350) {
      return `⭐ ${baseName} EL DESTACADO ⭐`;
    } else {
      return `🔰 ${baseName} EL APRENDIZ 🔰`;
    }
  }
}
