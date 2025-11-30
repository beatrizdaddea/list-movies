import { FaStar, FaImage } from "react-icons/fa";
import { tmdbService } from "../../services/MovieService";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Movie } from "../../types";

interface MovieCardProps {
  movie: Movie;
  isDarkMode?: boolean;
}

export default function MovieCard({ movie, isDarkMode = false }: MovieCardProps) {
  const [imageError, setImageError] = useState(false);
  const navigate = useNavigate();

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "Data não informada";
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const handleImageError = () => setImageError(true);

  const imageUrl = tmdbService.getImageUrl(movie.poster_path, "w300");

  const handleClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className={`relative rounded-lg overflow-hidden shadow hover:shadow-xl transition-all duration-300 cursor-pointer group ${
        isDarkMode 
          ? "bg-gray-800 border border-gray-700 hover:border-purple-500" 
          : "bg-white border border-gray-100 hover:border-purple-400"
      }`}
    >
      <div className={`relative h-72 overflow-hidden ${isDarkMode ? "bg-gray-700" : "bg-gray-200"}`}>
        {movie.poster_path && !imageError ? (
          <img
            src={imageUrl}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={handleImageError}
          />
        ) : (
          <div className={`w-full h-full flex flex-col items-center justify-center ${
            isDarkMode ? "bg-gray-700 text-gray-400" : "bg-gray-300 text-gray-500"
          }`}>
            <FaImage className="text-4xl mb-2" />
            <span className="text-xs text-center px-2">
              Imagem não disponível
            </span>
          </div>
        )}

        {/* Rating badge */}
        {movie.vote_average > 0 && (
          <div className="absolute top-2 right-2 bg-black/80 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            {movie.vote_average.toFixed(1)}
          </div>
        )}

        {/* Overlay no hover com porcentagem circular */}
        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          {movie.vote_average > 0 && (
            <div className="relative w-24 h-24">
              <svg className="transform -rotate-90 w-24 h-24">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  className="text-gray-700"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray={`${(movie.vote_average / 10) * 251.2} 251.2`}
                  className={movie.vote_average >= 7 ? "text-yellow-400" : movie.vote_average >= 5 ? "text-yellow-500" : "text-red-500"}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">
                  {Math.round(movie.vote_average * 10)}%
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-4">
        <h3 className={`font-bold text-base leading-tight mb-2 line-clamp-2 ${
          isDarkMode ? "text-white" : "text-gray-800"
        }`}>
          {movie.title}
        </h3>
        <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
          {formatDate(movie.release_date)}
        </p>
      </div>
    </div>
  );
}
