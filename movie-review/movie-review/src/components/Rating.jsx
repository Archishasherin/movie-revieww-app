import React, { useState } from "react";

export default function Rating({ movieId, current, onRate }) {
  const [hover, setHover] = useState(0);
  const value = current || 0;

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onRate(movieId, i)}
          xmlns="http://www.w3.org/2000/svg"
          className={`w-5 h-5 cursor-pointer ${
            (hover || value) >= i ? "text-yellow-400" : "text-gray-300"
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.178 3.612a1 1 0 00.95.69h3.797c.969 0 1.371 1.24.588 1.81l-3.072 2.234a1 1 0 00-.364 1.118l1.178 3.612c.3.921-.755 1.688-1.54 1.118L10 13.347l-3.776 2.864c-.784.57-1.838-.197-1.539-1.118l1.178-3.612a1 1 0 00-.364-1.118L2.427 9.039c-.783-.57-.38-1.81.588-1.81h3.797a1 1 0 00.95-.69l1.287-3.612z" />
        </svg>
      ))}
    </div>
  );
}
