import "@fontsource-variable/dm-sans";
import "../advertising-formats-ideas/formats.css";
import "./why.css";

export const metadata = {title: "Why Advert Boards? | Section ideas"};

export default function Layout({children}: {children: React.ReactNode}) {
  return <main className="format-studio why-studio">{children}</main>;
}
