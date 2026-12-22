import "@fontsource-variable/dm-sans";
import Link from "next/link";
import BackLink from "./BackLink";
import { Brand } from "../Brand";
import styles from "./access.module.css";

export default function AccessLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.page}>
      <header>
        <Link href="/"><Brand /></Link>
        <BackLink />
      </header>
      <main>{children}</main>
    </div>
  );
}
