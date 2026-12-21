import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav";
import Search from "./components/Search";
import axios from "axios";
import MovieDetails from "./pages/MovieDetails";
import Footer from "./components/Footer";

function App() {
  const [search, setSearch] = useState("Hobbit");
  const [movies, setMovies] = useState([]);
  const [submitedSearch, setSubmitedSearch] = useState("Hobbit");
  const [loading, setLoading] = useState(false);

  const movieData = useCallback(async () => {
  setLoading(true);

  const responce = await axios.get(
    `https://www.omdbapi.com/?apikey=7baafd5b&s=${submitedSearch}`
  );

  setMovies(responce.data.Search ?? []);
  setLoading(false);
}, [submitedSearch]);

useEffect(() => {
  movieData();
}, [movieData]);

  return (
    <div>
      <Router>
        <Nav
          search={search}
          setSearch={setSearch}
          movieData={movieData}
          setSubmitedSearch={setSubmitedSearch}
          submitedSearch={submitedSearch}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Search
                search={search}
                movies={movies}
                setMovies={setMovies}
                submitedSearch={submitedSearch}
                loading={loading}
              />
            }
          />
          <Route path="/MovieDetails/:imdbID" element={<MovieDetails />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
