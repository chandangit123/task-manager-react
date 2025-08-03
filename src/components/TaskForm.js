import React, { useState, useEffect } from "react";
import { categories } from "../categories";

export default function TaskForm({ addTask, editData, saveEdit }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(categories[0]);

  useEffect(() => {
    if (editData) {
      setTitle(editData.title);
      setCategory(editData.category);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editData) {
      saveEdit(editData.id, title, category);
    } else {
      addTask({ id: Date.now(), title, category, completed: false });
    }

    setTitle("");
    setCategory(categories[0]);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((c, i) => (
          <option key={i} value={c}>
            {c}
          </option>
        ))}
      </select>
      <button type="submit">{editData ? "Update" : "Add"}</button>
    </form>
  );
}
