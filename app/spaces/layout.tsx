"use client";
import "@fontsource-variable/dm-sans";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Brand } from "../Brand";
import s from "./spaces.module.css";

export default function SpacesLayout({ children }: { children: React.ReactNode }) {
  const services = usePathname().startsWith("/services");
  return (
    <div className={s.page}>
      <header>
        <nav aria-label="Main navigation">
          <Link href="/" aria-label="Advert Boards home"><Brand /></Link>
          <div>
            <Link href="/spaces" aria-current={!services ? "location" : undefined}>Find Spaces</Link>
            <Link href="/services" aria-current={services ? "location" : undefined}>Activations</Link>
            <Link href="/#how-it-works">How it works</Link>
            <Link href="/contact-us">Contact Us</Link>
          </div>
          <Link href="/auth/login">Log in</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
