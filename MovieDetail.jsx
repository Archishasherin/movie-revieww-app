import React from "react";
import Rating from "./Rating";

export default function MovieDetail({ movie, onClose, onRate }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg max-w-3xl w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-black"
        >
          ✕
        </button>

        <div className="flex gap-6">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-40 h-60 object-cover rounded"
          />
          <div>
            <h2 className="text-2xl font-bold">{movie.title}</h2>
            <p className="text-gray-500">{movie.genre} • {movie.year}</p>
            <p className="mt-3">{movie.description}</p>
            <p className="mt-2 text-sm text-gray-600">
              <strong>Cast:</strong> {movie.cast.join(", ")}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span>Rate:</span>
              <Rating movieId={movie.id} current={movie.userRating} onRate={onRate} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
