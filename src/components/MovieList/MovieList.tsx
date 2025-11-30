import { useState, useEffect } from "react";
import { FaSearch, FaFilter, FaPlus } from "react-icons/fa";
import MovieCard from "../MovieCard/MovieCard";
import FilterModal from "../Modal/FilterModal";
import AddMovieModal from "../Modal/AddMovieModal";
import { tmdbService } from "../../services/MovieService";
import type { Movie, FilterOptions } from "../../types";

interface MovieListProps {
  isDarkMode?: boolean;
}

export default function MovieList({ isDarkMode = false }: MovieListProps) {
  const [allMovies, setAllMovies] = useState<Movie[]>([]);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
  const [customMovies, setCustomMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState<boolean>(false);
  const [isAddMovieModalOpen, setIsAddMovieModalOpen] = useState<boolean>(false);
  const [activeFilters, setActiveFilters] = useState<FilterOptions | null>(null);
  const itemsPerPage = 10;

  // Buscar filmes da API
  const fetchMovies = async () => {
    try {
      setLoading(true);
      const data = await tmdbService.getPopularMovies(1);
      const data2 = await tmdbService.getPopularMovies(2);
      const data3 = await tmdbService.getPopularMovies(3);
      
      const allMoviesData = [
        ...data.results,
        ...data2.results,
        ...data3.results,
      ];

      setAllMovies(allMoviesData);
      setError("");
    } catch (err) {
      setError("Erro ao carregar filmes. Tente novamente.");
      console.error("Erro ao buscar filmes:", err);
    } finally {
      setLoading(false);
    }
  };

  // Carregar filmes customizados do localStorage
  useEffect(() => {
    const saved = localStorage.getItem("customMovies");
    if (saved) {
      setCustomMovies(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, []);

  // Aplicar busca e filtros
  useEffect(() => {
    let result = [...allMovies, ...customMovies];

    // Aplicar busca
    if (searchQuery.trim() !== "") {
      result = result.filter((movie) =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Aplicar filtros
    if (activeFilters) {
      // Filtro de duração
      if (activeFilters.minDuration) {
        const minDur = typeof activeFilters.minDuration === 'string' 
          ? parseInt(activeFilters.minDuration) 
          : activeFilters.minDuration;
        result = result.filter(
          (movie) => (movie.runtime || 0) >= minDur
        );
      }
      if (activeFilters.maxDuration) {
        const maxDur = typeof activeFilters.maxDuration === 'string' 
          ? parseInt(activeFilters.maxDuration) 
          : activeFilters.maxDuration;
        result = result.filter(
          (movie) => (movie.runtime || 0) <= maxDur
        );
      }

      // Filtro de data
      if (activeFilters.startDate) {
        result = result.filter(
          (movie) => (movie.release_date || '') >= activeFilters.startDate!
        );
      }
      if (activeFilters.endDate) {
        result = result.filter(
          (movie) => (movie.release_date || '') <= activeFilters.endDate!
        );
      }

      // Filtro de avaliação
      if (activeFilters.minRating) {
        const minRat = typeof activeFilters.minRating === 'string' 
          ? parseFloat(activeFilters.minRating) 
          : activeFilters.minRating;
        result = result.filter(
          (movie) => (movie.vote_average || 0) >= minRat
        );
      }

      // Filtro de gênero
      if (activeFilters.genre) {
        result = result.filter((movie) =>
          movie.genres?.some((g) => g.id.toString() === activeFilters.genre) ||
          movie.genre_ids?.includes(parseInt(activeFilters.genre!))
        );
      }
    }

    setFilteredMovies(result);
    setCurrentPage(1);
  }, [searchQuery, allMovies, customMovies, activeFilters]);

  const handleApplyFilters = (filters: FilterOptions) => {
    setActiveFilters(filters);
  };

  const handleSaveMovie = (movie: Movie) => {
    const updated = customMovies.some((m) => m.id === movie.id)
      ? customMovies.map((m) => (m.id === movie.id ? movie : m))
      : [...customMovies, movie];

    setCustomMovies(updated);
    localStorage.setItem("customMovies", JSON.stringify(updated));
  };

  // Calcular filmes da página atual
  const indexOfLastMovie = currentPage * itemsPerPage;
  const indexOfFirstMovie = indexOfLastMovie - itemsPerPage;
  const currentMovies = filteredMovies.slice(indexOfFirstMovie, indexOfLastMovie);
  const totalPages = Math.ceil(filteredMovies.length / itemsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (error) {
    return (
      <main className={`px-8 py-10 ${isDarkMode ? "bg-black" : "bg-white"}`}>
        <div className="text-center text-red-500">
          <p>{error}</p>
          <button
            onClick={fetchMovies}
            className="mt-4 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            Tentar Novamente
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className={`px-4 sm:px-8 py-10 min-h-screen ${isDarkMode ? "bg-black" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto">
        {/* Barra de Pesquisa e Ações */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            {/* Campo de busca */}
            <div className="relative flex-1 w-full">
              <FaSearch className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${
                isDarkMode ? "text-gray-400" : "text-gray-500"
              }`} />
              <input
                type="text"
                placeholder="Pesquise por filmes"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-12 pr-4 py-3 rounded-lg border transition ${
                  isDarkMode 
                    ? "bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500" 
                    : "bg-white border-gray-300 text-gray-800 placeholder-gray-500 focus:border-purple-400"
                } focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
              />
            </div>

            {/* Botões de ação */}
            <div className="flex gap-3 w-full md:w-auto">
              <button
                onClick={() => setIsFilterModalOpen(true)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition flex-1 md:flex-initial justify-center ${
                  isDarkMode
                    ? "bg-gray-800 text-white border border-gray-700 hover:bg-gray-700"
                    : "bg-white text-gray-800 border border-gray-300 hover:bg-gray-50"
                }`}
              >
                <FaFilter />
                <span>Filtros</span>
              </button>

              <button
                onClick={() => setIsAddMovieModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition flex-1 md:flex-initial justify-center"
              >
                <FaPlus />
                <span>Adicionar Filme</span>
              </button>
            </div>
          </div>

          {/* Contador de resultados */}
          <p className={`mt-4 text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
            {filteredMovies.length} {filteredMovies.length === 1 ? "filme encontrado" : "filmes encontrados"}
            {activeFilters && Object.values(activeFilters).some(v => v !== "") && (
              <span className="ml-2 text-purple-500">
                (filtros ativos)
              </span>
            )}
          </p>
        </div>

        {/* Loading skeleton */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[...Array(10)].map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className={`${isDarkMode ? "bg-gray-700" : "bg-gray-300"} h-72 rounded-lg mb-3`}></div>
                <div className={`${isDarkMode ? "bg-gray-700" : "bg-gray-300"} h-4 rounded mb-2`}></div>
                <div className={`${isDarkMode ? "bg-gray-700" : "bg-gray-300"} h-3 rounded w-3/4`}></div>
              </div>
            ))}
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="text-center py-20">
            <p className={`text-lg ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
              {searchQuery || activeFilters
                ? "Nenhum filme encontrado com os critérios selecionados"
                : "Nenhum filme disponível"}
            </p>
          </div>
        ) : (
          <>
            {/* Grid de filmes */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-8">
              {currentMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isDarkMode={isDarkMode}
                />
              ))}
            </div>

            {/* Paginação */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 flex-wrap">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded transition ${
                    currentPage === 1
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-purple-600 text-white hover:bg-purple-700"
                  }`}
                >
                  Anterior
                </button>

                {[...Array(totalPages)].map((_, index) => {
                  const pageNumber = index + 1;
                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => handlePageChange(pageNumber)}
                        className={`w-10 h-10 rounded transition ${
                          currentPage === pageNumber
                            ? "bg-purple-600 text-white"
                            : isDarkMode
                            ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        }`}
                      >
                        {pageNumber}
                      </button>
                    );
                  } else if (
                    pageNumber === currentPage - 2 ||
                    pageNumber === currentPage + 2
                  ) {
                    return (
                      <span key={pageNumber} className={isDarkMode ? "text-gray-400" : "text-gray-500"}>
                        ...
                      </span>
                    );
                  }
                  return null;
                })}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded transition ${
                    currentPage === totalPages
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-purple-600 text-white hover:bg-purple-700"
                  }`}
                >
                  Próxima
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Modals */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApplyFilters={handleApplyFilters}
        isDarkMode={isDarkMode}
      />

      <AddMovieModal
        isOpen={isAddMovieModalOpen}
        onClose={() => setIsAddMovieModalOpen(false)}
        onSave={handleSaveMovie}
        isDarkMode={isDarkMode}
      />
    </main>
  );
}
