import { useEffect, useState } from "react";
import type { RequestState } from "./types";
import type { MoviesPage } from "./types";
import type { ApiError } from "./types";
import { fetchPopularMovies } from "./fetchPopularMovies";
import { fetchSearchMovies } from "./fetchSearchMovies";

export function useMovies(
  page: number,
  query: string,
): RequestState<MoviesPage, ApiError> {
  const [state, setState] = useState<RequestState<MoviesPage, ApiError>>({
    status: "loading",
  });

  useEffect(() => {
    setState({ status: "loading" });
    const controller = new AbortController();

    const clean = query.trim();

    const request =
      clean === ""
        ? fetchPopularMovies(page, controller.signal)
        : fetchSearchMovies(clean, page, controller.signal);

    request.then((result) => {
      if (controller.signal.aborted) {
        return;
      } else if (result.ok) {
        setState({ status: "success", data: result.data });
      } else {
        setState({ status: "error", error: result.error });
      }
    });

    return () => {
      controller.abort();
    };
  }, [page, query]);

  return state;
}
