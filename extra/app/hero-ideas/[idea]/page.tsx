import Link from "next/link";
import { notFound } from "next/navigation";
import { ideas } from "../ideas";
import Hero from "../Hero";

export function generateStaticParams() {
  return ideas.map(({slug}) => ({idea: slug}));
}

export default async function Preview({params}: {params: Promise<{idea:string}>}) {
  const {idea} = await params;
  const index = ideas.findIndex(({slug}) => slug === idea);
  if (index < 0) notFound();
  return (
    <div className="preview">
      <nav aria-label="Hero ideas" className="switcher">
        <Link href="/hero-ideas">← All ideas</Link>
        <div>{ideas.map(({slug, name}, i) => (
          <Link key={slug} aria-label={name} aria-current={i === index ? "page" : undefined} href={"/hero-ideas/" + slug}>
            0{i + 1}<span> {name}</span>
          </Link>
        ))}</div>
      </nav>
      <Hero key={idea} index={index} />
    </div>
  );
}
