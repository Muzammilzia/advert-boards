"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Brand } from "./Brand";

const sites = [
  { image: "/roam.webp", format: "Billboards", city: "Karachi", area: "Shahrah-e-Faisal", alt: "Roam billboard above a palm-lined boulevard", size: "40 × 20 ft", rate: "350,000" },
  { image: "/poster-club-c.webp", format: "Wall posters", city: "Lahore", area: "Gulberg", alt: "Verde lemon poster on a sunlit wall", size: "24 × 10 ft", rate: "140,000" },
  { image: "/zest.webp", format: "Bus shelters", city: "Islamabad", area: "Blue Area", alt: "Yellow Zest poster at a shaded bus stop", size: "4 × 6 ft", rate: "65,000" },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [view, setView] = useState<"all" | "one">("all");
  const dialog = useRef<HTMLDialogElement>(null);
  const site = sites[active];

  function open(mode: typeof view, selected = active) {
    setActive(selected);
    setView(mode);
    dialog.current?.showModal();
  }

  return (
    <div className="concept street-prints">
      <nav className="landing-nav" aria-label="Main navigation">
        <Brand/>
        <div>
          <button onClick={() => open("all")}>Find Spaces</button>
          <a href="#how-it-works">How it works</a>
          <Link href="/contact-us">Contact Us</Link>
        </div>
        <Link className="login" href="/auth/login">Log in</Link>
      </nav>
      <div className="spread">
        <div className="spread-title">
          <small>Outdoor advertising in Pakistan</small>
          <h1>Take it<br/>outside.</h1>
          <p>Find the billboard, wall or bus stop your audience passes every day.</p>
          <button className="pill" onClick={() => open("all")}>Explore spaces</button>
        </div>
        {[1,2,0].map(i => <button className={"postcard print-"+i} key={i} onClick={() => open("one",i)}>
          <img src={sites[i].image} alt={sites[i].alt}/>
          <span>{sites[i].city} ↗</span>
        </button>)}
      </div>

      <dialog id="marketplace-preview" ref={dialog} onClose={() => setView("all")} aria-label="Marketplace preview">
        <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
        <h3>{view === "all" ? "Explore spaces" : site.city}</h3>
        <p>Example listings and rates for this design preview.</p>
        {sites.map((s,i) => view === "one" && active !== i ? null :
          <div className="listing" key={s.city}>
            <img src={s.image} alt={s.alt}/>
            <strong>{s.area}, {s.city}</strong>
            <div>{s.format} · {s.size} · PKR {s.rate} / month</div>
          </div>)}
        {view === "one" && <button className="pill" onClick={() => setView("all")}>Compare all spaces →</button>}
      </dialog>
    </div>
  );
}

