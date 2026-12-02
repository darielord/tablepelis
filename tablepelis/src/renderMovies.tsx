import type { ReactNode } from "react";
import type { RequestState } from "./types";

import { type MoviesPage } from "./types";

import type { ApiError } from "./types";
import { MovieCard } from "./MovieCard";
import { errorMessage } from "./errorMessage";

export function renderMovies(
  state: RequestState<MoviesPage, ApiError>,
  onSelect: (id: number) => void,
): ReactNode {
  switch (state.status) {
    case "idle":
      return <p> {"Buscar peli..."} </p>;

    case "loading":
      return <p>{"Cargando..."}</p>;

    case "error":
      return <p>{errorMessage(state.error)}</p>;

    case "success":
      return state.data.results.length === 0 ? (
        <p> Sin resultados</p>
      ) : (
        <ul>
          {state.data.results.map((movie) => (
            <li key={movie.id}>
              {" "}
              <MovieCard movie={movie} onSelect={onSelect} />
            </li>
          ))}
        </ul>
      );

    default:
      const def: never = state;
      throw new Error(`error ${def}`);
  }
}
