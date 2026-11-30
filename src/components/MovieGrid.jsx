import { useEffect, useState } from "react";
import { get } from "../services/httpClient";
import { MovieCard } from "./MovieCard";

export function MovieGrid() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    get("/discover/movie")
      .then((data) => {
        setMovies(data.results || []);
      })
      .catch((error) => console.error(error))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <p className="status-message">Cargando catálogo de películas...</p>;
  }

  return (
    <ul className="movies-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </ul>
  );
}