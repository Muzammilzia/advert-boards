"use client";

import { useState } from "react";
import Link from "next/link";
import { useMarket, type Request } from "./Market";
import Icon from "../(dashboards)/Icon";
import s from "./market.module.css";

export function Explore() {
  const { base } = useMarket();
  return <div className={s.explore}>
    <Link href={base + "/spaces"}><Icon name="spaces"/><span>Find spaces</span> ↗</Link>
    <Link href={base + "/services"}><Icon name="services"/><span>Brand activations</span> ↗</Link>
  </div>;
}

export function Actions({ item }: { item: string }) {
  const { base, saved, update } = useMarket();
  if (!base) return null;
  const active = saved.includes(item);
  return <div className={s.actions}>
    <button aria-pressed={active} onClick={() => update({ saved: active ? saved.filter(x => x !== item) : [...saved,item] })}>
      <Icon name="saved"/>{active ? "Saved" : "Save"}
    </button>
  </div>;
}

export function SpaceRequest({ item, fields, auto }: { item: string; fields: Record<string,string> | null; auto: boolean }) {
  const { base, requests, update } = useMarket();
  const [sent, setSent] = useState("");
  if (!base) return <Link href="/auth/login">Log in to book or request a quote</Link>;
  function submit(kind: Request["kind"]) {
    if (!fields) return;
    update({ requests: [{ item, fields, kind, status: kind === "Booking" && auto ? "Confirmed" : "Pending" }, ...requests] });
    setSent(kind);
  }
  return <div className={s.request}>
    {sent ? <Link href={base + (sent === "Booking" ? "/bookings" : "/quotes")}>View demo {sent.toLowerCase()} ↗</Link> : <>
      <button disabled={!fields} onClick={() => submit("Quote")}>Request quote</button>
      <button disabled={!fields} onClick={() => submit("Booking")}>{auto ? "Book space" : "Request booking"}</button>
    </>}
  </div>;
}
