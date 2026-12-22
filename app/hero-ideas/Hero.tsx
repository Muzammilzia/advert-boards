"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ideas } from "./ideas";

const daytime = [
  { image: "/roam.webp", format: "Billboards", city: "Karachi", area: "Shahrah-e-Faisal", alt: "Roam billboard above a palm-lined boulevard", size: "40 × 20 ft", rate: "350,000" },
  { image: "/poster-club-c.webp", format: "Wall posters", city: "Lahore", area: "Gulberg", alt: "Verde lemon poster on a sunlit wall", size: "24 × 10 ft", rate: "140,000" },
  { image: "/zest.webp", format: "Bus shelters", city: "Islamabad", area: "Blue Area", alt: "Yellow Zest poster at a shaded bus stop", size: "4 × 6 ft", rate: "65,000" },
];

const lookbook = [
  { image: "/tidal.webp", format: "Digital screens", city: "Karachi", area: "Clifton", alt: "Blue wave on a curved digital billboard at dusk", size: "60 × 18 ft", rate: "480,000" },
  ...daytime,
];

function Pin() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>
  </svg>;
}

export default function Hero({index, landingLogo}: {index: number; landingLogo?: React.ReactElement}) {
  const landing = Boolean(landingLogo);
  const Title = landing ? "h1" : "h2";
  const {slug} = ideas[index];
  const sites = slug === "after-dark" ? lookbook : daytime;
  const [active, setActive] = useState(index === 0 ? 1 : index === 3 ? 2 : 0);
  const [city, setCity] = useState(0);
  const [view, setView] = useState<"all" | "one" | "guide" | "login">("all");
  const dialog = useRef<HTMLDialogElement>(null);
  const site = sites[active];

  function open(mode: typeof view, selected = active) {
    setActive(selected);
    setView(mode);
    dialog.current?.showModal();
  }

  return (
    <div className={"concept " + ideas[index].slug}>
      {landing ? (
        <nav className="landing-nav" aria-label="Main navigation">
          {landingLogo}
          <div>
            <button onClick={() => open("all")}>Find Spaces</button>
            <a href="#how-it-works">How it works</a>
            <Link href="/contact-us">Contact Us</Link>
          </div>
          <button className="login" onClick={() => open("login")}>Log in</button>
        </nav>
      ) : (
      <header className="mast">
        <strong>Advert Boards</strong>
        <button onClick={() => open("guide")}>How it works</button>
        <button className="outline" onClick={() => open("all")}>Browse spaces ↗</button>
      </header>
      )}

      {index === 0 && <div className="split">
        <div className="copy">
          <small>Outdoor advertising in Pakistan</small>
          <h2>Own the <br/>street.</h2>
          <p>Find outdoor ad spaces in your city and compare monthly rates side by side.</p>
          <form onSubmit={e => {e.preventDefault(); open("one", city)}}>
            <Pin/>
            <select aria-label="Choose a city" value={city} onChange={e => setCity(Number(e.target.value))}>
              {sites.map((s,i) => <option key={s.city} value={i}>{s.city}</option>)}
            </select>
            <button className="pill">Find spaces →</button>
          </form>
        </div>
        <div className="portrait">
          <img src={sites[1].image} alt={sites[1].alt}/>
          <button onClick={() => open("one",1)}><Pin/> Gulberg, Lahore ↗</button>
        </div>
      </div>}

      {index === 1 && <div className="scene">
        <img src={site.image} alt={site.alt}/>
        <div className="copy">
          <small>Featured spaces　 /　 0{active+1} of 03</small>
          <h2>Make the city<br/>your canvas.</h2>
          <button className="pill" onClick={() => open("one")}>View this space ↗</button>
        </div>
        <div className="slide-controls">
          <span aria-live="polite"><Pin/>{site.area}, {site.city}</span>
          <button aria-label="Previous space" onClick={() => setActive((active+2)%3)}>←</button>
          <button aria-label="Next space" onClick={() => setActive((active+1)%3)}>→</button>
        </div>
      </div>}

      {index === 2 && <div className="editorial">
        <h2>Out in the real world.</h2>
        <p>Find a home for your next campaign, from bus stops to billboards.</p>
        <button className="pill" onClick={() => open("all")}>Explore spaces →</button>
        <div className="prints">
          {[2,1,0].map(i => <button key={i} onClick={() => open("one",i)}>
            <img src={sites[i].image} alt={sites[i].alt}/>
          </button>)}
        </div>
      </div>}

      {index === 3 && <div className="split">
        <div className="portrait">
          <img src={site.image} alt={site.alt}/>
          <button onClick={() => open("one")}><Pin/>{site.area}, {site.city} ↗</button>
        </div>
        <div className="copy">
          <small>Choose a format</small>
          <h2>Where will you<br/>show up?</h2>
          <div className="formats">
            {sites.map((s,i) => <button key={s.format} aria-pressed={i===active} onClick={() => setActive(i)}>
              <span>0{i+1}</span>{s.format}<b>{i===active ? "●" : "↗"}</b>
            </button>)}
          </div>
          <button className="pill" onClick={() => open("one")}>Explore {site.format.toLowerCase()} →</button>
        </div>
      </div>}

      {slug === "city-editions" && <div className="editions">
        <div className="edition-title">
          <h2>Pick your city.</h2>
          <div className="city-tabs">
            {sites.map((s,i) => <button key={s.city} aria-pressed={i===active}
              onClick={() => setActive(i)}>{s.city}</button>)}
          </div>
        </div>
        <div className="panorama">
          <img src={site.image} alt={site.alt} />
          <button className="price-tag" onClick={() => open("one")} aria-live="polite">
            <span><Pin/> {site.area}</span>
            <span>{site.format} · PKR {site.rate} / month</span>
            <b aria-hidden>↗</b>
          </button>
        </div>
      </div>}

      {slug === "street-prints" && <div className="spread">
        <div className="spread-title">
          <small>Outdoor advertising in Pakistan</small>
          <Title>Take it<br/>outside.</Title>
          <p>Find the billboard, wall or bus stop your audience passes every day.</p>
          <button className="pill" onClick={() => open("all")}>Explore spaces{!landing && " →"}</button>
        </div>
        {[1,2,0].map(i => <button className={"postcard print-"+i} key={i} onClick={() => open("one",i)}>
          <img src={sites[i].image} alt={sites[i].alt}/>
          <span>{sites[i].city} ↗</span>
        </button>)}
      </div>}

      {slug === "after-dark" && <div className="cinema">
        <img src={site.image} alt={site.alt}/>
        <div className="cinema-copy">
          <small aria-live="polite">0{active+1} / 04　 {site.area}, {site.city}</small>
          <h2>{["Light up the city.", "Own the road.", "Turn heads.", "Make them stop."][active]}</h2>
          <button className="pill" onClick={() => open("one")}>View this space ↗</button>
        </div>
        <div className="filmstrip">
          {sites.map((s,i) => <button key={s.image} aria-label={s.format+" in "+s.area}
            aria-pressed={i===active} onClick={() => setActive(i)}>
            <img src={s.image} alt=""/>
          </button>)}
        </div>
      </div>}

      <dialog id={landing ? "marketplace-preview" : undefined} ref={dialog} onClose={() => setView("all")} aria-label="Marketplace preview">
        <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
        {view === "login" ? <>
          <h3>Log in</h3>
          <p>Sign-in is unavailable in this preview. You can still browse sample spaces.</p>
          <button className="pill" onClick={() => setView("all")}>Find Spaces →</button>
        </> : view === "guide" ? <>
          <h3>How it works</h3>
          <p>Choose a city or ad format. Compare placement photos, sizes and monthly rates before shortlisting a space.</p>
          <button className="pill" onClick={() => setView("all")}>See sample spaces →</button>
        </> : <>
          <h3>{view === "all" ? "Explore spaces" : site.city}</h3>
          <p>Example listings and rates for this design preview.</p>
          {sites.map((s,i) => view === "one" && active !== i ? null :
            <div className="listing" key={s.city}>
              <img src={s.image} alt={s.alt}/>
              <strong>{s.area}, {s.city}</strong>
              <div>{s.format} · {s.size} · PKR {s.rate} / month</div>
            </div>)}
          {view === "one" && <button className="pill" onClick={() => setView("all")}>Compare all spaces →</button>}
        </>}
      </dialog>
    </div>
  );
}

