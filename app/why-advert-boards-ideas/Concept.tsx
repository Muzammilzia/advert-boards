"use client";
import FieldGuide from "../FieldGuide";
import {useState} from "react";
import {benefits} from "./ideas";

function Icon({i}:{i:number}) {
  return <svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <circle cx="23" cy="15" r="12" fill="var(--gold)" stroke="none"/>
    <path d={benefits[i].icon}/>
  </svg>;
}

const spaces = [
  {name:"Shahrah-e-Faisal",format:"Billboard",photo:"roam",traffic:"42,000",rate:150000,production:30000},
  {name:"Clifton",format:"Digital billboard",photo:"tidal",traffic:"31,000",rate:190000,production:0},
];

function Comparison() {
  const [period,setPeriod] = useState(0);
  const [saved,setSaved] = useState<number[]>([]);
  return <section className="compare">
    <div className="pitch">
      <small>Why Advert Boards?</small>
      <h2>See what fits<br/> your budget.</h2>
      <p>Compare formats, estimated traffic and total costs. Check dates and save your picks before you request a booking.</p>
      <div className="period">
        {["1–28 Mar","1–28 Apr"].map((label,i)=>
          <button key={label} aria-pressed={i===period} onClick={()=>setPeriod(i)}>{label}</button>
        )}
      </div>
      <small aria-live="polite">Sample listings · {saved.length} saved</small>
    </div>
    {spaces.map((space,i)=>{
      const chosen=saved.includes(i);
      const available=period===0||i===1;
      return <div className="site" key={space.name}>
        <img src={"/"+space.photo+".webp"} alt={space.format}/>
        <button aria-pressed={chosen} aria-label={"Shortlist "+space.name} onClick={() => setSaved(chosen?saved.filter(n=>n!==i):[...saved,i])}>
          <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill={chosen?"currentColor":"none"}><path d="M5 3h14v18l-7-5-7 5z"/></svg>
        </button>
        <div>
          <small>{space.format}</small>
          <h3>{space.name}</h3>
          <p className="availability" data-open={available}>{available?"Available":"Booked"}</p>
          <dl>
            <dt>Est. vehicles/day</dt><dd>{space.traffic}</dd>
            <dt>Rent</dt><dd>{space.rate.toLocaleString("en-US")}</dd>
            <dt>Production</dt><dd>{space.production.toLocaleString("en-US")}</dd>
          </dl>
          <strong>PKR {(space.rate+space.production).toLocaleString("en-US")}</strong> / 4 weeks
        </div>
      </div>;
    })}
  </section>
}

export default function Concept({slug}:{slug:string}) {
  const canvas = slug === "field-guide-canvas";
  const fieldGuide = slug === "field-guide" || canvas;
  const [active,setActive]=useState(0);
  const item=benefits[active];
  if(slug==="side-by-side") return <Comparison/>;
  if(slug==="at-a-glance") return <section className="overview">
    <h2>Why Advert Boards?</h2>
    <div className="reasons">
      {benefits.map((b,i)=><div key={b.title}><Icon i={i}/><h3>{b.title}</h3><p>{b.copy}</p></div>)}
    </div>
  </section>;

  if(fieldGuide) return <FieldGuide canvas={canvas}/>;

  return <section className="journey">
    <img src={"/"+item.photo+".webp"} alt=""/>
    <div className="chapter" aria-live="polite">
      <small>Why Advert Boards?　 /　 0{active+1} of 06</small>
      <h2>{item.title}</h2>
      <p>{item.copy}</p>
      <div className="turn">
        <button aria-label="Previous benefit" onClick={()=>setActive((active+5)%6)}>←</button>
        <button aria-label="Next benefit" onClick={()=>setActive((active+1)%6)}>→</button>
      </div>
    </div>
    <div className="film">
      {benefits.map((b,i)=><button key={b.title} aria-label={b.title} aria-pressed={i===active} onClick={()=>setActive(i)}>
        <img src={"/"+b.photo+".webp"} alt=""/>
      </button>)}
    </div>
  </section>;
}
