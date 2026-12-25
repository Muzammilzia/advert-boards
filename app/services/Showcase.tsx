import Image from "next/image";
import Link from "next/link";
import { services } from "./data";
import s from "./activations.module.css";

const examples: Record<string, [string, string, string]> = {
  "promotional-stalls": ["Campuses · Malls · Events", "Live demos and face-to-face conversations", "Promoters serving mango drinks at a campus stall"],
  "branded-water": ["Parks · Campuses · Events", "Reaching crowds at outdoor events", "A promoter handing out a custom-labelled water bottle"],
  "leaflet-distribution": ["Streets · Homes · Markets", "Promoting local offers and store openings", "A street team handing out printed leaflets"],
  "product-sampling": ["Malls · Transit hubs · Events", "Product launches and first-hand feedback", "A visitor trying a sample at a drinks booth"],
  roadshows: ["City streets · Campuses · Markets", "Launching in several neighbourhoods or cities", "An orange campaign truck on a Karachi street"],
  "branded-merchandise-distribution": ["Exhibitions · Campuses · Events", "Keeping your brand visible after an event", "A market visitor carrying a printed tote bag"],
};

export default function Showcase() {
  return services.map(({ slug, name, summary, includes }, index) => {
    const [venues, goal, alt] = examples[slug];
    return (
      <section key={slug} id={slug} aria-labelledby={slug + "-title"}
        className={index % 2 ? s.reverse : s.row}>
        <figure>
          <Image src={`/activations/${slug}.webp`} alt={alt} width={760} height={504} unoptimized />
          <figcaption>Campaign example</figcaption>
        </figure>
        <div className={s.details}>
          <div className={s.venues}><span>0{index + 1}</span>{venues}</div>
          <h2 id={slug + "-title"}>{name}</h2>
          <p>{summary}</p>
          <p><strong>Best for</strong> {goal}.</p>
          <h3>What’s included</h3>
          <ul>{includes.map(item => <li key={item}>{item}</li>)}</ul>
          <Link href={`/services/${slug}`} aria-label={`Plan your campaign — ${name}`}>
            Plan your campaign <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    );
  });
}
