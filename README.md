# Movie Store - Catálogo de Filmes

Uma aplicação web moderna e interativa de catálogo de filmes, desenvolvida em **React com TypeScript**, com integração completa à API do TMDB (The Movie Database). O projeto oferece uma experiência rica de navegação, busca e personalização de conteúdo cinematográfico.

## 📋 Sobre o Projeto

Aplicação single-page para gerenciamento e exploração de filmes, oferecendo:

- **Catálogo Extensivo**: Navegação por filmes populares da base TMDB
- **Busca Inteligente**: Sistema de busca em tempo real por título
- **Gestão Personalizada**: Adicione, edite e remova filmes customizados
- **Filtros Avançados**: Filtragem por duração, data, avaliação e gênero
- **Lembretes**: Notificações para lançamentos futuros de interesse
- **Autenticação**: Sistema de login e registro de usuários
- **Temas**: Alternância entre modo claro e escuro
- **Detalhes Completos**: Visualização detalhada de informações de cada filme

## 🚀 Tecnologias Utilizadas

### Stack Frontend (Obrigatório: React + TypeScript)

- **React** 19.1.1 - Biblioteca JavaScript para construção de interfaces
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** 7.1.7 - Build tool ultra-rápido
- **Tailwind CSS** 4.1.14 - Framework CSS utility-first
- **React Router DOM** 7.9.3 - Roteamento client-side
- **React Hot Toast** - Sistema de notificações
- **React Icons** - Biblioteca de ícones

### Justificativa das Escolhas Técnicas

**React 19.1.1**
- Arquitetura componentizada facilitando manutenção e escalabilidade
- Ecossistema robusto com ampla documentação e comunidade ativa
- Performance otimizada através de Virtual DOM e React Hooks
- Ideal para SPAs (Single Page Applications) com estado complexo

**TypeScript**
- **Segurança de tipos**: Redução de bugs em tempo de desenvolvimento
- **Intellisense aprimorado**: Melhor experiência de desenvolvimento com autocomplete
- **Refatoração segura**: Alterações em grande escala sem quebrar a aplicação
- **Documentação viva**: Interfaces e tipos servem como documentação do código
- **Manutenibilidade**: Código mais legível e autodocumentado

**Vite 7.1.7**
- Build tool de nova geração com inicialização instantânea
- Hot Module Replacement (HMR) extremamente rápido
- Otimizações automáticas para produção (tree-shaking, code splitting)
- Suporte nativo a TypeScript sem configurações adicionais

**Tailwind CSS 4.1.14**
- Desenvolvimento ágil com classes utilitárias
- Design system consistente através de tokens predefinidos
- Bundle otimizado (PurgeCSS integrado remove CSS não utilizado)
- Responsividade e dark mode com sintaxe simplificada
- Reduz necessidade de CSS customizado e naming conflicts

**Arquitetura Client-Side com localStorage**
- Persistência de dados local para prototipagem rápida
- Autenticação e gerenciamento de estado sem necessidade de backend
- Permite foco total na experiência do usuário e interface
- Facilita demonstração e testes da aplicação
- **Nota**: Em ambiente de produção, recomenda-se integração com backend robusto (Node.js, Python, Java) para autenticação segura, validação server-side e persistência em banco de dados

## 📦 Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Chave de API do TMDB

## 🔧 Instalação e Configuração

### 1. Clone o repositório

