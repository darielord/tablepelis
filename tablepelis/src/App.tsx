import { useMovies } from "./useMovies";
import { renderMovies } from "./renderMovies";
import { useEffect, useState } from "react";
import { clampPage } from "./clampPage";
import "./App.css";

function App() {
  const [page, setPage] = useState(1);

  const state = useMovies(page);

  const [input, setInput] = useState("");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [page]);

  const totalpages =
    state.status === "success" ? Math.min(state.data.total_pages, 500) : null;

  const total = totalpages === null ? page : totalpages;

  return (
    <>
      {renderMovies(state)}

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
