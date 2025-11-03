import React from "react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies, onSelect, onRate }) {
  if (!movies.length) {
    return <p className="text-gray-500">No movies found.</p>;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} onSelect={onSelect} onRate={onRate} />
      ))}
    </div>
  );
}
