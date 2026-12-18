const Search = ({ movies, submitedSearch }) => {
  return (
    <>
      <div className="controls">
        <p className="resultsInfo">
          <span>Showing: </span> {submitedSearch}
        </p>
        <div>
          <label htmlFor="sortSelect">Sort:</label>
          <select id="sortSelect">
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>
      </>
  );
};

export default Search;
