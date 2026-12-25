"use client";

import Link from "next/link";
import { useState } from "react";
import { useMarket } from "../market/Market";
import type { services } from "./data";
import s from "./services.module.css";

export default function Brief({ service }: { service: typeof services[number] }) {
  const { base, update, requests } = useMarket();
  const [sent, setSent] = useState(false);
  const item = "/services/" + service.slug;
  const key = "advert-boards:brief:" + service.slug;
  const [draft] = useState<Record<string,string>>(() => base ? JSON.parse(sessionStorage.getItem(key) || "{}") : {});
  const fields: typeof service.fields = [
    ["Brand", "text", "Brand name"], [service.slug === "roadshows" ? "Starting city" : "City", "text", "Karachi"],
    ["Target audience", "text", "Students, families…"], ["Budget (PKR)", "number", "150000"],
    ...service.fields,
  ];
  if (sent) return <div className={s.form} role="status">
    <h2>{base ? "Quote requested" : "Brief saved in this tab"}</h2>
    <p>{base ? "Your demo request is pending review. No message was sent." : "Log in, choose an advertiser account and reopen this service to review and submit your brief."}</p>
    <Link href={base ? base + "/quotes" : "/auth/login"}>{base ? "View quote requests" : "Log in"} ↗</Link>
  </div>;
  return <form className={s.form} onSubmit={e => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>;
    if (base) {
      update({
        requests: [{ item, kind: "Quote", status: "Pending", fields: values }, ...requests],
      });
      sessionStorage.removeItem(key);
    } else sessionStorage.setItem(key, JSON.stringify(values));
    setSent(true);
  }}>
    <h2>Request a quote</h2>
    <small>Demo only. Use sample details.</small>
    <div className={s.fields}>
      <label>Start date<input required type="date" name="Start" defaultValue={draft.Start} min={new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Karachi"})}/></label>
      <label>Number of days<input required type="number" name="Days" min="1" defaultValue={draft.Days || 1}/></label>
      {fields.map(([name, type, hint]) => <label key={name}>{name}
        {typeof type === "string" ?
          <input name={name} defaultValue={draft[name]} required={!name.includes("optional")} type={type} min={type === "number" ? 1 : undefined} placeholder={hint}/> :
          <select required name={name} defaultValue={draft[name] || ""}><option value="">Choose</option>
            {type.map(option => <option key={option}>{option}</option>)}
          </select>}
      </label>)}
    </div>
    <label>Additional instructions (optional)<textarea rows={3} name="Notes" defaultValue={draft.Notes}/></label>
    <button>{base ? "Request quote" : "Save brief to continue after login"}</button>
  </form>;
}
