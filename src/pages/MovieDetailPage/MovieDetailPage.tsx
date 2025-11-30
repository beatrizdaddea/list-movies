import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaStar, FaArrowLeft, FaClock, FaCalendar, FaEdit, FaTrash } from "react-icons/fa";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { tmdbService } from "../../services/MovieService";
import EditMovieModal from "../../components/Modal/EditMovieModal";
import DeleteConfirmationModal from "../../components/Modal/DeleteConfirmationModal";
import toast from "react-hot-toast";
import { Movie } from "../../types";

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        
        // Primeiro verifica se é um filme customizado
        const customMovies: Movie[] = JSON.parse(localStorage.getItem("customMovies") || "[]");
        const customMovie = customMovies.find((m) => m.id.toString() === id);
        
        if (customMovie) {
          setMovie(customMovie);
          setError("");
        } else {
          // Se não for customizado, busca na API
          const data = await tmdbService.getMovieDetails(id);
          setMovie(data);
          setError("");
        }
      } catch (err) {
        setError("Erro ao carregar detalhes do filme.");
        console.error("Erro:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const handleToggleDarkMode = (): void => {
    setIsDarkMode((prev) => !prev);
  };

  const formatDate = (dateString: string): string => {
    if (!dateString) return "Data não informada";
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatRuntime = (minutes: number): string => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}min`;
  };

  const handleSaveEdit = (updatedMovie: Movie): void => {
    const customMovies: Movie[] = JSON.parse(localStorage.getItem("customMovies") || "[]");
    const index = customMovies.findIndex((m) => m.id === updatedMovie.id);
    
    if (index !== -1) {
      customMovies[index] = updatedMovie;
    } else {
      customMovies.push(updatedMovie);
    }
    
    localStorage.setItem("customMovies", JSON.stringify(customMovies));
    setMovie(updatedMovie);
    setIsEditModalOpen(false);
  };

  const handleDelete = (): void => {
    if (!movie) return;
    
    const customMovies: Movie[] = JSON.parse(localStorage.getItem("customMovies") || "[]");
    const updatedMovies = customMovies.filter((m) => m.id !== movie.id);
    localStorage.setItem("customMovies", JSON.stringify(updatedMovies));
    
    toast.success("Filme excluído com sucesso!");
    setIsDeleteModalOpen(false);
    navigate("/home");
  };

  // Verifica se é um filme customizado de duas formas:
  // 1. Pela propriedade isCustom
  // 2. Verificando se existe no localStorage
  const customMoviesInStorage: Movie[] = JSON.parse(localStorage.getItem("customMovies") || "[]");
  const isCustomMovie = movie?.isCustom === true || customMoviesInStorage.some(m => m.id.toString() === id);

  if (loading) {
    return (
      <div className={`min-h-screen ${isDarkMode ? "bg-black" : "bg-gray-50"}`}>
        <Header isDarkMode={isDarkMode} onToggleDarkMode={handleToggleDarkMode} />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto"></div>
            <p className={`mt-4 ${isDarkMode ? "text-white" : "text-gray-800"}`}>
              Carregando...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className={`min-h-screen ${isDarkMode ? "bg-black" : "bg-gray-50"}`}>
        <Header isDarkMode={isDarkMode} onToggleDarkMode={handleToggleDarkMode} />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <p className="text-red-500 mb-4">{error || "Filme não encontrado"}</p>
            <button
              onClick={() => navigate("/home")}
              className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
            >
              Voltar para Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const backdropUrl = tmdbService.getImageUrl(movie.backdrop_path, "original");
  const posterUrl = tmdbService.getImageUrl(movie.poster_path, "w500");

  return (
    <div className="min-h-screen w-full relative">
      {/* Background SVG com gradiente preto */}
      <div className="absolute inset-0 z-0">
        <img
          src="../../public/assets/background.svg"
          alt="Cinema Background"
          className="w-full h-full object-cover fixed"
        />
        {/* Gradiente preto sobre a imagem - da transparência ao preto sólido */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black fixed"></div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10">
        <Header isDarkMode={isDarkMode} onToggleDarkMode={handleToggleDarkMode} />

        {/* Backdrop com overlay */}
        <div className="relative h-96 md:h-[500px] overflow-hidden">
        {movie.backdrop_path ? (
          <>
            <img
              src={backdropUrl}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
          </>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-900 to-black"></div>
        )}

        {/* Botão Voltar */}
        <button
          onClick={() => navigate("/home")}
          className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 hover:bg-black/80 text-white px-4 py-2 rounded-lg transition backdrop-blur-sm"
        >
          <FaArrowLeft />
          <span>Voltar</span>
        </button>

        {/* Botões de Editar e Deletar (apenas para filmes customizados) */}
        {isCustomMovie && (
          <div className="absolute top-6 right-6 flex items-center gap-3">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="flex items-center gap-2 bg-purple-600/80 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition backdrop-blur-sm"
            >
              <FaEdit />
              <span>Editar</span>
            </button>
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="flex items-center gap-2 bg-red-600/80 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition backdrop-blur-sm"
            >
              <FaTrash />
              <span>Deletar</span>
            </button>
          </div>
        )}

        {/* Informações principais */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6">
            {/* Poster */}
            {movie.poster_path && (
              <img
                src={posterUrl}
                alt={movie.title}
                className="w-48 md:w-64 rounded-lg shadow-2xl hidden md:block"
              />
            )}

            {/* Detalhes */}
            <div className="flex-1">
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-lg text-gray-300 italic mb-4">{movie.tagline}</p>
              )}

              <div className="flex flex-wrap items-center gap-4 mb-4">
                {/* Rating */}
                {movie.vote_average > 0 && (
                  <div className="flex items-center gap-2 bg-yellow-500/20 px-3 py-1 rounded-full">
                    <FaStar className="text-yellow-400" />
                    <span className="text-white font-semibold">
                      {movie.vote_average.toFixed(1)}
                    </span>
                  </div>
                )}

                {/* Data de lançamento */}
                {movie.release_date && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <FaCalendar />
                    <span>{formatDate(movie.release_date)}</span>
                  </div>
                )}

                {/* Duração */}
                {movie.runtime && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <FaClock />
                    <span>{formatRuntime(movie.runtime)}</span>
                  </div>
                )}
              </div>

              {/* Gêneros */}
              {movie.genres && movie.genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="bg-purple-600/30 text-purple-200 px-3 py-1 rounded-full text-sm"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className={`max-w-7xl mx-auto px-6 md:px-12 py-8 ${
        isDarkMode ? "text-white" : "text-gray-800"
      }`}>
        {/* Sinopse */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Sinopse</h2>
          <p className={`text-lg leading-relaxed ${
            isDarkMode ? "text-gray-300" : "text-gray-700"
          }`}>
            {movie.overview || "Sem sinopse disponível."}
          </p>
        </div>

        {/* Informações adicionais */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Status */}
          {movie.status && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Status</h3>
              <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                {movie.status === "Released" ? "Lançado" : movie.status}
              </p>
            </div>
          )}

          {/* Idioma original */}
          {movie.original_language && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Idioma Original</h3>
              <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                {movie.original_language.toUpperCase()}
              </p>
            </div>
          )}

          {/* Orçamento */}
          {movie.budget && movie.budget > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Orçamento</h3>
              <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                ${movie.budget.toLocaleString()}
              </p>
            </div>
          )}

          {/* Receita */}
          {movie.revenue && movie.revenue > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Receita</h3>
              <p className={isDarkMode ? "text-gray-300" : "text-gray-700"}>
                ${movie.revenue.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        {/* Produtoras */}
        {movie.production_companies && movie.production_companies.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Produtoras</h3>
            <div className="flex flex-wrap gap-4">
              {movie.production_companies.map((company) => (
                <div
                  key={company.id}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    isDarkMode ? "bg-gray-800" : "bg-gray-100"
                  }`}
                >
                  {company.logo_path && (
                    <img
                      src={tmdbService.getImageUrl(company.logo_path, "w200")}
                      alt={company.name}
                      className="h-8 object-contain"
                    />
                  )}
                  <span>{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Modais */}
      <EditMovieModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveEdit}
        movie={movie}
        isDarkMode={isDarkMode}
      />
      
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        movieTitle={movie?.title}
        isDarkMode={isDarkMode}
      />
      </div>

      <Footer />
    </div>
  );
}
