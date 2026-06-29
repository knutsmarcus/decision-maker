"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import SpinWheel from "@/components/SpinWheel";
import ItemList from "@/components/ItemList";
import AddItemForm from "@/components/AddItemForm";
import PasteImportModal from "@/components/PasteImportModal";
import ResultModal from "@/components/ResultModal";
import SpinHistory from "@/components/SpinHistory";
import { logSpin } from "@/actions/items";

interface Item {
  id: string;
  name: string;
  done: boolean;
}

interface Spin {
  id: string;
  itemName: string;
  spunAt: string | Date;
}

interface ListDetailClientProps {
  list: {
    id: string;
    name: string;
    items: Item[];
    history: Spin[];
  };
}

export default function ListDetailClient({ list }: ListDetailClientProps) {
  const [result, setResult] = useState<string | null>(null);
  const [showPaste, setShowPaste] = useState(false);
  const loggedRef = useRef<string | null>(null);

  const activeItems = list.items.filter((i) => !i.done);
  const resultItem = list.items.find((i) => i.name === result);

  useEffect(() => {
    if (result && result !== loggedRef.current) {
      loggedRef.current = result;
      logSpin(list.id, result);
    }
  }, [result, list.id]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/"
            className="text-gray-400 hover:text-white transition-colors"
          >
            ← Back
          </Link>
          <h1 className="text-3xl font-bold">{list.name}</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Wheel */}
          <div className="flex-shrink-0 self-center lg:self-start">
            <SpinWheel
              items={activeItems.map((i) => i.name)}
              onResult={setResult}
            />
          </div>

          {/* Items sidebar */}
          <div className="flex-1 w-full space-y-4">
            <div className="flex gap-2">
              <div className="flex-1">
                <AddItemForm listId={list.id} />
              </div>
              <button
                onClick={() => setShowPaste(true)}
                className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-400 hover:text-white hover:border-gray-500 transition-colors text-sm whitespace-nowrap"
                title="Paste a list"
              >
                Paste list
              </button>
            </div>
            <ItemList items={list.items} />
            <SpinHistory history={list.history} />
          </div>
        </div>
      </div>

      {showPaste && (
        <PasteImportModal
          listId={list.id}
          onClose={() => setShowPaste(false)}
        />
      )}

      {result && (
        <ResultModal
          itemName={result}
          itemId={resultItem?.id}
          onClose={() => setResult(null)}
        />
      )}
    </div>
  );
}
