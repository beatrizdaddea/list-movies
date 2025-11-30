// Types para filmes
export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

export interface Movie {
  id: number;
  title: string;
  original_title?: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count?: number;
  runtime: number;
  genres: Genre[];
  genre_ids?: number[];
  tagline?: string;
  status?: string;
  original_language?: string;
  budget?: number;
  revenue?: number;
  production_companies?: ProductionCompany[];
  popularity?: number;
  adult?: boolean;
  video?: boolean;
  isCustom?: boolean;
}

export interface MovieReminder {
  movieId: number;
  movieTitle: string;
  releaseDate: string;
  userEmail: string;
}

// Types para usuários
export interface User {
  name: string;
  email: string;
  password: string;
}

// Types para filtros
export interface FilterOptions {
  minDuration?: number | string;
  maxDuration?: number | string;
  startDate?: string;
  endDate?: string;
  rating?: number;
  minRating?: number | string;
  genre?: string;
}

// Types para componentes
export interface ThemeProps {
  isDarkMode: boolean;
  onToggleDarkMode?: () => void;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}
