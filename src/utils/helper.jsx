import { v4 as uuidv4 } from "uuid";

// Provide an initial reducer initializer to set default todos if none
export function initialTodosReducer(init) {
  // allow previously serialized state (init may be null)
  if (init && Array.isArray(init)) return init;
  // sample starter data
  return [
    {
      id: uuidv4(),
      title: "Welcome! Try the app",
      description:
        "This is a sample task. Edit, complete, reorder, or delete it.",
      priority: "medium",
      dueDate: null,
      completed: false,
      createdAt: new Date().toISOString(),
    },
  ];
}

// Reducer for todos with actions add, edit, delete, toggle, reorder
export function todosReducer(state, action) {
  switch (action.type) {
    case "add":
      return [action.payload, ...state];

    case "edit": {
      const { id, updates } = action.payload;
      return state.map((t) => (t.id === id ? { ...t, ...updates } : t));
    }

    case "delete":
      return state.filter((t) => t.id !== action.payload.id);

    case "toggle":
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, completed: !t.completed } : t
      );

    case "reorder": {
      const { from, to } = action.payload;
      const copy = Array.from(state);
      const [moved] = copy.splice(from, 1);
      copy.splice(to, 0, moved);
      return copy;
    }

    default:
      return state;
  }
}
