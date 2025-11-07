import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function AddTodoForm({ dispatch }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const newTodo = {
      id: uuidv4(),
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || null,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: "add", payload: newTodo });
    setTitle("");
    setDescription("");
    setPriority("medium");
    setDueDate("");
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
      <div className="md:col-span-2">
        <input
          aria-label="Todo title"
          className="w-full input-style"
          placeholder="Add todo title (required)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          aria-label="Todo description"
          className="w-full mt-2 textarea-style"
          placeholder="Optional description"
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
          className="input-style"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <button type="submit" className="btn-primary">
          Add
        </button>
      </div>
    </form>
  );
}
