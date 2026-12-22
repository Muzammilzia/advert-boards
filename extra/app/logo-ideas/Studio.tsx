"use client";

import Link from "next/link";
import { useState } from "react";
import type { Logo } from "./logos";
import s from "./logos.module.css";
import { Brand, Mark } from "./Brand";

function symbolUrl(logo:Logo) {
  const accent = logo.accent ? '<path fill="#F4CC5A" d="'+logo.accent+'"/>' : "";
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#103A30" fill-rule="evenodd" d="'+logo.path+'"/>'+accent+'</svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}

export default function Studio({logos,index}: {logos: Logo[]; index?:number}) {
  const [symbol,setSymbol] = useState(false);
  const [mono,setMono] = useState(false);
  const [outLoudOnly,setOutLoudOnly] = useState(false);
  const controls = <div className={s.controls}>
    {index === undefined && <button aria-pressed={outLoudOnly} onClick={() => setOutLoudOnly(!outLoudOnly)}>Out Loud only</button>}
    <div>{["Full logo","Symbol"].map((label,i) =>
      <button key={label} aria-pressed={symbol===Boolean(i)} onClick={()=>setSymbol(Boolean(i))}>{label}</button>
    )}</div>
    <button aria-pressed={mono} onClick={()=>setMono(!mono)}><i/>Mono</button>
  </div>;

  if (index === undefined) return <div className={s.wrap}>
    <Link className={s.back} href="/">← Advert Boards</Link>
    <header className={s.heading}>
      <h1>Logo ideas</h1>
      {controls}
    </header>
    <div className={s.grid} data-mono={mono}>
      {logos.map((logo,i) => outLoudOnly && !logo.slug.startsWith("out-loud") ? null : <Link key={logo.slug} href={"/logo-ideas/"+logo.slug} className={s.tile}>
        <div className={s.canvas} data-tone={logo.color}><Brand logo={logo} symbol={symbol}/></div>
        <div className={s.label}><span>{String(i+1).padStart(2,"0")}</span>{logo.name}<b aria-hidden>↗</b></div>
      </Link>)}
    </div>
  </div>;

  const logo = logos[index];
  return <div className={s.wrap}>
    <nav className={s.navigation}>
      <Link href="/logo-ideas">← All logos</Link>
      <div>
        <Link aria-label="Previous logo" href={"/logo-ideas/"+logos[(index+logos.length-1)%logos.length].slug}>←</Link>
        {index+1} / {logos.length}
        <Link aria-label="Next logo" href={"/logo-ideas/"+logos[(index+1)%logos.length].slug}>→</Link>
      </div>
    </nav>
    <header className={s.heading}><h1>{logo.name}</h1>{controls}</header>
    <div className={s.detail} data-mono={mono}>
      <div className={s.canvas} data-tone={logo.color}><Brand logo={logo} symbol={symbol}/></div>
      <div className={s.notes}>
        <p>{logo.description}</p>
        <div className={s.sizes}>{[16,32,64].map(size=>
          <div key={size}><Mark logo={logo} size={size}/><span>{size}px</span></div>)}
        </div>
        <a className={s.download} href={symbolUrl(logo)} download={logo.slug+".svg"}>Download color symbol ↓ SVG</a>
      </div>
    </div>
    <h2>Navbar preview</h2>
    <div className={s.sample}>
      <div className={s.bar}>
        <Brand logo={logo}/>
        <span>Find Spaces　　 How it works</span>
        <span>Log in</span>
      </div>
    </div>
  </div>;
}

