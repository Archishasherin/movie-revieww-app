import React from "react";

export default function Filters({
  genres,
  years,
  genreFilter,
  setGenreFilter,
  yearFilter,
  setYearFilter,
}) {
  return (
    <div className="flex gap-4 mb-4">
      <select
        value={genreFilter}
        onChange={(e) => setGenreFilter(e.target.value)}
        className="p-2 border rounded"
      >
        {genres.map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <select
        value={yearFilter}
        onChange={(e) => setYearFilter(e.target.value)}
        className="p-2 border rounded"
      >
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>
    </div>
  );
}
