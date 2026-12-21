import { useState } from "react";
import { Link } from "react-router-dom";


const MovieCard = ({ movie }) => {
  const [imageError, setImageError] = useState()

  return (
    <Link to={`/MovieDetails/${movie.imdbID}`} >
    <div className="movie-card">
      { imageError === true || movie.Poster === "N/A" ? (
        <div className="movie-card__poster-placeholder">
          Movie Poster
          <br />
          Not Available
        </div>
      ) : (
        <img className="movie-card__img" 
        src={movie.Poster} 
        onError={() => setImageError(true)}
        alt="movie poster"
        />
      )}
      <h2 className="movie-card__title">{movie.Title}</h2>
      <p className="movie-card__year">{movie.Year}</p>
    </div>
    </Link>
  );
};

export default MovieCard;
