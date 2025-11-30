import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { FilterOptions } from "../../types";

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterOptions) => void;
  isDarkMode: boolean;
}

export default function FilterModal({ isOpen, onClose, onApplyFilters, isDarkMode }: FilterModalProps) {
  const [filters, setFilters] = useState({
    minDuration: "",
    maxDuration: "",
    startDate: "",
    endDate: "",
    minRating: "",
    genre: "",
  });

  const genres = [
    { id: "", name: "Todos os gêneros" },
    { id: "28", name: "Ação" },
    { id: "12", name: "Aventura" },
    { id: "16", name: "Animação" },
    { id: "35", name: "Comédia" },
    { id: "80", name: "Crime" },
    { id: "99", name: "Documentário" },
    { id: "18", name: "Drama" },
    { id: "10751", name: "Família" },
    { id: "14", name: "Fantasia" },
    { id: "36", name: "História" },
    { id: "27", name: "Terror" },
    { id: "10402", name: "Música" },
    { id: "9648", name: "Mistério" },
    { id: "10749", name: "Romance" },
    { id: "878", name: "Ficção científica" },
    { id: "10770", name: "Cinema TV" },
    { id: "53", name: "Thriller" },
    { id: "10752", name: "Guerra" },
    { id: "37", name: "Faroeste" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleClear = () => {
    const clearedFilters = {
      minDuration: "",
      maxDuration: "",
      startDate: "",
      endDate: "",
      minRating: "",
      genre: "",
    };
    setFilters(clearedFilters);
    onApplyFilters(clearedFilters);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div
        className={`relative w-full max-w-2xl rounded-lg shadow-2xl ${
          isDarkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${
          isDarkMode ? "border-gray-700" : "border-gray-200"
        }`}>
          <h2 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"}`}>
            Filtros
          </h2>
          <button
            onClick={onClose}
            className={`p-2 rounded-full transition ${
              isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
            }`}
          >
            <FaTimes className={isDarkMode ? "text-gray-300" : "text-gray-600"} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {/* Duração */}
          <div className="mb-6">
            <label className={`block text-sm font-semibold mb-3 ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}>
              Duração (minutos) *
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs mb-1 ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}>
                  Mínimo
                </label>
                <input
                  type="number"
                  name="minDuration"
                  value={filters.minDuration}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  className={`w-full px-4 py-2 rounded-lg border transition ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                      : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
                  } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                />
              </div>
              <div>
                <label className={`block text-xs mb-1 ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}>
                  Máximo
                </label>
                <input
                  type="number"
                  name="maxDuration"
                  value={filters.maxDuration}
                  onChange={handleChange}
                  placeholder="300"
                  min="0"
                  className={`w-full px-4 py-2 rounded-lg border transition ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                      : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
                  } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                />
              </div>
            </div>
          </div>

          {/* Data de Lançamento */}
          <div className="mb-6">
            <label className={`block text-sm font-semibold mb-3 ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}>
              Data de Lançamento *
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs mb-1 ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}>
                  Data Início
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={filters.startDate}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border transition ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300 text-gray-800"
                  } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                />
              </div>
              <div>
                <label className={`block text-xs mb-1 ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}>
                  Data Fim
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={filters.endDate}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border transition ${
                    isDarkMode
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-300 text-gray-800"
                  } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                />
              </div>
            </div>
          </div>

          {/* Avaliação Mínima */}
          <div className="mb-6">
            <label className={`block text-sm font-semibold mb-3 ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}>
              Avaliação Mínima
            </label>
            <input
              type="number"
              name="minRating"
              value={filters.minRating}
              onChange={handleChange}
              placeholder="0.0"
              min="0"
              max="10"
              step="0.1"
              className={`w-full px-4 py-2 rounded-lg border transition ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
              } focus:outline-none focus:ring-2 focus:ring-purple-500`}
            />
          </div>

          {/* Gênero */}
          <div className="mb-6">
            <label className={`block text-sm font-semibold mb-3 ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}>
              Gênero
            </label>
            <select
              name="genre"
              value={filters.genre}
              onChange={handleChange}
              className={`w-full px-4 py-2 rounded-lg border transition ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-300 text-gray-800"
              } focus:outline-none focus:ring-2 focus:ring-purple-500`}
            >
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className={`flex items-center justify-end gap-3 p-6 border-t ${
          isDarkMode ? "border-gray-700" : "border-gray-200"
        }`}>
          <button
            onClick={handleClear}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              isDarkMode
                ? "bg-gray-700 text-white hover:bg-gray-600"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            Limpar Filtros
          </button>
          <button
            onClick={handleApply}
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition"
          >
            Aplicar Filtros
          </button>
        </div>
      </div>
    </div>
  );
}
