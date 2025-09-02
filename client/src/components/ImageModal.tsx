import React from 'react';
import { TransformedPokemon } from '../types';
import { X, Zap, Star, Weight, Ruler, Download, Sparkles } from 'lucide-react';

interface PokemonModalProps {
  pokemon: TransformedPokemon | null;
  isOpen: boolean;
  onClose: () => void;
}

const PokemonModal: React.FC<PokemonModalProps> = ({ pokemon, isOpen, onClose }) => {
  if (!isOpen || !pokemon) return null;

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

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = pokemon.imageUrl;
    link.download = `${pokemon.name}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl font-bold text-gray-800">
              #{pokemon.id} {pokemon.displayName}
            </h2>
            <div className="flex items-center space-x-1">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-gray-600">{pokemon.baseExperience}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
          {/* Left Column - Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="bg-gradient-to-b from-gray-50 to-gray-100 rounded-lg p-4">
              <img
                src={pokemon.imageUrl}
                alt={pokemon.displayName}
                className="w-full h-auto rounded-lg"
              />
            </div>
            
            {/* Shiny Image */}
            {pokemon.shinyImageUrl && (
              <div className="bg-gradient-to-b from-yellow-50 to-yellow-100 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Sparkles className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold text-gray-800">Versión Shiny</span>
                </div>
                <img
                  src={pokemon.shinyImageUrl}
                  alt={`${pokemon.displayName} Shiny`}
                  className="w-full h-auto rounded-lg"
                />
              </div>
            )}
          </div>

          {/* Right Column - Info */}
          <div className="space-y-6">
            {/* Types */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Tipos</h3>
              <div className="flex flex-wrap gap-2">
                {pokemon.types.map((type) => (
                  <span
                    key={type}
                    className={`px-3 py-2 rounded-full text-sm font-medium text-white ${getTypeColor(type)}`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </span>
                ))}
              </div>
            </div>

            {/* Physical Stats */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Características Físicas</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Ruler className="w-5 h-5 text-blue-500" />
                  <span className="text-gray-600">Altura: {pokemon.height}m</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Weight className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">Peso: {pokemon.weight}kg</span>
                </div>
              </div>
            </div>

            {/* Abilities */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Habilidades</h3>
              <div className="space-y-2">
                {pokemon.abilities.map((ability, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">{ability.name}</span>
                    <div className="flex items-center space-x-2">
                      {ability.isHidden && (
                        <Star className="w-4 h-4 text-yellow-500" title="Habilidad oculta" />
                      )}
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        ability.isHidden 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {ability.isHidden ? 'Oculta' : 'Normal'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Base Stats */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Estadísticas Base</h3>
              <div className="space-y-3">
                {pokemon.stats.map((stat, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{stat.name}</span>
                      <span>{stat.value}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(stat.value / stat.maxValue) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50">
          <div className="flex items-center justify-between">
            <p className="text-gray-600 text-sm">{pokemon.description}</p>
            
            <button
              onClick={handleDownload}
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Descargar Imagen</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonModal;
