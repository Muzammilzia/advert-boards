import Link from "next/link";
import s from "./navActions.module.css";

export default function NavActions({ active }: { active?: "spaces" | "services" }) {
  return (
    <>
      <div className={s.links}>
        <Link href="/spaces" aria-current={active === "spaces" ? "location" : undefined}>Find Spaces</Link>
        <Link href="/services" aria-current={active === "services" ? "location" : undefined}>Activations</Link>
        <Link href="/#list-your-space">List Spaces</Link>
        <Link href="/#how-it-works">How it works</Link>
        <Link href="/contact-us">Contact Us</Link>
      </div>
      <Link className={s.login} href="/auth/login">Log in</Link>
    </>
  );
}
