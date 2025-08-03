import React, { useState } from "react";
import TaskForm from "./TaskForm";
import { TransitionGroup, CSSTransition } from "react-transition-group";

export default function TaskList({
  tasks,
  deleteTask,
  toggleComplete,
  editTask,
}) {
  const [editData, setEditData] = useState(null);

  if (tasks.length === 0) return <p className="no-tasks">No tasks found.</p>;

  return (
    <div className="task-list">
      <TransitionGroup>
        {tasks.map((task) => (
          <CSSTransition
            key={task.id}
            timeout={300}
            classNames="task"
          >
            <div
              className={`task-item ${task.completed ? "completed" : ""}`}
            >
              <div>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                />
                <span>{task.title} ({task.category})</span>
              </div>
              <div className="task-actions">
                <button
                  className="edit-btn"
                  onClick={() => setEditData(task)}
                >
                  ✏️
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  ❌
                </button>
              </div>
            </div>
          </CSSTransition>
        ))}
      </TransitionGroup>

      {editData && (
        <TaskForm
          editData={editData}
          saveEdit={(id, title, category) => {
            editTask(id, title, category);
            setEditData(null);
          }}
        />
      )}
    </div>
  );
}
