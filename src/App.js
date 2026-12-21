import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Search from "./components/Search";
import axios from "axios";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./pages/MovieDetails";
import Footer from "./components/Footer";

function App() {
  const [search, setSearch] = useState("Hobbit");
  const [movies, setMovies] = useState([]);
  const [submitedSearch, setSubmitedSearch] = useState("Hobbit");
  const [loading, setLoading] = useState(false);

  async function movieData() {
    setLoading(true);
    const responce = await axios.get(
      `https://www.omdbapi.com/?i=tt3896198&apikey=7baafd5b&s=${search}`,
    );
    setMovies(responce.data.Search ?? []);
    setLoading(false);
  }

  useEffect(() => {
    movieData();
  }, []);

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
