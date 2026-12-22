import Link from "next/link";
import { ideas, root } from "./ideas";
import Concept from "./Concept";

export default function Gallery() {
  return (
    <div className="gallery">
      <Link href="/#advertising-formats">← Current section</Link>
      <header>
        <h1>Advertising formats</h1>
        <p>Choose a layout to try it full size.</p>
      </header>
      <div className="cards">
        {ideas.map((idea,i) => (
          <article key={idea.slug}>
            <div inert className="mini"><Concept slug={idea.slug}/></div>
            <Link href={root+"/"+idea.slug}>
              <span>0{i+1}</span>{idea.name}<b aria-hidden>↗</b>
            </Link>
            <p>{idea.caption}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
