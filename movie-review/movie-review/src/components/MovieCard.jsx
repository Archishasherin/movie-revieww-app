import React from "react";
import Rating from "./Rating";

export default function MovieCard({ movie, onSelect, onRate }) {
  const avg =
    movie.ratings && movie.ratings.length
      ? (movie.ratings.reduce((a, b) => a + b, 0) / movie.ratings.length).toFixed(1)
      : "N/A";

  return (
    <div className="bg-white rounded shadow hover:shadow-lg transition p-3">
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-64 object-cover rounded cursor-pointer"
        onClick={() => onSelect(movie)}
      />
      <h3 className="mt-2 font-semibold">{movie.title}</h3>
      <p className="text-sm text-gray-500">{movie.genre} • {movie.year}</p>
      <p className="text-xs text-gray-500">Avg: {avg}</p>
      <Rating movieId={movie.id} current={movie.userRating} onRate={onRate} />
    </div>
  );
}
