export default function FilterButtons({ filter, setFilter, counts }) {
  return (
    <div className="flex items-center gap-2">
      {["all", "active", "completed"].map((key) => (
        <button
          key={key}
          className={`px-3 py-1 rounded-full text-sm ${
            filter === key
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 text-gray-700"
          }`}
          onClick={() => setFilter(key)}
        >
          {key === "all"
            ? `All (${counts.total})`
            : key === "active"
            ? `Active (${counts.active})`
            : `Completed (${counts.completed})`}
        </button>
      ))}
    </div>
  );
}
