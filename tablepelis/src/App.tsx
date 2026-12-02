import { useMovies } from "./useMovies";
import { renderMovies } from "./renderMovies";
import { useEffect, useRef, useState } from "react";
import { clampPage } from "./clampPage";
import { readPage } from "./pageParam";
import "./App.css";
import { useDebounce } from "./useDebounce";
import { renderMovieDetail } from "./renderMovieDetail";
import { useMovie } from "./useMovie";

function App() {
  const [page, setPage] = useState(() => readPage(window.location.search));

  const [text, setText] = useState("");

  const debounced = useDebounce(text, 500);

  const state = useMovies(page, debounced);

  const [input, setInput] = useState("");

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const detail = useMovie(selectedId);

  const isFirstRun = useRef<boolean>(true);

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    setPage(1);
  }, [debounced]);

  useEffect(() => {
    if (selectedId === null) {
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [selectedId]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    window.history.replaceState(null, "", `?page=${page}`);
  }, [page]);

  const totalpages =
    state.status === "success" ? Math.min(state.data.total_pages, 500) : null;

  const total = totalpages === null ? page : totalpages;

  return (
    <>
      {renderMovieDetail(detail)}
      {selectedId !== null ? (
        <button onClick={() => setSelectedId(null)}> Cerrar</button>
      ) : null}

      {debounced.trim() === "" ? (
        <h2>Populares </h2>
      ) : (
        <h2>{`Resultados para ${debounced}`} </h2>
      )}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Buscar pelicula"
      ></input>

      {renderMovies(state, (id) => setSelectedId(id))}

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        onClick={() => {
          const target = clampPage(Number(input), total);
          setPage(target);
          setInput("");
        }}
      >
        {" "}
        Ir
      </button>

      <button
        onClick={() => setPage((p) => clampPage(p - 1, total))}
        disabled={page === 1}
      >
        Anterior
      </button>
      <p>
        {" "}
        Pagina {page} {totalpages === null ? "" : `de ${totalpages}`}{" "}
      </p>
      <button
        onClick={() => setPage((p) => clampPage(p + 1, total))}
        disabled={totalpages === null || page >= totalpages}
      >
        Siguiente
      </button>
    </>
  );
}

export default App;
