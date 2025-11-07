const colors = {
  low: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-700",
};

export default function PriorityBadge({ priority }) {
  return (
    <span
      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
        colors[priority] || colors.medium
      }`}
    >
      {priority}
    </span>
  );
}
