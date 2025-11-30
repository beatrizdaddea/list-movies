import { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";
import { Movie } from "../../types";

interface AddMovieModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (movie: Movie) => void;
  movieToEdit?: Movie | null;
  isDarkMode: boolean;
}

export default function AddMovieModal({ isOpen, onClose, onSave, movieToEdit, isDarkMode }: AddMovieModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    overview: "",
    releaseDate: "",
    runtime: "",
    voteAverage: "",
    posterPath: "",
    backdropPath: "",
    genres: [] as string[],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const genres = [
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

  useEffect(() => {
    if (movieToEdit) {
      setFormData({
        title: movieToEdit.title || "",
        overview: movieToEdit.overview || "",
        releaseDate: movieToEdit.release_date || "",
        runtime: movieToEdit.runtime ? String(movieToEdit.runtime) : "",
        voteAverage: movieToEdit.vote_average ? String(movieToEdit.vote_average) : "",
        posterPath: movieToEdit.poster_path || "",
        backdropPath: movieToEdit.backdrop_path || "",
        genres: movieToEdit.genres?.map(g => g.id.toString()) || [],
      });
    } else {
      setFormData({
        title: "",
        overview: "",
        releaseDate: "",
        runtime: "",
        voteAverage: "",
        posterPath: "",
        backdropPath: "",
        genres: [],
      });
    }
    setErrors({});
  }, [movieToEdit, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Limpar erro do campo
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleGenreChange = (genreId: string) => {
    setFormData((prev) => {
      const genres = prev.genres.includes(genreId)
        ? prev.genres.filter((id) => id !== genreId)
        : [...prev.genres, genreId];
      return { ...prev, genres };
    });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Título é obrigatório";
    }

    if (!formData.releaseDate) {
      newErrors.releaseDate = "Data de lançamento é obrigatória";
    }

    if (!formData.runtime || Number(formData.runtime) <= 0) {
      newErrors.runtime = "Duração deve ser maior que zero";
    }

    if (formData.voteAverage && (Number(formData.voteAverage) < 0 || Number(formData.voteAverage) > 10)) {
      newErrors.voteAverage = "Avaliação deve estar entre 0 e 10";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Por favor, corrija os erros no formulário");
      return;
    }

    const movie: Movie = {
      id: movieToEdit?.id || Date.now(),
      title: formData.title,
      overview: formData.overview,
      release_date: formData.releaseDate,
      runtime: parseInt(formData.runtime),
      vote_average: parseFloat(formData.voteAverage) || 0,
      poster_path: formData.posterPath,
      backdrop_path: formData.backdropPath,
      genres: formData.genres.map((id) => ({
        id: parseInt(id),
        name: genres.find((g) => g.id === id)?.name || "",
      })),
      isCustom: true,
    };

    onSave(movie);

    // Verificar se é filme futuro para agendar lembrete
    const releaseDate = new Date(formData.releaseDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (releaseDate > today) {
      // Salvar lembrete
      const reminders = JSON.parse(localStorage.getItem("movieReminders") || "[]");
      reminders.push({
        movieId: movie.id,
        movieTitle: movie.title,
        releaseDate: formData.releaseDate,
        userEmail: localStorage.getItem("userEmail"),
      });
      localStorage.setItem("movieReminders", JSON.stringify(reminders));
      
      toast.success(
        `Filme ${movieToEdit ? "atualizado" : "adicionado"} com sucesso! Você receberá um lembrete na data de lançamento.`,
        { duration: 3000 }
      );
    } else {
      toast.success(`Filme ${movieToEdit ? "atualizado" : "adicionado"} com sucesso!`);
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div
        className={`relative w-full max-w-3xl rounded-lg shadow-2xl my-8 ${
          isDarkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between p-6 border-b ${
            isDarkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <h2 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-gray-800"}`}>
            {movieToEdit ? "Editar Filme" : "Adicionar Filme"}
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Título */}
            <div className="md:col-span-2">
              <label className={`block text-sm font-semibold mb-2 ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}>
                Título *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border transition ${
                  errors.title ? "border-red-500" : ""
                } ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
                } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="Nome do filme"
              />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>

            {/* Data de Lançamento */}
            <div>
              <label className={`block text-sm font-semibold mb-2 ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}>
                Data de Lançamento *
              </label>
              <input
                type="date"
                name="releaseDate"
                value={formData.releaseDate}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border transition ${
                  errors.releaseDate ? "border-red-500" : ""
                } ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white"
                    : "bg-white border-gray-300 text-gray-800"
                } focus:outline-none focus:ring-2 focus:ring-purple-500`}
              />
              {errors.releaseDate && <p className="text-red-500 text-xs mt-1">{errors.releaseDate}</p>}
            </div>

            {/* Duração */}
            <div>
              <label className={`block text-sm font-semibold mb-2 ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}>
                Duração (minutos) *
              </label>
              <input
                type="number"
                name="runtime"
                value={formData.runtime}
                onChange={handleChange}
                min="1"
                className={`w-full px-4 py-2 rounded-lg border transition ${
                  errors.runtime ? "border-red-500" : ""
                } ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
                } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="120"
              />
              {errors.runtime && <p className="text-red-500 text-xs mt-1">{errors.runtime}</p>}
            </div>

            {/* Avaliação */}
            <div className="md:col-span-2">
              <label className={`block text-sm font-semibold mb-2 ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}>
                Avaliação (0-10)
              </label>
              <input
                type="number"
                name="voteAverage"
                value={formData.voteAverage}
                onChange={handleChange}
                min="0"
                max="10"
                step="0.1"
                className={`w-full px-4 py-2 rounded-lg border transition ${
                  errors.voteAverage ? "border-red-500" : ""
                } ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
                } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="7.5"
              />
              {errors.voteAverage && <p className="text-red-500 text-xs mt-1">{errors.voteAverage}</p>}
            </div>

            {/* Sinopse */}
            <div className="md:col-span-2">
              <label className={`block text-sm font-semibold mb-2 ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}>
                Sinopse
              </label>
              <textarea
                name="overview"
                value={formData.overview}
                onChange={handleChange}
                rows={4}
                className={`w-full px-4 py-2 rounded-lg border transition ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
                } focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none`}
                placeholder="Descrição do filme..."
              />
            </div>

            {/* Gêneros */}
            <div className="md:col-span-2">
              <label className={`block text-sm font-semibold mb-2 ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}>
                Gêneros
              </label>
              <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <button
                    key={genre.id}
                    type="button"
                    onClick={() => handleGenreChange(genre.id)}
                    className={`px-3 py-1 rounded-full text-sm transition ${
                      formData.genres.includes(genre.id)
                        ? "bg-purple-600 text-white"
                        : isDarkMode
                        ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {genre.name}
                  </button>
                ))}
              </div>
            </div>

            {/* URL do Poster */}
            <div className="md:col-span-2">
              <label className={`block text-sm font-semibold mb-2 ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}>
                URL do Poster
              </label>
              <input
                type="url"
                name="posterPath"
                value={formData.posterPath}
                onChange={handleChange}
                className={`w-full px-4 py-2 rounded-lg border transition ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "bg-white border-gray-300 text-gray-800 placeholder-gray-500"
                } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                placeholder="https://exemplo.com/poster.jpg"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className={`flex items-center justify-end gap-3 mt-6 pt-6 border-t ${
            isDarkMode ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <button
              type="button"
              onClick={onClose}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                isDarkMode
                  ? "bg-gray-700 text-white hover:bg-gray-600"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition"
            >
              {movieToEdit ? "Salvar Alterações" : "Adicionar Filme"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
