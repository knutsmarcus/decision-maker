"use client";

import { toggleDone, removeItem } from "@/actions/items";

interface Item {
  id: string;
  name: string;
  done: boolean;
}

interface ItemListProps {
  items: Item[];
}

export default function ItemList({ items }: ItemListProps) {
  const active = items.filter((i) => !i.done);
  const done = items.filter((i) => i.done);

  return (
    <div className="space-y-4">
      {active.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
            In the wheel ({active.length})
          </h3>
          <ul className="space-y-1">
            {active.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 px-3 py-2 bg-gray-800/50 rounded-lg group"
              >
                <span className="text-white truncate">{item.name}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => toggleDone(item.id, true)}
                    className="text-xs px-2 py-1 text-green-400 hover:bg-green-400/20 rounded transition-colors"
                    title="Mark as done"
                  >
                    ✓
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-xs px-2 py-1 text-red-400 hover:bg-red-400/20 rounded transition-colors"
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {done.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
            Done ({done.length})
          </h3>
          <ul className="space-y-1">
            {done.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 px-3 py-2 bg-gray-800/30 rounded-lg group"
              >
                <span className="text-gray-500 line-through truncate">
                  {item.name}
                </span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => toggleDone(item.id, false)}
                    className="text-xs px-2 py-1 text-blue-400 hover:bg-blue-400/20 rounded transition-colors"
                    title="Undo"
                  >
                    ↩
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-xs px-2 py-1 text-red-400 hover:bg-red-400/20 rounded transition-colors"
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {items.length === 0 && (
        <p className="text-gray-500 text-center py-4">
          No items yet. Add some above!
        </p>
      )}
    </div>
  );
}
