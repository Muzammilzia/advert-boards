import Link from "next/link";
import { ideas } from "./ideas";
import Hero from "./Hero";

export default function Gallery() {
  return (
    <div className="catalog">
      <header>
        <div><Link href="/themes/poster-club/c" className="reference">← Poster Club C · Botanical</Link>
          <h1>Hero ideas</h1>
        </div>
        <p>Choose a concept to try it full size.</p>
      </header>
      <div className="concepts">
        {ideas.map((idea, i) => (
          <article key={idea.slug}>
            <div inert><Hero index={i} /></div>
            <Link href={"/hero-ideas/" + idea.slug}>
              <span>0{i + 1}</span>{idea.name}<b aria-hidden>↗</b>
            </Link>
            <p>{idea.caption}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
