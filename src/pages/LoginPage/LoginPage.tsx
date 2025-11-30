import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
    if (isAuthenticated) {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validações básicas
    if (!formData.email || !formData.password) {
      toast.error("Por favor, preencha todos os campos");
      return;
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Por favor, digite um e-mail válido");
      return;
    }

    // Verificar se o usuário existe
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    interface User {
      email: string;
      password: string;
      name: string;
    }

        const user: User | undefined = users.find(
          (u: User) => u.email === formData.email && u.password === formData.password
        );

    if (!user) {
      toast.error("E-mail ou senha incorretos");
      return;
    }

    // Salvar estado de autenticação
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("userEmail", formData.email);
    localStorage.setItem("userName", user.name);

    toast.success(`Bem-vindo(a), ${user.name.split(" ")[0]}!`);

    // Redirecionar para homepage
    setTimeout(() => {
      navigate("/home");
    }, 500);
  };

  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Header */}
      <div className="relative z-20">
        <Header />
      </div>
      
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

      {/* Formulário de Login */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6">
        <form
          onSubmit={handleSubmit}
          className="bg-black/40 backdrop-blur-sm border border-gray-700/50 rounded-lg p-8 shadow-2xl"
        >
          {/* Nome/E-mail */}
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-white text-sm font-medium mb-2"
            >
              Nome/E-mail
            </label>
            <input
              type="text"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Digite seu nome/E-mail"
              className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          {/* Senha */}
          <div className="mb-4">
            <label
              htmlFor="password"
              className="block text-white text-sm font-medium mb-2"
            >
              Senha
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Digite sua senha"
              className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          {/* Link Esqueci minha senha */}
          <div className="mb-6">
            <button
              type="button"
              className="text-purple-400 hover:text-purple-300 text-sm transition"
              onClick={() => toast("Funcionalidade em desenvolvimento", { icon: "ℹ️" })}
            >
              Esqueci minha senha
            </button>
          </div>

          {/* Botão Entrar */}
          <button
            type="submit"
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-md transition-colors shadow-lg hover:shadow-purple-500/50 mb-4"
          >
            Entrar
          </button>

          {/* Link para Cadastro */}
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              Não tem uma conta?{" "}
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="text-purple-400 hover:text-purple-300 font-medium transition"
              >
                Cadastre-se
              </button>
            </p>
          </div>
        </form>
      </div>

      <div className="relative z-20">
        <Footer />
      </div>
    </div>
  );
}
