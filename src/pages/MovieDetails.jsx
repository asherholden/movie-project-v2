import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import MovieInfoSkeleton from "../components/MovieInfoSkeleton";

const MovieDetails = () => {
  const { imdbID } = useParams();
  const [movieDetails, setMovieDetails] = useState();
  const [isLoading, setIsLoading] = useState(true);

  const getMovieDetails = useCallback(async () => {
    setIsLoading(true);

    const { data } = await axios.get(
      `https://www.omdbapi.com/?i=${imdbID}&apikey=7baafd5b`,
    );

    setMovieDetails(data);
    setIsLoading(false);
  }, [imdbID]);

  useEffect(() => {
    getMovieDetails();
  }, [getMovieDetails]);

  return (
    <div className="movie-details__container">
      <div className="movie-details__back">
        <Link to="/" className="movie-details__back-link">
          ← Back to movies
        </Link>
      </div>

      {isLoading ? (
        <MovieInfoSkeleton />
      ) : (
        <div className="movie-details__content">
          <div className="movie-details__poster--wrapper">
            <img
              className="movie-details__poster"
              src={movieDetails.Poster}
              alt={movieDetails.Title}
            />

            <div className="movie-details__info">
              <h1 className="movie-details__title">{movieDetails.Title}</h1>

              <p className="movie-details__year">Year: {movieDetails.Year}</p>

              <p className="movie-details__rating">
                Rating: {movieDetails.imdbRating}/10
              </p>

              <p className="movie-details__released">
                Released: {movieDetails.Released}
              </p>
            </div>
          </div>

          <div className="movie-details__text--wrapper">
            <div className="movie-details__detail">
              <h3>Genre</h3>
              <p>{movieDetails.Genre}</p>
            </div>

            <div className="movie-details__detail">
              <h3>Writer</h3>
              <p>{movieDetails.Writer}</p>
            </div>

            <div className="movie-details__detail">
              <h3>Actors</h3>
              <p>{movieDetails.Actors}</p>
            </div>

            <div className="movie-details__detail">
              <h3>Plot</h3>
              <p>{movieDetails.Plot}</p>
            </div>

            <div className="movie-details__detail">
              <h3>Language</h3>
              <p>{movieDetails.Language}</p>
            </div>

            <div className="movie-details__detail">
              <h3>Awards</h3>
              <p>{movieDetails.Awards}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default MovieDetails;
