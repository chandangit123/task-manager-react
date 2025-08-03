import React from "react";
import { categories } from "../categories";

export default function CategoryFilter({ setFilter, filter }) {
  return (
    <div className="category-filter">
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        {categories.map((c, i) => (
          <option key={i} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
