"use client";

interface Spin {
  id: string;
  itemName: string;
  spunAt: string | Date;
}

function formatDate(dateStr: string | Date): string {
  const date = typeof dateStr === "string" ? new Date(dateStr) : dateStr;
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / 86400000);

  if (days === 0) {
    return "Today";
  } else if (days === 1) {
    return "Yesterday";
  } else if (days < 7) {
    return `${days} days ago`;
  }
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function SpinHistory({ history }: { history: Spin[] }) {
  if (history.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3
        className="text-sm font-semibold uppercase tracking-wider"
        style={{ color: "#C9A84C" }}
      >
        Past picks
      </h3>
      <ul className="space-y-1">
        {history.map((spin) => (
          <li
            key={spin.id}
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg"
            style={{ background: "rgba(201,168,76,0.06)" }}
          >
            <span className="text-white truncate">{spin.itemName}</span>
            <span className="text-xs whitespace-nowrap" style={{ color: "#C9A84C" }}>
              {formatDate(spin.spunAt)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
