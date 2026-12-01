import { TMDB_KEY } from "./env";
import { type Result } from "./types";

import { type MovieDetail } from "./types";

import { type ApiError } from "./types";

import { fetchJson } from "./fetchJson";

import { isMovieDetail } from "./guards";

export async function fetchMovie(
  id: number,
  signal: AbortSignal,
): Promise<Result<MovieDetail, ApiError>> {
  const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${TMDB_KEY}`;

  return fetchJson(url, signal, isMovieDetail);
}
