"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAccounts, selectAccount, type Account } from "../(access)/accounts/demo";
import Workspace, { type View } from "./Workspace";
import Icon, { type IconName } from "./Icon";
import s from "./dashboard.module.css";

type Summary = {
  figures: [string, number][];
  monthly: number[];
  rows: [string, string, string, string][];
};

const examples: Record<string, Summary> = {
  "1": {
    figures: [["Listed spaces", 12], ["Booked spaces", 8], ["New requests", 3]],
    monthly: [265000, 310000, 280000, 390000, 345000, 480000],
    rows: [
      ["Shahrah-e-Faisal", "Billboard · Karachi", "Booked", "roam"],
      ["Gulshan-e-Iqbal", "Bus shelter · Karachi", "Available", "zest"],
      ["Clifton Block 5", "Billboard · Karachi", "Booked", "fast-lane"],
    ],
  },
  "2": {
    figures: [["Active campaigns", 2], ["Booked spaces", 7], ["Pending quotes", 4]],
    monthly: [120000, 180000, 135000, 230000, 210000, 320000],
    rows: [
      ["Mango on the move", "Karachi · 4 placements", "Live", "transit"],
      ["Winter collection", "Lahore · 3 placements", "Live", "poster-club-c"],
      ["New year launch", "Islamabad · 2 planned", "Draft", "tidal"],
    ],
  },
  "3": {
    figures: [["Listed spaces", 5], ["Booked spaces", 3], ["New requests", 1]],
    monthly: [85000, 145000, 120000, 185000, 245000, 205000],
    rows: [
      ["Marine Promenade", "Digital billboard · Clifton", "Booked", "tidal"],
      ["Boat Basin", "Bus shelter · Clifton", "Available", "zest"],
      ["Sea View Road", "Billboard · Clifton", "Available", "roam"],
    ],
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

function Overview({ account }: { account: Account }) {
  const owner = account.type === "media-owner";
  const [view, setView] = useState<View>("overview");
  const details = account.details;
  const summary = examples[account.id];
  const figures: Summary["figures"] = summary?.figures ?? [
    [owner ? "Spaces managed" : "Spaces needed", details?.spaceCount ?? 0],
    [owner ? "Booked spaces" : "Active campaigns", 0],
    [owner ? "New requests" : "Pending quotes", 0],
  ];

  const icons: IconName[] = [owner ? "spaces" : "campaigns", "bookings", "inbox"];
  const bookings = view === "bookings";
  const rows = summary?.rows.filter(([, , status]) => !bookings || status === (owner ? "Booked" : "Live"));
  const empty = bookings ? "No bookings yet." : owner
    ? "No listings yet. Your spaces will appear here once you list them."
    : "No campaigns yet. Your campaigns will appear here once you create them.";

  return (
    <Workspace account={account} view={view} onChange={setView}>
      {details && <p className={s.details}>{[details.city, details.companySize, ...details.formats].filter(Boolean).join(" · ")}</p>}
      {view === "overview" && (
        <dl className={s.metrics}>
          {figures.map(([label, value], i) => (
            <div key={label}>
              <dt><Icon name={icons[i]} />{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className={view === "overview" ? s.grid : undefined}>
        {view !== "finance" && (
          <section className={s.panel}>
            <h2>{bookings ? (owner ? "Recently booked spaces" : "Campaigns with live bookings") :
              (owner ? "Recent spaces" : "Recent campaigns")}</h2>
            {rows?.length ? <ul>
              {rows.map(([name, description, status, image]) => (
                <li key={name}>
                  <img src={"/" + image + ".webp"} alt="" />
                  <div><strong>{name}</strong><small>{description}</small></div>
                  <span data-active={status === "Booked" || status === "Live"}>{status}</span>
                </li>
              ))}
            </ul> : <p>{empty}</p>}
          </section>
        )}
        {(view === "overview" || view === "finance") &&
          <Trend title={owner ? "Rental revenue" : "Campaign spend"} values={summary?.monthly ?? []} />}
      </div>
    </Workspace>
  );
}

export default function Dashboard({ accountId, role }: { accountId: string; role: Account["type"] }) {
  const [account, setAccount] = useState<Account | null>();
  useEffect(() => {
    const match = getAccounts().find(item => item.id === accountId && item.type === role);
    if (match) selectAccount(match);
    setAccount(match ?? null);
  }, [accountId, role]);

  if (account === undefined) return <p className={s.message} role="status">Opening dashboard…</p>;
  if (!account) return <p className={s.message}>This account is unavailable in this session. <Link href="/accounts">Choose an account</Link></p>;
  return <Overview key={account.id} account={account} />;
}
