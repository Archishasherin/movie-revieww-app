import React from "react";

export default function SearchBar({ onSearch }) {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="🔍 Search movies..."
        onChange={(e) => onSearch(e.target.value)}
        className="w-full p-3 border rounded shadow-sm"
      />
    </div>
  );
}
