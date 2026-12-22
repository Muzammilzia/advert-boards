"use client";
import { useRef, useState } from "react";
import { StreetPanels } from "../AdvertisingFormats";
import { formats } from "../formats";

function Photo({i}: {i:number}) {
  return <img src={formats[i].image} alt={formats[i].alt} />;
}

export default function Concept({slug}: {slug:string}) {
  const [selected, select] = useState(slug === "spotlight" ? 3 : slug === "type" ? 1 : 0);
  const dialog = useRef<HTMLDialogElement>(null);
  const active = formats[selected];

  if (slug === "panels") return <StreetPanels preview />;

  if (slug === "postcards") return (
    <section className="postcards">
      <h2>Out on the street.</h2>
      <p>Four ways to bring your campaign outdoors.</p>
      <div className="stack">
        {formats.map((item,i)=>(
          <button key={item.name} aria-haspopup="dialog" onClick={()=>{select(i);dialog.current?.showModal()}}>
            <Photo i={i}/>
            <span>{item.name}<b aria-hidden>↗</b></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={active.name}>
        <button aria-label="Close" onClick={()=>dialog.current?.close()}>×</button>
        <Photo i={selected}/>
        <h3>{active.name}</h3><p>{active.description}</p>
      </dialog>
    </section>
  );

  if (slug === "type") return (
    <section className="type">
      <h2>Advertising formats</h2>
      <div className="lines">
        {formats.map((item,i)=>(
          <button key={item.name} aria-pressed={i===selected} onClick={()=>select(i)}>
            <Photo i={i}/><span>{item.name}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite">{active.description}</p>
    </section>
  );

  return (
    <section className="spotlight">
      <Photo i={selected}/>
      <header>
        <span>Advertising formats</span>
        <div>
          <button aria-label="Previous format" onClick={()=>select((selected+formats.length-1)%formats.length)}>←</button>
          <button aria-label="Next format" onClick={()=>select((selected+1)%formats.length)}>→</button>
        </div>
      </header>
      <div aria-live="polite" className="story">
        <h2>{active.name}</h2><p>{active.description}</p>
      </div>
      <div className="steps">
        {formats.map((item,i)=>(
          <button key={item.name} aria-pressed={selected===i} onClick={()=>select(i)}>
            <span>0{i+1}</span>{item.name}
          </button>
        ))}
      </div>
    </section>
  );
}

