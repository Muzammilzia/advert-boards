import "@fontsource-variable/dm-sans";
import "./formats.css";

export const metadata = { title: "Advertising format ideas | Advert Boards" };

export default function Layout({children}: {children: React.ReactNode}) {
  return <main className="format-studio">{children}</main>;
}
