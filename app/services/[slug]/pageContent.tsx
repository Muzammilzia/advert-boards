import Link from "next/link";
import { notFound } from "next/navigation";
import { Actions } from "../../market/Actions";
import { services } from "../data";
import Poster from "../Poster";
import Brief from "../Brief";
import s from "../services.module.css";

export function Details({ slug, base }: { slug: string; base: string }) {
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return <article className={s.services}>
    <Link href={base + "/services"}>← Brand activations</Link>
    <h1>{service.name}</h1>
    <Actions item={"/services/" + slug} />
    <div className={s.split}>
      <div>
        <Poster slug={slug}/>
        <h2>{service.tagline}</h2>
        <p>{service.summary}</p>
        <h3>What’s included</h3>
        <ul>{service.includes.map(line => <li key={line}>{line}</li>)}</ul>
        <p>Pricing depends on your dates, location and scale. Venue availability and permissions must be confirmed before booking.</p>
      </div>
      <Brief key={slug} service={service}/>
    </div>
  </article>;
}
