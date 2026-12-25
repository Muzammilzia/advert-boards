"use client";

import { useState } from "react";
import { useMarket } from "../market/Market";
import { useInventory } from "../market/inventory";
import SummaryCards from "./SummaryCards";
import s from "./dashboard.module.css";

type Summary = {
  bookings: { active: number; pending: number };
  monthly: number[];
};

const examples: Record<string, Summary> = {
  "1": {
    bookings: { active: 8, pending: 3 },
    monthly: [265000, 310000, 280000, 390000, 345000, 480000],
  },
  "3": {
    bookings: { active: 3, pending: 1 },
    monthly: [85000, 145000, 120000, 185000, 245000, 205000],
  },
};

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Trend({ title, values }: { title: string; values: number[] }) {
  const [index, setIndex] = useState(values.length - 1);
  const max = Math.max(...values);
  return (
    <section className={s.panel}>
      <h2>{title}</h2>
      {!values.length ? <p>Monthly totals will appear after your first booking.</p> : <>
        <div className={s.amount} aria-live="polite">
          PKR {values[index].toLocaleString("en-US")} <small>{months[index]} 2026</small>
        </div>
        <div className={s.chart}>
          {values.map((amount, i) => (
            <button key={months[i]} aria-label={months[i] + " 2026, PKR " + amount.toLocaleString("en-US")}
              aria-pressed={index === i} onClick={() => setIndex(i)}>
              <span style={{ height: (amount / max) * 82 + "%" }} />
              {months[i]}
            </button>
          ))}
        </div>
      </>}
    </section>
  );
}

export default function OwnerView({ view }: { view: "dashboard" | "bookings" | "revenue" }) {
  const { account } = useMarket();
  const { items } = useInventory();
  if (!account) return null;
  const summary = examples[account.id];
  const rows = items.filter(item => item.status === "Booked");
  if (view === "dashboard") {
    const zero = { active: 0, pending: 0 };
    return <SummaryCards cards={[
        { name: "Spaces", icon: "spaces", active: items.filter(item => item.status === "Available").length + rows.length, pending: items.filter(item => item.status === "Pending").length },
        { name: "Bookings", icon: "bookings", ...(summary?.bookings ?? zero) },
      ]} />;
  }

  return (
    <>
      {view === "revenue" ? (
        <Trend title="Rental revenue" values={summary?.monthly ?? []} />
      ) : (
        <section className={s.panel}>
          <h2>Recently booked spaces</h2>
          {rows.length ? <ul>
            {rows.map(({ id, name, format, city, status, image }) => (
              <li key={id}>
                {image && <img src={"/" + image + ".webp"} alt="" />}
                <div><strong>{name}</strong><small>{format} &middot; {city}</small></div>
                <span data-active="true">{status}</span>
              </li>
            ))}
          </ul> : <p>No bookings yet.</p>}
        </section>
      )}
    </>
  );
}

