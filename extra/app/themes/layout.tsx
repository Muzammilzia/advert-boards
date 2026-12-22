import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/manrope";
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "./styles.css";

export const metadata = { title: "Advert Boards — Theme comparison" };
export default function ThemesLayout({ children }: { children: React.ReactNode }) {
  return <div className="theme-gallery">{children}</div>;
}
