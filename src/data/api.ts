import type { Movie } from '@/types';
import { movies } from './movies';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Fake API until the real backend: waits, then returns the mock data or fails on request
export async function fetchMovies(options: { fail?: boolean } = {}): Promise<Movie[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load movies');
  return movies;
}

export function getMovie(id: string): Movie | undefined {
  return movies.find((movie) => movie.id === id);
}
