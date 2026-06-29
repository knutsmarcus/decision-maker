"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { toggleDone } from "@/actions/items";

interface ResultModalProps {
  itemName: string;
  itemId: string | undefined;
  onClose: () => void;
}

export default function ResultModal({
  itemName,
  itemId,
  onClose,
}: ResultModalProps) {
  useEffect(() => {
    const burst = (angle: number, origin: { x: number; y: number }) =>
      confetti({
        particleCount: 60,
        angle,
        spread: 55,
        origin,
        colors: ["#CC2233", "#C9A84C", "#FFF5E1", "#FFE4A0"],
      });
    burst(60, { x: 0, y: 0.7 });
    burst(120, { x: 1, y: 0.7 });
    const timer = setTimeout(() => {
      confetti({
        particleCount: 30,
        spread: 100,
        origin: { x: 0.5, y: 0.4 },
        colors: ["#CC2233", "#C9A84C", "#FFF5E1"],
      });
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div
        className="max-w-sm w-full text-center space-y-6"
        style={{
          background: "#1a0a0a",
          border: "3px solid #C9A84C",
          borderRadius: "16px",
          padding: "2rem",
          boxShadow: "0 0 40px rgba(201,168,76,0.2)",
        }}
      >
        <p
          style={{
            color: "#C9A84C",
            fontSize: "14px",
            textTransform: "uppercase",
            letterSpacing: "3px",
          }}
        >
          Step right up!
        </p>
        <h2
          style={{
            color: "#FFF5E1",
            fontSize: "18px",
            fontWeight: "normal",
          }}
        >
          Tonight&apos;s pick is...
        </h2>
        <p
          style={{
            color: "#CC2233",
            fontSize: "32px",
            fontWeight: "bold",
            textShadow: "0 2px 8px rgba(204,34,51,0.3)",
          }}
        >
          {itemName}
        </p>
        <div className="flex gap-3 justify-center pt-2">
          <button
            onClick={async () => {
              if (itemId) await toggleDone(itemId, true);
              onClose();
            }}
            style={{
              background: "#C9A84C",
              color: "#1a0a0a",
              border: "none",
              borderRadius: "999px",
              padding: "10px 24px",
              fontWeight: "bold",
              fontSize: "14px",
              cursor: "pointer",
            }}
            className="hover:opacity-90 transition-opacity"
          >
            Done with it!
          </button>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              color: "#C9A84C",
              border: "2px solid #C9A84C",
              borderRadius: "999px",
              padding: "10px 24px",
              fontWeight: "bold",
              fontSize: "14px",
              cursor: "pointer",
            }}
            className="hover:opacity-80 transition-opacity"
          >
            Spin again
          </button>
        </div>
      </div>
    </div>
  );
}
