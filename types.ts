
export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Listing {
  id: string;
  name: string;
  category: string;
  phone: string;
  address: string;
  image?: string;
  verified: boolean;
  description?: string;
  rating?: number;
}

export interface SearchState {
  query: string;
  results: Listing[];
}
