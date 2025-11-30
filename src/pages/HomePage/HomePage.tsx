import { useState, useEffect } from "react";
import Header from "../../components/Header/Header";
import MovieList from "../../components/MovieList/MovieList";
import Footer from "../../components/Footer/Footer";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function HomePage() {
  const navigate = useNavigate();

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  // Verificar lembretes de filmes
  useEffect(() => {
    const checkMovieReminders = () => {
      const reminders = JSON.parse(localStorage.getItem("movieReminders") || "[]");
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const todayStr = today.toISOString().split("T")[0];

      // Verificar se há lembretes para hoje
      const todayReminders = reminders.filter((r) => r.releaseDate === todayStr);

      todayReminders.forEach((reminder) => {
        toast.success(
          `🎬 Lançamento hoje: ${reminder.movieTitle}!`,
          { duration: 5000 }
        );
      });

      // Remover lembretes processados
      if (todayReminders.length > 0) {
        const updatedReminders = reminders.filter(
          (r) => r.releaseDate !== todayStr
        );
        localStorage.setItem("movieReminders", JSON.stringify(updatedReminders));
      }
    };

    checkMovieReminders();
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen w-full relative flex flex-col transition-colors duration-300">
      {/* Background SVG com gradiente preto */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/background.svg"
          alt="Cinema Background"
          className="w-full h-full object-cover"
        />
        {/* Gradiente preto sobre a imagem - da transparência ao preto sólido */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black"></div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header
          isDarkMode={isDarkMode}
          onToggleDarkMode={handleToggleDarkMode}
        />

        <section className="flex-1">
          <MovieList isDarkMode={isDarkMode} />
        </section>

        <Footer />
      </div>
    </div>
  );
}
