export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonSprites {
  front_default: string;
  front_shiny: string;
  other: {
    'official-artwork': {
      front_default: string;
      front_shiny: string;
    };
    dream_world: {
      front_default: string;
    };
  };
}

export interface ExternalPokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  abilities: PokemonAbility[];
  types: PokemonType[];
  stats: PokemonStat[];
  sprites: PokemonSprites;
}

export interface TransformedPokemon {
  id: string;
  name: string;
  displayName: string;
  imageUrl: string;
  shinyImageUrl: string;
  types: string[];
  height: number;
  weight: number;
  baseExperience: number;
  abilities: {
    name: string;
    isHidden: boolean;
  }[];
  stats: {
    name: string;
    value: number;
    maxValue: number;
  }[];
  description: string;
  // 🆕 NUEVO CAMPO: RAREZA DEL POKÉMON
  rarity: string;
  // ⚡ NUEVO CAMPO: PODER TOTAL DEL POKÉMON
  powerLevel: number;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
