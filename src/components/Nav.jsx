import { Link } from 'react-router-dom';
import movieLogo from '../assets/movieLogo.png'

const Nav = ({ search, setSearch, setSubmitedSearch, movieData }) => {

  function movieSearch(event) {
    event.preventDefault()
    setSubmitedSearch(search)
    movieData()
  }

  return (
    <nav className="nav">
      <Link to="/">
      <div className="logo">
        <img
          src={movieLogo}
          className="logo__img"
          width="50px"
          alt="Logo"
        />
        <div className="logo__title">
          <span>Movie</span> Search
        </div>
      </div>
      </Link>
      <form className="search-form" id="searchForm" onSubmit={movieSearch}>
        <div className="search-form__group">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="search-form__input"
            type="text"
            id="searchInput"
            placeholder="Search movies..."
            required
          />

          <button
            className="search-form__button"
            type="submit"
            aria-label="Search"
          >
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>
    </nav>
  );
};

export default Nav;
