"use client";
import "@fontsource-variable/dm-sans";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Brand } from "../Brand";
import NavActions from "../NavActions";
import s from "./spaces.module.css";

export default function SpacesLayout({ children }: { children: React.ReactNode }) {
  const services = usePathname().startsWith("/services");
  return (
    <div className={s.page}>
      <header>
        <nav aria-label="Main navigation">
          <Link href="/" aria-label="Advert Boards home"><Brand /></Link>
          <NavActions active={services ? "services" : "spaces"} />
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
