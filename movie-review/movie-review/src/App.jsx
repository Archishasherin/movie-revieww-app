import React, { useState, useEffect } from "react";
import moviesData from "./data/movies.json";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const storedRatings = JSON.parse(localStorage.getItem("userRatings") || "{}");
    const enhanced = moviesData.map((m) => ({
      ...m,
      userRating: storedRatings[m.id] || null,
    }));
    setMovies(enhanced);
  }, []);

  const handleSearch = (q) => setQuery(q);

  const filtered = movies.filter((m) => {
    const matchesQuery = m.title.toLowerCase().includes(query.toLowerCase());
    const matchesGenre = genreFilter === "All" || m.genre === genreFilter;
    const matchesYear = yearFilter === "All" || String(m.year) === String(yearFilter);
    return matchesQuery && matchesGenre && matchesYear;
  });

  const genres = ["All", ...new Set(movies.map((m) => m.genre))];
  const years = ["All", ...new Set(movies.map((m) => m.year))];

  const updateUserRating = (movieId, rating) => {
    const storedRatings = JSON.parse(localStorage.getItem("userRatings") || "{}");
    storedRatings[movieId] = rating;
    localStorage.setItem("userRatings", JSON.stringify(storedRatings));

    setMovies((prev) =>
      prev.map((m) => (m.id === movieId ? { ...m, userRating: rating } : m))
    );
  };

  return (
    <div className="min-h-screen p-6">
      <header className="max-w-5xl mx-auto mb-6 text-center">
        <h1 className="text-3xl font-bold">🎬 Movie Review App</h1>
        <p className="text-sm text-gray-600">Search, filter and rate movies</p>
      </header>

      <main className="max-w-5xl mx-auto">
        <SearchBar onSearch={handleSearch} />
        <Filters
          genres={genres}
          years={years}
          genreFilter={genreFilter}
          setGenreFilter={setGenreFilter}
          yearFilter={yearFilter}
          setYearFilter={setYearFilter}
        />
        <MovieList
          movies={filtered}
          onSelect={setSelectedMovie}
          onRate={updateUserRating}
        />
      </main>

      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onRate={updateUserRating}
        />
      )}
    </div>
  );
}
