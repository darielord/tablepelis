import type { RequestState } from "./types";
import { type MovieDetail } from "./types";
import type { ApiError } from "./types";
import { errorMessage } from "./errorMessage";

import { type ReactNode } from "react";

export function renderMovieDetail(
  state: RequestState<MovieDetail, ApiError>,
): ReactNode {
  switch (state.status) {
    case "idle":
      return null;
    case "loading":
      return <p>Cargando...</p>;
    case "error":
      return <p>{errorMessage(state.error)}</p>;

    case "success":
      return (
        <section>
          <h2> {state.data.title} </h2> <p> {state.data.overview} </p>{" "}
          {state.data.runtime === null ? null : (
            <p> {`${state.data.runtime} min`} </p>
          )}
          <ul>
            {state.data.genres.map((genre) => (
              <li key={genre.id}> {genre.name} </li>
            ))}{" "}
          </ul>
        </section>
      );

    default:
      const def: never = state;
      throw new Error(`${def}`);
  }
}
