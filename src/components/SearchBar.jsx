export default function SearchBar({ query, setQuery }) {
  return (
    <div className="flex items-center gap-2 flex-1">
      <input
        aria-label="Search todos"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title or description"
        className="w-full input-style"
      />
    </div>
  );
}
