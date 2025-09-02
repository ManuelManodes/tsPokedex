import React, { useState, useEffect } from 'react';
import { TransformedPokemon } from './types';
import { pokemonApi } from './services/api';
import PokemonCard from './components/ImageCard';
import PokemonModal from './components/ImageModal';
import Pagination from './components/Pagination';
import { Zap, Loader2 } from 'lucide-react';

function App() {
  const [pokemons, setPokemons] = useState<TransformedPokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPokemon, setSelectedPokemon] = useState<TransformedPokemon | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPokemons, setTotalPokemons] = useState(0);

  useEffect(() => {
    fetchPokemons(currentPage);
  }, [currentPage]);

  const fetchPokemons = async (page: number) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await pokemonApi.getPokemons(page, 20);
      setPokemons(response.data);
      setTotalPages(response.pagination.totalPages);
      setTotalPokemons(response.pagination.total);
    } catch (err) {
      setError('Error al cargar los Pokémon. Por favor, inténtalo de nuevo.');
      console.error('Error fetching pokemons:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePokemonClick = (pokemon: TransformedPokemon) => {
    setSelectedPokemon(pokemon);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPokemon(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading && pokemons.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando Pokémon...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Zap className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">PokéDex</h1>
            </div>
            <div className="text-sm text-gray-500">
              {totalPokemons > 0 && `${totalPokemons} Pokémon disponibles`}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
            <button
              onClick={() => fetchPokemons(currentPage)}
              className="mt-2 text-red-600 hover:text-red-800 underline"
            >
              Intentar de nuevo
            </button>
          </div>
        )}

        {/* Pokemon Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pokemons.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onPokemonClick={handlePokemonClick}
            />
          ))}
        </div>

        {/* Loading indicator for pagination */}
        {loading && pokemons.length > 0 && (
          <div className="text-center py-8">
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
          </div>
        )}

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>

      {/* Pokemon Modal */}
      <PokemonModal
        pokemon={selectedPokemon}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
