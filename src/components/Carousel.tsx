"use client";
import { useRef } from "react";

export default function Carousel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const w = el.clientWidth;
    el.scrollBy({ left: dir * (w * 0.9), behavior: "smooth" });
  };

  const btn: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 1,
    width: 40,
    height: 40,
    borderRadius: 999,
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 8px rgba(0,0,0,.08)",
    color: "#0b0b0b",
    lineHeight: "40px",
    textAlign: "center",
    cursor: "pointer",
    userSelect: "none",
  };

  return (
    <div style={{ position: "relative", padding: "0 12px" }}>
      <button
        onClick={() => scroll(-1)}
        aria-label="Previous"
        style={{ ...btn, left: -32 }}
      >
        ‹
      </button>

      <div
        ref={ref}
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(220px, 280px)",
          gap: 16,
          overflowX: "auto",
          padding: "8px 4px",
          scrollSnapType: "x mandatory",
        }}
      >
        {children}
      </div>

      <button
        onClick={() => scroll(1)}
        aria-label="Next"
        style={{ ...btn, right: -32 }}
      >
        ›
      </button>
    </div>
  );
}
