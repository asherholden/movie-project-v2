import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Search from "./components/Search";
import axios from "axios";

function App() {
  const [search, setSearch] = useState("Hobbit");
  const [movies, setMovies] = useState([]);
  const [submitedSearch, setSubmitedSearch] = useState("Hobbit");

  async function movieData() {
    const responce = await axios.get(
      `https://www.omdbapi.com/?i=tt3896198&apikey=7baafd5b&s=${search}`,
    );
    setMovies(responce.data.Search);
    console.log(movies);
  }

  useEffect(() => {
    movieData()
  },[])

  return (
    <div>
      <Nav
        search={search}
        setSearch={setSearch}
        movieData={movieData}
        setSubmitedSearch={setSubmitedSearch}
        submitedSearch={submitedSearch}
      />
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <Search
                search={search}
                movies={movies}
                setMovies={setMovies}
                submitedSearch={submitedSearch}
              />
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
