import { useState } from "react";
import PriorityBadge from "./PriorityBadge";
import { format, isBefore, parseISO } from "date-fns";

export default function TodoItem({ todo, dispatch, isDragging }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || "");
  const [priority, setPriority] = useState(todo.priority || "medium");
  const [dueDate, setDueDate] = useState(todo.dueDate || "");

  const overdue = todo.dueDate
    ? isBefore(parseISO(todo.dueDate), new Date()) && !todo.completed
    : false;

  function saveEdits() {
    dispatch({
      type: "edit",
      payload: {
        id: todo.id,
        updates: { title, description, priority, dueDate: dueDate || null },
      },
    });
    setEditing(false);
  }

  function toggleComplete() {
    dispatch({ type: "toggle", payload: { id: todo.id } });
  }

  function remove() {
    if (confirm("Delete this todo?"))
      dispatch({ type: "delete", payload: { id: todo.id } });
  }
  return (
    <div
      className={`p-4 rounded-xl shadow-sm flex items-start gap-3 ${
        isDragging ? "opacity-90 scale-101" : ""
      } ${overdue ? "border border-red-200 bg-red-50" : "bg-white"}`}
    >
      <div className="flex-shrink-0">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={toggleComplete}
          className="w-5 h-5"
        />
      </div>

      <div className="flex-1">
        {!editing ? (
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  className={`font-semibold ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.title}
                </h3>
                <p
                  className={`text-sm ${
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-600"
                  }`}
                >
                  {todo.description}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <PriorityBadge priority={todo.priority} />
                  {todo.dueDate && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        overdue ? "text-red-700" : "text-gray-600"
                      }`}
                    >
                      Due: {format(parseISO(todo.dueDate), "MMM d, yyyy")}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2 items-end">
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditing(true)}
                    className="text-sm btn-ghost"
                  >
                    Edit
                  </button>
                  <button
                    onClick={remove}
                    className="text-sm btn-ghost text-red-600"
                  >
                    Delete
                  </button>
                </div>
                <div className="text-xs text-gray-400">
                  Created: {format(parseISO(todo.createdAt), "MMM d")}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="md:col-span-2">
              <input
                className="w-full input-style"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="w-full mt-2 textarea-style"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <select
                className="input-style"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <input
                type="date"
                className="input-style"
                value={dueDate || ""}
                onChange={(e) => setDueDate(e.target.value)}
              />
              <div className="flex gap-2">
                <button onClick={saveEdits} className="btn-primary">
                  Save
                </button>
                <button onClick={() => setEditing(false)} className="btn-ghost">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
