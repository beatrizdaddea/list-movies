import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  // Redirecionar se já estiver autenticado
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

    // Validações
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.error("Por favor, preencha todos os campos");
      return;
    }

    // Validação de nome completo
    if (formData.name.trim().split(" ").length < 2) {
      toast.error("Por favor, digite seu nome completo");
      return;
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Por favor, digite um e-mail válido");
      return;
    }

    // Validação de senha
    if (formData.password.length < 6) {
      toast.error("A senha deve ter no mínimo 6 caracteres");
      return;
    }

    // Validação de confirmação de senha
    if (formData.password !== formData.confirmPassword) {
      toast.error("As senhas não coincidem");
      return;
    }

    // Simular cadastro (sem backend)
    // Salvar dados do usuário
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    
    // Verificar se o email já está cadastrado
    const userExists = users.find(user => user.email === formData.email);
    if (userExists) {
      toast.error("Este e-mail já está cadastrado");
      return;
    }

    // Adicionar novo usuário
    users.push({
      name: formData.name,
      email: formData.email,
      password: formData.password, // Em produção, NUNCA salve senhas em texto puro!
    });
    localStorage.setItem("users", JSON.stringify(users));

    toast.success("Cadastro realizado com sucesso!");

    // Redirecionar para login
    setTimeout(() => {
      navigate("/");
    }, 1000);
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

      {/* Formulário de Cadastro */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6">
        <form
          onSubmit={handleSubmit}
          className="bg-black/40 backdrop-blur-sm border border-gray-700/50 rounded-lg p-8 shadow-2xl"
        >
          {/* Nome */}
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-white text-sm font-medium mb-2"
            >
              Nome
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Digite seu nome"
              className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          {/* E-mail */}
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-white text-sm font-medium mb-2"
            >
              E-mail
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Digite seu e-mail"
              className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          {/* Senha */}
          <div className="mb-6">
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

          {/* Confirmação de senha */}
          <div className="mb-6">
            <label
              htmlFor="confirmPassword"
              className="block text-white text-sm font-medium mb-2"
            >
              Confirmação de senha
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Digite sua senha novamente"
              className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
            />
          </div>

          {/* Botão Cadastrar */}
          <button
            type="submit"
            className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-md transition-colors shadow-lg hover:shadow-purple-500/50 mb-4"
          >
            Cadastrar
          </button>

          {/* Link para Login */}
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              Já tem uma conta?{" "}
              <button
                type="button"
                onClick={() => navigate("/")}
                className="text-purple-400 hover:text-purple-300 font-medium transition"
              >
                Faça login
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
