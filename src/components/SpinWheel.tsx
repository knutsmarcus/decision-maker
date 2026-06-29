"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { playTick, playFanfare, playCoinInsert } from "@/lib/sounds";

const SEGMENT_PAIRS = [
  { bg: "#CC2233", text: "#FFF5E1" },
  { bg: "#FFF5E1", text: "#5C1018" },
];

interface SpinWheelProps {
  items: string[];
  onResult: (item: string) => void;
}

export default function SpinWheel({ items, onResult }: SpinWheelProps) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useRef(320);
  const tickRafRef = useRef<number>(0);
  const lastSegRef = useRef(-1);

  const drawWheel = useCallback(
    (ctx: CanvasRenderingContext2D, size: number) => {
      const center = size / 2;
      const radius = size / 2 - 16;
      const n = items.length;

      ctx.clearRect(0, 0, size, size);

      if (n === 0) {
        ctx.beginPath();
        ctx.arc(center, center, radius, 0, Math.PI * 2);
        ctx.fillStyle = "#1a0a0a";
        ctx.fill();
        ctx.strokeStyle = "#C9A84C";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = "#E8C9A0";
        ctx.font = "500 14px system-ui";
        ctx.textAlign = "center";
        ctx.fillText("Add items to spin!", center, center);
        return;
      }

      const segAngle = (Math.PI * 2) / n;

      // Draw segments
      for (let i = 0; i < n; i++) {
        const startAngle = i * segAngle - Math.PI / 2;
        const endAngle = startAngle + segAngle;
        const colors = SEGMENT_PAIRS[i % 2];

        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors.bg;
        ctx.fill();

        // Gold divider
        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.lineTo(
          center + Math.cos(startAngle) * radius,
          center + Math.sin(startAngle) * radius
        );
        ctx.strokeStyle = "#C9A84C";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Gold outer ring
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "#C9A84C";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(center, center, radius + 2, 0, Math.PI * 2);
      ctx.strokeStyle = "#8B6914";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Light bulbs around edge
      const bulbCount = Math.max(12, n * 3);
      for (let i = 0; i < bulbCount; i++) {
        const angle = (i / bulbCount) * Math.PI * 2 - Math.PI / 2;
        const bx = center + Math.cos(angle) * (radius + 8);
        const by = center + Math.sin(angle) * (radius + 8);
        ctx.beginPath();
        ctx.arc(bx, by, 3, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? "#FFE4A0" : "#FFF5D0";
        ctx.fill();
      }

      // Text on segments
      for (let i = 0; i < n; i++) {
        const midAngle = i * segAngle + segAngle / 2 - Math.PI / 2;
        const colors = SEGMENT_PAIRS[i % 2];
        const textRadius = radius * 0.62;
        const maxWidth = radius * 0.5;

        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(midAngle);

        const fontSize = n <= 4 ? 15 : n <= 8 ? 13 : 11;
        ctx.font = `bold ${fontSize}px system-ui`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Text shadow for readability
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;

        ctx.fillStyle = colors.text;

        let label = items[i];
        const measured = ctx.measureText(label);
        if (measured.width > maxWidth) {
          while (ctx.measureText(label + "...").width > maxWidth && label.length > 0) {
            label = label.slice(0, -1);
          }
          label += "...";
        }

        ctx.fillText(label, textRadius, 0);
        ctx.restore();
      }

      // Center hub
      ctx.beginPath();
      ctx.arc(center, center, 18, 0, Math.PI * 2);
      ctx.fillStyle = "#C9A84C";
      ctx.fill();
      ctx.strokeStyle = "#8B6914";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(center, center, 10, 0, Math.PI * 2);
      ctx.fillStyle = "#1a0a0a";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(center, center, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#C9A84C";
      ctx.fill();
    },
    [items]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const size = sizeRef.current;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);
    drawWheel(ctx, size);
  }, [drawWheel]);

  const spin = useCallback(() => {
    if (spinning || items.length === 0) return;
    playCoinInsert();
    setSpinning(true);

    const spins = 5 + Math.random() * 5;
    const winnerIndex = Math.floor(Math.random() * items.length);
    const segmentAngle = 360 / items.length;
    const targetAngle = 360 - (winnerIndex * segmentAngle + segmentAngle / 2);
    const totalRotation = rotation + spins * 360 + targetAngle;

    setRotation(totalRotation);

    // Tick sounds: poll the computed transform to detect segment crossings
    lastSegRef.current = -1;
    const canvas = canvasRef.current;
    const tickLoop = () => {
      if (!canvas) return;
      const style = getComputedStyle(canvas);
      const matrix = new DOMMatrix(style.transform);
      const angle = Math.atan2(matrix.b, matrix.a) * (180 / Math.PI);
      const normalized = ((angle % 360) + 360) % 360;
      const currentSeg = Math.floor(normalized / segmentAngle);
      if (lastSegRef.current !== -1 && currentSeg !== lastSegRef.current) {
        playTick(0.8 + Math.random() * 0.4);
      }
      lastSegRef.current = currentSeg;
      tickRafRef.current = requestAnimationFrame(tickLoop);
    };
    tickRafRef.current = requestAnimationFrame(tickLoop);

    setTimeout(() => {
      cancelAnimationFrame(tickRafRef.current);
      setSpinning(false);
      playFanfare();
      onResult(items[winnerIndex]);
    }, 4000);
  }, [spinning, items, rotation, onResult]);

  const size = sizeRef.current;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        {/* Pointer */}
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-10"
          style={{
            width: 0,
            height: 0,
            borderLeft: "14px solid transparent",
            borderRight: "14px solid transparent",
            borderTop: "30px solid #C9A84C",
            filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.4))",
          }}
        />

        {/* Wheel */}
        <canvas
          ref={canvasRef}
          style={{
            width: size,
            height: size,
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)"
              : "none",
          }}
        />
      </div>

      <button
        onClick={spin}
        disabled={spinning || items.length === 0}
        className="disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95"
        style={{
          background: "#CC2233",
          color: "#FFF5E1",
          border: "3px solid #C9A84C",
          borderRadius: "999px",
          padding: "12px 36px",
          fontSize: "18px",
          fontWeight: "bold",
          letterSpacing: "2px",
          textTransform: "uppercase",
          cursor: spinning ? "not-allowed" : "pointer",
        }}
      >
        {spinning ? "Spinning..." : "Spin the wheel"}
      </button>
    </div>
  );
}
