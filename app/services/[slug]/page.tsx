import { services } from "../data";
import { Details } from "./pageContent";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <Details slug={slug} base="" />;
}
