import Link from "next/link";
import { notFound } from "next/navigation";
import { ideas, root } from "../ideas";
import Concept from "../Concept";

export function generateStaticParams() {
  return ideas.map(({slug}) => ({idea:slug}));
}

export default async function Page({params}: {params:Promise<{idea:string}>}) {
  const {idea} = await params;
  if (!ideas.some(item => item.slug === idea)) notFound();
  return (
    <>
      <nav aria-label="Benefit layouts">
        <Link href={root}>← All ideas</Link>
        <div>{ideas.map(({slug,name},i) => (
          <Link key={slug} aria-label={name} aria-current={slug===idea ? "page" : undefined} href={root+"/"+slug}>
            0{i+1}<span> {name}</span>
          </Link>
        ))}</div>
      </nav>
      <div className="full"><Concept key={idea} slug={idea}/></div>
    </>
  );
}

