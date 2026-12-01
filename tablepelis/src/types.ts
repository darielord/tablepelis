export type Movie = {
  readonly id: number;
  readonly title: string;
  readonly release_date: string;
  readonly poster_path: string | null;
  readonly vote_average: number;
};

export type MoviesPage = {
  readonly total_pages: number;
  readonly page: number;
  readonly results: readonly Movie[];
};

export type ApiError =
  | { readonly kind: "network" }
  | { readonly kind: "http"; readonly status: number }
  | { readonly kind: "invalid-data" };

export type Result<T, E> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: E };

export type RequestState<T, E> =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: T }
  | { readonly status: "error"; readonly error: E };

export type Genre = {
  readonly id: number;

  readonly name: string;
};

export type MovieDetail = {
  readonly id: number;
  readonly title: string;
  readonly overview: string;
  readonly release_date: string;
  readonly poster_path: string | null;
  readonly vote_average: number;
  readonly runtime: number | null;
  readonly genres: readonly Genre[];
};
