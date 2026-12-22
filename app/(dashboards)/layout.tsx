import "@fontsource-variable/dm-sans";
import Link from "next/link";
import { Brand } from "../Brand";
import s from "./dashboard.module.css";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.page}>
      <header>
        <Link href="/" aria-label="Advert Boards home"><Brand /></Link>
        <div className={s.profile}>
          <span aria-hidden="true">MZ</span>
          <div><strong>Muzzammil Zia</strong><small>demo@example.com</small></div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
