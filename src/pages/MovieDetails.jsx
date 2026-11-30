import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { get } from "../services/httpClient";
import { getMovieImg } from "../utils/getMovieImg";

export function MovieDetails() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    get(`/movie/${movieId}`)
      .then((data) => {
        setMovie(data);
      })
      .catch((error) => console.error(error))
      .finally(() => setIsLoading(false));
  }, [movieId]);

  if (isLoading) {
    return <p className="status-message">Cargando detalles de la película...</p>;
  }

  if (!movie) {
    return <p className="status-message">No se encontró la película.</p>;
  }

  const imageUrl = getMovieImg(movie.poster_path, 500);

  return (
    <main className="details-container">
      <img
        src={imageUrl}
        alt={movie.title}
        className="details-poster"
      />
      <div className="details-info">
        <h2>{movie.title}</h2>
        <p>
          <strong>Géneros:</strong>{" "}
          {movie.genres?.map((genre) => genre.name).join(", ") || "Sin especificar"}
        </p>
        <p>
          <strong>Descripción:</strong>{" "}
          {movie.overview || "Sin descripción disponible en español."}
        </p>
        <Link to="/" className="back-button">
          ← Regresar al catálogo
        </Link>
      </div>
    </main>
  );
}