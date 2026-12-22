import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource/barlow-condensed/latin-800.css";
import styles from "./logos.module.css";

export const metadata = { title: "Logo ideas | Advert Boards" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <main className={styles.studio}>{children}</main>;
}
