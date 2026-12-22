import Link from "next/link";
import { notFound } from "next/navigation";
import { themes, directions } from "../../themes";
import Board from "../../Board";
export function generateStaticParams() {
  return themes.map((t) => ({ direction: t.slug, variant: t.variant }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ direction: string; variant: string }>;
}) {
  const { direction, variant } = await params;
  const theme = themes.find(
    (t) => t.slug === direction && t.variant === variant,
  );
  if (!theme) notFound();
  return (
    <main className="detail">
      <nav>
        <Link href="/themes">← All themes</Link>
        <div className="tabs">
          {directions.map((d) => (
            <Link
              key={d.slug}
              aria-current={direction === d.slug ? "page" : undefined}
              href={themes.find((t) => t.slug === d.slug && t.variant === variant)?.href ?? "/themes/" + d.slug + "/a"}
            >
              {d.name}
            </Link>
          ))}
        </div>
        <div className="tabs">
          {themes.filter((t) => t.slug === direction).map(({ variant: v, href }) => (
            <Link
              key={v}
              aria-current={v === variant ? "page" : undefined}
              href={href}
            >
              {v.toUpperCase()}
            </Link>
          ))}
        </div>
      </nav>
      <Board key={theme.href} theme={theme} />
    </main>
  );
}


