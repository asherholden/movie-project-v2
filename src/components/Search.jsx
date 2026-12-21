import { useState } from "react";
import MovieCard from "./MovieCard";
import NoMoviesFound from "./NoMoviesFound";
import CardSkeleton from "./CardSkeleton";

const Search = ({ movies, submitedSearch, loading }) => {
  const [sort, setSort] = useState("");
  const sortedMovies = [...movies];

  function getSort(event) {
    setSort(event.target.value);
  }

  function sortMovies() {
    if (sort === "a-z") {
      sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
    } else if (sort === "z-a") {
      sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
    } else if (sort === "oldest") {
      sortedMovies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
    } else if (sort === "newest") {
      sortedMovies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
    }
  }
  sortMovies();

  return (
    <>
      <div className="controls">
        <p className="resultsInfo">
          <span>Showing: </span> {submitedSearch}
        </p>
        <div>
          <label htmlFor="sortSelect">Sort:</label>
          <select id="sortSelect" onChange={getSort}>
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      <div className="movies-grid">
        {loading ? (
          new Array(10).fill(0).map((_, index) => <CardSkeleton key={index} />)
        ) : movies.length > 0 ? (
          sortedMovies.map((movie) => (
            <MovieCard movie={movie} key={movie.imdbID} />
          ))
        ) : (
          <NoMoviesFound />
        )}
      </div>
    </>
  );
};

export default Search;
