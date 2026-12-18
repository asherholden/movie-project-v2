const Nav = ({ search, setSearch, movieData, setSubmitedSearch }) => {

  function movieSearch(event) {
    event.preventDefault();
    movieData()
    setSubmitedSearch(search)
  }

  return (
    <nav className="nav">
      <div className="logo">
        <img
          src="./assets/movie-logo.png"
          alt=""
          className="logo__img"
          width="50px"
        />
        <div className="logo__title">
          <span>Movie</span> Search
        </div>
      </div>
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
