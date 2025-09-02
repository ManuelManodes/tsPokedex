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
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
