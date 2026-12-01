import { useEffect, useState } from "react";
import type { RequestState } from "./types";
import { type ApiError } from "./types";
import { fetchMovie } from "./fetchMovie";

import { type MovieDetail } from "./types";

export function useMovie(
  id: number | null,
): RequestState<MovieDetail, ApiError> {
  const [state, setState] = useState<RequestState<MovieDetail, ApiError>>({
    status: "idle",
  });

  useEffect(() => {
    if (id === null) {
      setState({ status: "idle" });
      return;
    }
    setState({ status: "loading" });
    const controller = new AbortController();

    fetchMovie(id, controller.signal).then((result) => {
      if (controller.signal.aborted) {
        return;
      }
      if (result.ok) {
        setState({ status: "success", data: result.data });
      } else {
        setState({ status: "error", error: result.error });
      }
    });
    return () => {
      controller.abort();
    };

    return state;
  }, [id]);
}
