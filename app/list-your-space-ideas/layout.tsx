import "@fontsource-variable/dm-sans";
import "../advertising-formats-ideas/formats.css";
import "./owners.css";

export const metadata = {title: "List your space | Section ideas"};

export default function Layout({children}: {children: React.ReactNode}) {
  return <main className="format-studio owner-studio">{children}</main>;
}
