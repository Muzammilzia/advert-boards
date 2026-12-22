"use client";

import { useState } from "react";
import { benefits } from "./why-advert-boards-ideas/ideas";
import "./field-guide.css";

type GuideProps = {
  canvas?: boolean;
  heading?: string;
  items?: Pick<typeof benefits[number], "title" | "copy" | "photo" | "label" | "example">[];
  initialIndex?: number;
  children?: React.ReactNode;
};

export default function FieldGuide({
  canvas = false, heading = "Why Advert Boards?", items = benefits, initialIndex = 1, children,
}: GuideProps) {
  const [active, setActive] = useState(initialIndex);
  const item = items[active];

  return <section aria-label={heading} className={canvas ? "field canvas" : "field"}>
    <div>
      <h2>{heading}</h2>
      {items.map((b,i)=>
        <button className="reason" key={b.title} aria-pressed={active===i} onClick={()=>setActive(i)}>
          <span>0{i+1}</span>{b.title}<span aria-hidden>{active===i?"→":"↗"}</span>
        </button>)}
      {children}
    </div>
    <div className="print" aria-live="polite">
      <img src={"/"+item.photo+".webp"} alt=""/>
      <div><small>{item.label} · Example</small><h3>{item.example}</h3><p>{item.copy}</p></div>
    </div>
  </section>;
}
