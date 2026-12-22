"use client";
import { useState } from "react";
import { themes, variants } from "./themes";
import Board from "./Board";

export default function ThemesPage() {
  const [filter, setFilter] = useState("all");
  return (
    <main className="comparison">
      <div className="gallery-head">
        <h1>Advert Boards</h1>
        <nav aria-label="Filter variants" className="tabs">
          {["all", ...variants].map((v) => (
            <button data-letter={v.toUpperCase()} key={v} aria-pressed={filter === v} onClick={() => setFilter(v)}>
              {v === "all" ? "All" : "Variant " + v.toUpperCase()}
            </button>
          ))}
        </nav>
      </div>
      {["New directions", "Original directions"].map((title, group) => {
        const visible = themes
          .filter((t) => (group === 0 ? t.index >= 3 : t.index < 3))
          .filter((t) => filter === "all" || t.variant === filter);
        if (!visible.length) return null;
        return (
        <div key={title} className="collection">
          <h2>{title}</h2>
          <div className="gallery">
            {visible.map((t) => (
                <div key={t.href}>
                  <div className="caption">0{t.index + 1} / {t.name}</div>
                  <Board theme={t} preview />
                </div>
              ))}
          </div>
        </div>
        );
      })}
    </main>
  );
}


