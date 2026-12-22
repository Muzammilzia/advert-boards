"use client";

import { useState } from "react";
import { formats } from "../formats";
import ListYourSpace, { benefits, Invite, money } from "../ListYourSpace";

const sites = ["Shahrah-e-Faisal", "Clifton", "Gulshan-e-Iqbal"];
function Portfolio(){
  const [index,setIndex] = useState(0);
  return <section className="portfolio">
    <div className="pitch">
      <small>For media owners</small>
      <h2>Get your space<br/>seen.</h2>
      <p>Put your boards in front of brands planning their next campaign. Set your rates, choose your dates and let advertisers book online.</p>
      <Invite/>
    </div>
    <div className="folio">
      {[2,1,0].map(offset=>{
        const i = (index+offset)%3;
        return <div key={i} className={"sheet layer"+offset} aria-hidden={offset!==0}>
          <img src={formats[i].image} alt={formats[i].alt}/>
          <div><small>{formats[i].name} · Karachi</small><h3>{sites[i]}</h3></div>
        </div>
      })}
      <div className="stepper">
        <button aria-label="Previous listing" onClick={()=>setIndex((index+2)%3)}>←</button>
        <span aria-live="polite">0{index+1} / 03</span>
        <button aria-label="Next listing" onClick={()=>setIndex((index+1)%3)}>→</button>
      </div>
    </div>
  </section>
}

function Desk(){
  const [tab,setTab] = useState(2);
  const [automatic,setAutomatic] = useState(true);
  return <section className="desk">
    <div className="pitch">
      <small>For media owners</small>
      <h2>Every board,<br/>one place.</h2>
      <p>Manage listings, accept bookings automatically and see what each space earns.</p>
      <Invite/>
    </div>
    <div className="panel">
      <small>Owner dashboard · Sample data</small>
      <div className="tabs">{["Spaces","Bookings","Revenue"].map((name,i)=>
        <button key={name} aria-pressed={tab===i} onClick={()=>setTab(i)}>{name}</button>)}</div>
      {tab===2 ? <>
        <p>Rental income · June</p>
        <h3>PKR 320,000</h3>
        <div className="bars">{[160,210,180,260,225,320].map((value,i)=>
          <div key={i} title={money(value*1000)}><b style={{height:value/3.2+"%"}}/>{["Jan","Feb","Mar","Apr","May","Jun"][i]}</div>)}</div>
      </> : <>
        {tab===1 && <button className="toggle" aria-pressed={automatic} onClick={()=>setAutomatic(!automatic)}>Auto-booking <strong>{automatic?"On":"Off"}</strong></button>}
        {sites.map((name,i)=><div className="entry" key={name}>
          <img src={formats[i].image} alt=""/>{name}
          <span>{tab===0?["Booked","Open","Booked"][i]:["1–14 Jun","Open","8–28 Jun"][i]}</span>
        </div>)}
      </>}
    </div>
  </section>
}

function Street(){
  return <section className="street">
    <img src="/roam.webp" alt=""/>
    <div className="pitch">
      <small>For media owners</small>
      <h2>List your space.</h2>
      <p>Help brands find your next available board.</p>
      <Invite/>
    </div>
    <div className="perks">{benefits.map(([title,copy],i)=>
      <div key={title}><small>0{i+1}</small><h3>{title}</h3><p>{copy}</p></div>)}</div>
  </section>
}

function RateCard(){
  const [rate,setRate] = useState(45000);
  const [weeks,setWeeks] = useState(3);
  return <section className="rate">
    <div className="pitch">
      <small>For media owners</small>
      <h2>What could your board earn?</h2>
      <p>Set your weekly rate and see how filling open dates could add up over four weeks.</p>
      <Invite/>
    </div>
    <div className="receipt">
      <small>Rental estimate · 4 weeks</small>
      <label>Weekly rate <strong>{money(rate)}</strong>
        <input type="range" min="5000" max="200000" step="5000" value={rate} onChange={e=>setRate(+e.target.value)}/>
      </label>
      <label>Weeks booked <strong>{weeks} of 4</strong>
        <input type="range" min="0" max="4" value={weeks} onChange={e=>setWeeks(+e.target.value)}/>
      </label>
      <div>Estimated gross income<output>{money(rate*weeks)}</output>
      <p>Before fees, taxes and operating costs.</p></div>
    </div>
  </section>
}

export default function Concept({slug}:{slug:string}){
  if(slug==="field-guide") return <ListYourSpace/>;
  if(slug==="portfolio") return <Portfolio/>;
  if(slug==="owner-desk") return <Desk/>;
  if(slug==="street-level") return <Street/>;
  return <RateCard/>;
}
