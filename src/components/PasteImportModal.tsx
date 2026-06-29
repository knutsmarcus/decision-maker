"use client";

import { useState } from "react";
import { addItem } from "@/actions/items";

interface PasteImportModalProps {
  listId: string;
  onClose: () => void;
}

export default function PasteImportModal({
  listId,
  onClose,
}: PasteImportModalProps) {
  const [text, setText] = useState("");
  const [importing, setImporting] = useState(false);

  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  async function handleImport() {
    if (lines.length === 0) return;
    setImporting(true);
    for (const name of lines) {
      await addItem(listId, name);
    }
    setImporting(false);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl">
        <h2 className="text-xl font-bold text-white">Paste your list</h2>
        <p className="text-gray-400 text-sm">
          One item per line. Empty lines are ignored.
        </p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={"Inception\nThe Matrix\nInterstellar\nPulp Fiction"}
          rows={8}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors resize-none font-mono text-sm"
          autoFocus
        />
        {lines.length > 0 && (
          <p className="text-sm text-gray-400">
            {lines.length} item{lines.length !== 1 ? "s" : ""} to add
          </p>
        )}
        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            disabled={lines.length === 0 || importing}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:opacity-50 transition-colors font-medium"
          >
            {importing
              ? "Importing..."
              : `Add ${lines.length} item${lines.length !== 1 ? "s" : ""}`}
          </button>
        </div>
      </div>
    </div>
  );
}
