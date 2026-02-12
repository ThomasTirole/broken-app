export interface Spot {
  id: string;
  name: string;
  category: 'cafe' | 'park' | 'restaurant' | 'photo';
  rating: number;
  shortDescription: string;
  imageUrl: string;
  location: string;
}

export type SortMode = 'rating-desc' | 'rating-asc' | 'name-asc' | 'name-desc';
