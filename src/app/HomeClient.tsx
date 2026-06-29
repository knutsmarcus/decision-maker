"use client";

import { useState } from "react";
import Link from "next/link";
import { createList } from "@/actions/items";

interface ListItem {
  id: string;
  name: string;
  slug: string;
}

export default function HomeClient({ lists }: { lists: ListItem[] }) {
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    setCreating(true);
    await createList(trimmed);
    setNewName("");
    setCreating(false);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-3">Decision Maker</h1>
          <p className="text-gray-400 text-lg">
            Can&apos;t decide? Let the wheel choose for you.
          </p>
        </div>

        <form onSubmit={handleCreate} className="flex gap-2 mb-8">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New list name (e.g. Movies, Dinners)..."
            className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button
            type="submit"
            disabled={creating}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:opacity-50 transition-colors font-medium"
          >
            Create
          </button>
        </form>

        {lists.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p className="text-6xl mb-4">🎡</p>
            <p className="text-xl">No lists yet. Create one above!</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {lists.map((list) => (
              <Link
                key={list.id}
                href={`/list/${list.id}`}
                className="block p-6 bg-gray-900 border border-gray-800 rounded-xl hover:border-gray-600 transition-all hover:scale-[1.02] group"
              >
                <h2 className="text-xl font-bold group-hover:text-blue-400 transition-colors">
                  {list.name}
                </h2>
                <p className="text-gray-500 text-sm mt-1">
                  Click to spin →
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
