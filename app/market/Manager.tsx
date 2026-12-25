"use client";

import Link from "next/link";
import { services } from "../services/data";
import { spaces } from "../spaces/data";
import { useMarket } from "./Market";
import { Explore } from "./Actions";
import s from "./market.module.css";

function Listing({ item, remove }: { item: string; remove?: () => void }) {
  const { base } = useMarket();
  const slug = item.split("/")[2];
  const space = spaces.find(x => x.slug === slug);
  const service = services.find(x => x.slug === slug);
  return <div className={s.row}>
    <Link href={base + item}><small>{space?.format || "Brand activation"}</small>{space?.title || service?.name} ↗</Link>
    {remove && <button onClick={remove}>Remove</button>}
  </div>;
}

export default function Manager({ section }: { section: string }) {
  const { account, saved, requests, update } = useMarket();
  if (section === "saved") return <>
    <Explore />
    <div className={s.box}>{saved.length ? saved.map(item =>
      <Listing key={item} item={item} remove={() => update({ saved: saved.filter(x => x !== item) })}/>
    ) : "Save a space or activation from its details page to see it here."}</div>
  </>;
  if (section === "payments") return <div className={s.box}>
    <h2>Payment history</h2>
    {account?.id === "2" ? <><div className={s.row}>December 2026 · Paid <b>PKR 320,000</b></div>
      <div className={s.row}>November 2026 · Paid <b>PKR 210,000</b></div></> : <p>No payments yet.</p>}
    <small>Demo only. No payments are processed.</small>
  </div>;
  const kind = section === "quotes" ? "Quote" : "Booking";
  return <>
    {!requests.some(r => r.kind === kind) && <><p>No {kind === "Quote" ? "quote requests" : "bookings"} yet.</p><Explore/></>}
    {requests.map((request, i) => request.kind === kind && <div key={i} className={s.box}>
      <strong>{request.status}</strong>
      <Listing item={request.item}/>
      <dl>{Object.entries(request.fields).map(([name,value]) => value && <div key={name}>
        <dt>{name}</dt><dd>{value}</dd>
      </div>)}</dl>
      {request.status === "Pending" && <button onClick={() => update({requests: requests.map((r,j) =>
        j === i ? {...r, status:"Cancelled"} : r)})}>Cancel request</button>}
    </div>)}
  </>;
}
