import React from 'react';
import { TransformedPokemon } from '../types';
import { Zap, Star, Eye, Weight, Ruler } from 'lucide-react';

interface PokemonCardProps {
  pokemon: TransformedPokemon;
  onPokemonClick: (pokemon: TransformedPokemon) => void;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onPokemonClick }) => {
  const getTypeColor = (type: string) => {
    const typeColors: { [key: string]: string } = {
      'normal': 'bg-gray-400',
      'fire': 'bg-red-500',
      'water': 'bg-blue-500',
      'electric': 'bg-yellow-400',
      'grass': 'bg-green-500',
      'ice': 'bg-blue-200',
      'fighting': 'bg-red-700',
      'poison': 'bg-purple-500',
      'ground': 'bg-yellow-600',
      'flying': 'bg-indigo-400',
      'psychic': 'bg-pink-500',
      'bug': 'bg-green-400',
      'rock': 'bg-yellow-800',
      'ghost': 'bg-purple-700',
      'dragon': 'bg-indigo-700',
      'dark': 'bg-gray-700',
      'steel': 'bg-gray-500',
      'fairy': 'bg-pink-300'
    };
    return typeColors[type] || 'bg-gray-400';
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative group cursor-pointer" onClick={() => onPokemonClick(pokemon)}>
        <img
          src={pokemon.imageUrl}
          alt={pokemon.displayName}
          className="w-full h-48 object-contain bg-gradient-to-b from-gray-50 to-gray-100 transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
          <Eye className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8" />
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-800">
            #{pokemon.id} {pokemon.displayName}
          </h3>
          <div className="flex items-center space-x-1">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span className="text-sm text-gray-600">{pokemon.baseExperience}</span>
          </div>
        </div>
        
        {/* Types */}
        <div className="flex flex-wrap gap-2 mb-3">
          {pokemon.types.map((type) => (
            <span
              key={type}
              className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getTypeColor(type)}`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </span>
          ))}
        </div>
        
        {/* Stats preview */}
        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
          <div className="flex items-center space-x-1">
            <Ruler className="w-3 h-3" />
            <span>{pokemon.height}m</span>
          </div>
          <div className="flex items-center space-x-1">
            <Weight className="w-3 h-3" />
            <span>{pokemon.weight}kg</span>
          </div>
        </div>
        
        {/* Abilities */}
        <div className="space-y-1">
          {pokemon.abilities.slice(0, 2).map((ability, index) => (
            <div key={index} className="flex items-center space-x-2 text-xs">
              <span className="text-gray-500">{ability.name}</span>
              {ability.isHidden && (
                <Star className="w-3 h-3 text-yellow-500" title="Habilidad oculta" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
