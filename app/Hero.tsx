import Link from "next/link";
import { Brand } from "./Brand";
import NavActions from "./NavActions";
import { spaces } from "./spaces/data";

const postcards = ["shahrah-e-faisal", "gulberg", "blue-area"].map(slug => spaces.find(space => space.slug === slug)!);

export default function Hero() {
  return (
    <div className="concept street-prints">
      <nav className="landing-nav" aria-label="Main navigation">
        <Brand/>
        <NavActions />
      </nav>
      <div className="spread">
        <div className="spread-title">
          <small>Outdoor advertising in Pakistan</small>
          <h1>Take it<br/>outside.</h1>
          <p>Find the billboard, wall or bus stop your audience passes every day.</p>
          <Link className="pill" href="/spaces">Explore spaces</Link>
        </div>
        {postcards.map((space, i) => <Link className={"postcard print-"+i} key={space.slug} href={"/spaces/" + space.slug}>
          <img src={space.image} alt={space.alt}/>
          <span>{space.city} ↗</span>
        </Link>)}
      </div>
    </div>
  );
}

