"use client";

import { useEffect, useState } from "react";
import { SpaceRequest } from "../../market/Actions";
import { money, type Space } from "../data";
import s from "./detail.module.css";

const day = 86400000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
const dateLabel = (time: number) => new Date(time).toLocaleDateString("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export default function Planner({ slug, pricing, booking }: Pick<Space, "slug" | "pricing" | "booking">) {
  const [today, setToday] = useState<number>();
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  useEffect(() => {
    const localDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi" }).format(new Date());
    setToday(Date.parse(localDate));
  }, []);

  if (!today) return <p>Loading campaign dates…</p>;
  const booked = booking.bookedOffsets.map(([from, to]) => ({
    start: today + from * day, end: today + to * day,
  }));
  const earliest = today + Math.ceil(booking.leadHours / 24) * day;
  const first = Date.parse(start);
  const last = Date.parse(end);
  const days = (last - first) / day + 1;
  const conflict = booked.some(range => first <= range.end && last >= range.start);
  const error = first < earliest ? "Allow time for production before the campaign starts."
    : days < booking.minDays || days > booking.maxDays ? "Choose a campaign within the allowed duration."
    : conflict ? "These dates overlap a booking. Try a different start or end date." : "";
  const rent = Math.round(days * pricing.monthly / 30);
  const discount = days >= pricing.discountMinDays ? Math.round(rent * pricing.discountPercent / 100) : 0;
  const production = pricing.printing + pricing.installation + pricing.removal;

  function preset(length: number) {
    let from = start ? Math.max(first, earliest) : earliest;
    for (const range of booked) {
      if (from <= range.end && from + (length - 1) * day >= range.start) from = range.end + day;
    }
    setStart(iso(from));
    setEnd(iso(from + (length - 1) * day));
  }

  return (
    <aside className={s.planner}>
      <small>Monthly rent</small>
      <h2>{money(pricing.monthly)}</h2>
      <p>{booking.minDays}–{booking.maxDays} days · {booking.leadHours} hours for production</p>
      <div className={s.quick}>
        {[7, 14, 30, 90].filter(n => n >= booking.minDays).map(n =>
          <button key={n} onClick={() => preset(n)} aria-pressed={days === n && !error}>{n} days</button>
        )}
      </div>
      <div className={s.dates}>
        <label>Start date<input type="date" min={iso(earliest)} value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End date<input type="date" min={start || iso(earliest)} value={end} onChange={e => setEnd(e.target.value)} /></label>
      </div>
      <p>Booked dates</p>
      {booked.map(range => <div key={range.start}>{dateLabel(range.start)} – {dateLabel(range.end)}</div>)}
      <div aria-live="polite" className={s.total}>
        {!start || !end ? "Pick dates or a duration to estimate your total." : error || <>
          <div>Rent · {days} days <strong>{money(rent)}</strong></div>
          <div>Production <strong>{money(production)}</strong></div>
          {discount > 0 && <div>Discount <strong>−{money(discount)}</strong></div>}
          <div>Estimated total <strong>{money(rent + production - discount)}</strong></div>
        </>}
      </div>
      <SpaceRequest key={start + end} item={"/spaces/" + slug} auto={booking.autoBook}
        fields={start && end && !error ? { Start: start, End: end, Estimate: money(rent + production - discount) } : null} />
      <p>Demo only. No actual reservation or payment.</p>
    </aside>
  );
}
