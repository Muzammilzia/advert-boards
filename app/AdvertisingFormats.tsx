"use client";

import { useState } from "react";
import { formats } from "./formats";
import styles from "./StreetPanels.module.css";

export function StreetPanels({ preview = false }: { preview?: boolean }) {
  const [selected, select] = useState(0);

  return (
    <section className={styles.panels} aria-label="Advertising formats" data-preview={preview}>
      <header>
        <h2>Advertising formats</h2>
        <span aria-hidden="true">0{selected + 1} / 0{formats.length}</span>
      </header>
      <div className={styles.rail}>
        {formats.map((item, i) => (
          <button
            key={item.name}
            aria-pressed={selected === i}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") select(i);
            }}
            onClick={() => select(i)}
          >
            <img src={item.image} alt={item.alt} loading="lazy" />
            <span className={styles.number} aria-hidden="true">0{i + 1}</span>
            <span className={styles.title}>{item.name}</span>
            {i === selected && <span className={styles.summary}>{item.description}</span>}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function AdvertisingFormats() {
  return (
    <div id="advertising-formats" className={styles.landing}>
      <div className={styles.frame}><StreetPanels /></div>
    </div>
  );
}
