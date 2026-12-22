import "@fontsource-variable/dm-sans";
import "./heroes.css";

export const metadata = { title: "Hero ideas | Advert Boards" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <main className="ideas">{children}</main>;
}
