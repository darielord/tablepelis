import { useMovies } from "./useMovies";
import { renderMovies } from "./renderMovies";
import { useEffect, useState } from "react";
import { clampPage } from "./clampPage";
import "./App.css";

function App() {
  const [page, setPage] = useState(1);

  const state = useMovies(page);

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
