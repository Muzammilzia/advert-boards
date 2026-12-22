import { notFound } from "next/navigation";
import { logos } from "../logos";
import Studio from "../Studio";

export function generateStaticParams() {
  return logos.map(({slug}) => ({slug}));
}

export default async function Detail({params}: {params: Promise<{slug:string}>}) {
  const {slug} = await params;
  const index = logos.findIndex(logo => logo.slug === slug);
  if (index < 0) notFound();
  return <Studio logos={logos} index={index} />;
}
