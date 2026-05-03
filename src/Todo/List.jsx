import React from "react";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { MdDeleteForever } from "react-icons/md";
import "./List.css";

export const List = ({ task, handleDelete, handleClearAll, handleCheck }) => {
  if (task.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">📋</span>
        <p>No tasks yet — add one above!</p>
      </div>
    );
  }

  return (
    <>
      <ul className="task-list">
        {task.map((item, index) => (
          <li
            key={item.id}
            className={`task-item${item.checked ? " completed" : ""}`}
          >
            <span className={`task-text${item.checked ? " line-through" : ""}`}>
              {item.content}
            </span>
            <button
              className="btn-icon btn-check"
              onClick={() => handleCheck(index)}
              title="Mark complete"
            >
              <IoMdCheckmarkCircleOutline className="check-icon" />
            </button>
            <button
              className="btn-icon btn-delete"
              onClick={() => handleDelete(index)}
              title="Delete task"
            >
              <MdDeleteForever className="delete-icon" />
            </button>
          </li>
        ))}
      </ul>
      <button onClick={handleClearAll} className="btn-clear">
        Clear all tasks
      </button>
    </>
  );
};
