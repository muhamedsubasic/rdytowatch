export type Genre = 'Action' | 'Sci-Fi' | 'Drama' | 'Comedy';

export type Movie = {
  id: string;
  title: string;
  genre: Genre;
  rating: number; // 1-5
  releaseDate: string; // YYYY-MM-DD, so it sorts correctly as text
  durationMin: number;
  imageUrl: string;
};
