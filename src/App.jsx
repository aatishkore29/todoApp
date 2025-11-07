import { useReducer, useMemo, useState, useEffect } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";
import SearchBar from "./components/SearchBar";
import useLocalStorage from "./hooks/useLocalStorage";
import { initialTodosReducer, todosReducer } from "./utils/helper";
function App() {
  // Use localStorage-backed state for todos. Persisting the reducer state.
  const [stored, setStored] = useLocalStorage("todos:v1", null);

  // Initialize reducer with persisted state if present
  const [todos, dispatch] = useReducer(
    todosReducer,
    stored ?? undefined,
    initialTodosReducer
  );

  // UI state
  const [filter, setFilter] = useState("all"); // all | active | completed
  const [query, setQuery] = useState("");

  // keep localStorage in sync whenever todos change
  useEffect(() => {
    setStored(todos);
  }, [todos, setStored]);

  // derived counts and lists
  const counts = useMemo(
    () => ({
      total: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos]
  );

  // Filtered & searched todos for rendering
  const visibleTodos = useMemo(() => {
    let list = todos;
    if (filter === "active") list = list.filter((t) => !t.completed);
    if (filter === "completed") list = list.filter((t) => t.completed);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.description || "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [todos, filter, query]);

  // Drag end handler to reorder todos
  function onDragEnd(result) {
    if (!result.destination) return;
    const from = result.source.index;
    const to = result.destination.index;
    dispatch({ type: "reorder", payload: { from, to } });
  }
  return (
    <>
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
          <header className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold">
              Advanced ToDo App
            </h1>
            <p className="text-sm text-gray-500">
              Add, search, reorder and track priorities & due dates.
            </p>
          </header>

          <main>
            <AddTodoForm dispatch={dispatch} />

            <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <SearchBar query={query} setQuery={setQuery} />
              <FilterButtons
                filter={filter}
                setFilter={setFilter}
                counts={counts}
              />
            </div>

            <div className="mt-6">
              <DragDropContext onDragEnd={onDragEnd}>
                <TodoList todos={visibleTodos} dispatch={dispatch} />
              </DragDropContext>
            </div>
          </main>

          <footer className="mt-6 text-xs text-gray-400">
            Built with React Hooks • LocalStorage persistence • Responsive
          </footer>
        </div>
      </div>
    </>
  );
}

export default App;
