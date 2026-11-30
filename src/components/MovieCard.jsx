import { Link } from "react-router-dom";
import { getMovieImg } from "../utils/getMovieImg";

export function MovieCard({ movie }) {
  const imageUrl = getMovieImg(movie.poster_path, 300);

  return (
    <li className="movie-card">
      <Link to={`/movies/${movie.id}`}>
        <img
          src={imageUrl}
          alt={movie.title}
          className="movie-card__image"
          loading="lazy"
        />
        <div className="movie-card__title">{movie.title}</div>
      </Link>
    </li>
  );
}