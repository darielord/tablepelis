import { type Movie } from "./types";
import type { MoviesPage } from "./types";
import type { Genre } from "./types";
import type { MovieDetail } from "./types";

export function isMovie(value: unknown): value is Movie {
  return (
    value !== null &&
    typeof value === "object" &&
    "id" in value &&
    "title" in value &&
    "release_date" in value &&
    "poster_path" in value &&
    "vote_average" in value &&
    typeof value.id === "number" &&
    typeof value.title === "string" &&
    typeof value.release_date === "string" &&
    (typeof value.poster_path === "string" || value.poster_path === null) &&
    typeof value.vote_average === "number"
  );
}

export function isMoviesPage(value: unknown): value is MoviesPage {
  return (
    value !== null &&
    typeof value === "object" &&
    "page" in value &&
    "total_pages" in value &&
    "results" in value &&
    typeof value.page === "number" &&
    typeof value.total_pages === "number" &&
    Array.isArray(value.results) &&
    value.results.every(isMovie)
  );
}

export function isGenre(value: unknown): value is Genre {
  return (
    value !== null &&
    typeof value === "object" &&
    "id" in value &&
    "name" in value &&
    typeof value.id === "number" &&
    typeof value.name === "string"
  );
}

export function isMovieDetail(value: unknown): value is MovieDetail {
  return (
    value !== null &&
    typeof value === "object" &&
    "id" in value &&
    "title" in value &&
    "overview" in value &&
    "release_date" in value &&
    "poster_path" in value &&
    "vote_average" in value &&
    "runtime" in value &&
    "genres" in value &&
    typeof value.id === "number" &&
    typeof value.title === "string" &&
    typeof value.overview === "string" &&
    typeof value.release_date === "string" &&
    (typeof value.poster_path === "string" || value.poster_path === null) &&
    typeof value.vote_average === "number" &&
    (typeof value.runtime === "number" || value.runtime === null) &&
    Array.isArray(value.genres) &&
    value.genres.every(isGenre)
  );
}