```bash
git clone https://github.com/beatrizdaddea/movie-list.git
cd movie-list
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e adicione sua chave da API TMDB:

```env
VITE_TMDB_API_KEY=sua_chave_api_aqui
```

**📚 Como obter a API Key do TMDB:**

1. Acesse [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api)
2. Crie uma conta ou faça login
3. Vá para configurações da API
4. Solicite uma API Key
5. Use a chave gerada no arquivo `.env`

### 4. Execute o projeto

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 🛠 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção com TypeScript
- `npm run preview` - Preview do build de produção
- `npm run lint` - Executa ESLint para análise de código

## 🎯 Funcionalidades

### Autenticação
- **Login/Registro**: Sistema de autenticação com localStorage
- **Rotas Protegidas**: Acesso restrito a usuários autenticados

### Gerenciamento de Filmes
- **Catálogo de Filmes**: Listagem paginada (10 filmes por página)
- **Busca em Tempo Real**: Pesquisa de filmes por título
- **Filtros Avançados**:
  - Duração (mínima e máxima)
  - Data de lançamento (início e fim)
  - Avaliação (0-10)
  - Gênero (19 opções)
- **Adicionar Filmes**: Formulário completo para filmes personalizados
- **Editar Filmes**: Modal de edição com todos os campos
- **Deletar Filmes**: Confirmação antes de excluir

### Detalhes do Filme
- **Página de Detalhes**: Informações completas do filme
  - Nome e nome original
  - Sinopse
  - Avaliação
  - Data de lançamento
  - Duração
  - Orçamento e receita
  - Gêneros
  - Produtoras
  - Status (Lançado, Em produção, etc.)
  - Idioma original

### Recursos Adicionais
- **Lembretes**: Sistema de notificações para filmes futuros
- **Modo Escuro**: Toggle entre tema claro e escuro
- **Design Responsivo**: Otimizado para mobile, tablet e desktop
- **Persistência**: Dados salvos no localStorage

## 📱 Responsividade

A aplicação foi desenvolvida com foco em mobile-first, garantindo uma experiência otimizada em:
- Smartphones (< 768px)
- Tablets (768px - 1024px)
- Desktops (> 1024px)

## 🏗️ Arquitetura do Projeto

```
movie-store/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Header/
│   │   ├── MovieCard/
│   │   ├── MovieList/
│   │   ├── Modal/
│   │   └── ...
│   ├── pages/              # Páginas da aplicação
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   └── MovieDetailPage.tsx
│   ├── services/           # Serviços e APIs
│   │   └── MovieService.ts
│   ├── types/              # Definições de tipos TypeScript
│   │   └── index.ts
│   ├── main.tsx            # Ponto de entrada
│   └── vite-env.d.ts       # Tipos do Vite
├── tsconfig.json           # Configuração TypeScript
├── tsconfig.node.json      # Configuração TypeScript para Node
├── tailwind.config.js      # Configuração Tailwind
└── vite.config.js          # Configuração Vite
```

## 🔐 Variáveis de Ambiente

| Variável            | Descrição            | Obrigatório |
| ------------------- | -------------------- | ----------- |
| `VITE_TMDB_API_KEY` | Chave de API do TMDB | ✅          |


## 🎨 Decisões de Arquitetura e Design

### Padrões Implementados

- **Componentização Modular**: Componentes isolados e reutilizáveis seguindo Single Responsibility Principle
- **Custom Hooks**: Lógica compartilhada encapsulada em hooks personalizados
- **Type Safety**: Tipagem forte em toda aplicação com interfaces TypeScript
- **API Integration**: Service layer dedicado para comunicação com TMDB API
- **State Management**: Gerenciamento de estado local com React Hooks (useState, useEffect)
- **Routing**: Navegação client-side com React Router DOM v7
- **Responsive Design**: Mobile-first approach com Tailwind breakpoints

### UX/UI

- **Design Moderno**: Interface limpa seguindo princípios de Material Design
- **Feedback Visual**: Toast notifications para ações do usuário
- **Loading States**: Indicadores de carregamento durante requisições
- **Error Handling**: Tratamento de erros com mensagens amigáveis
- **Acessibilidade**: Semântica HTML5, navegação por teclado e ARIA labels
- **Performance**: Lazy loading de imagens e otimização de renderizações

### Possíveis Evoluções

Para ambientes de produção empresarial, recomenda-se:

- **Backend Integration**: API REST ou GraphQL com autenticação JWT
- **Banco de Dados**: PostgreSQL/MongoDB para persistência escalável
- **Cache Strategy**: Redis para otimização de consultas frequentes
- **State Management**: Context API ou Redux para estado global complexo
- **Testing**: Jest + React Testing Library para cobertura de testes
- **CI/CD**: Pipeline automatizado com GitHub Actions
- **Monitoramento**: Sentry para error tracking e analytics

---

## 👩‍💻 Autora

**Beatriz Chieffi**  
Desenvolvedora de Software

📧 **Email:** beatrizchit@gmail.com  
🔗 **LinkedIn:** [Beatriz Chieffi](https://linkedin.com/in/beatriz-chieffi)  
🔗 **GitHub:** [Beatriz Daddea](https://github.com/beatrizdaddea)

---