import { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

interface HeaderProps {
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export default function Header({ isDarkMode = false, onToggleDarkMode = () => {} }: HeaderProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const authenticated = localStorage.getItem("isAuthenticated") === "true";
    setIsLoggedIn(authenticated);
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    setIsLoggedIn(false);
    toast.success("Logout realizado com sucesso!");
    navigate("/");
  };

  const handleLogin = () => {
    navigate("/");
  };

  return (
    <header className="bg-black text-white flex items-center justify-between px-6 py-3" style={{ borderBottom: '1px solid #F1E6FD30' }}>
      <div className="flex items-center gap-3">
        {isMobile ? (
          <img 
            src="/assets/Title-mobile.svg" 
            alt="Movies" 
            className="h-6"
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              if (target.nextElementSibling) {
                (target.nextElementSibling as HTMLElement).style.display = 'block';
              }
            }}
          />
        ) : (
          <img 
            src="/assets/Title.svg" 
            alt="Movies" 
            className="h-6"
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              if (target.nextElementSibling) {
                (target.nextElementSibling as HTMLElement).style.display = 'block';
              }
            }}
          />
        )}
        
        <span className="text-lg font-semibold hidden">Movies</span>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={onToggleDarkMode}
          className="p-2 rounded-full hover:bg-gray-800 transition-colors"
          aria-label={isDarkMode ? "Ativar modo claro" : "Ativar modo escuro"}
        >
          {isDarkMode ? (
            <FaSun className="text-yellow-400 text-xl" />
          ) : (
            <FaMoon className="text-gray-300 text-xl" />
          )}
        </button>

        <button
          onClick={isLoggedIn ? handleLogout : handleLogin}
          className="px-5 py-2 bg-purple-600 hover:bg-purple-700 rounded-md font-medium transition-colors text-sm"
        >
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </div>
    </header>
  );
}
