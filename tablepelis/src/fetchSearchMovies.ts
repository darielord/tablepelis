import type { ApiError } from "./types";

import { type Result } from "./types";

import { type MoviesPage } from "./types";

import { TMDB_KEY } from "./env";

import { fetchJson } from "./fetchJson";

import { isMoviesPage } from "./guards";

export async function fetchSearchMovies(
  query: string,
  page: number,
  signal: AbortSignal,
): Promise<Result<MoviesPage, ApiError>> {
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY}&page=${page}&query=${encodeURIComponent(query)}`;

  return fetchJson(url, signal, isMoviesPage);
}
