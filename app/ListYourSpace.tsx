"use client";

import { useRef, useState } from "react";
import { formats } from "./formats";
import FieldGuide from "./FieldGuide";
import "./list-your-space.css";

export const benefits = [
  ["Manage your spaces", "Update photos, prices and open dates for every location in one place."],
  ["Automate bookings", "Accept bookings automatically when they meet your rules."],
  ["Track revenue", "Compare rental income across locations and months."],
  ["Reach new advertisers", "Show up when brands search by area, format and campaign dates."],
];
const ownerItems = [
  { photo: "fast-lane", label: "Inventory", example: "3 spaces in Karachi" },
  { photo: "tidal", label: "Auto-booking", example: "Clifton · 14 nights booked" },
  { photo: "transit", label: "June revenue", example: "PKR 320,000 across 3 sites" },
  { photo: "zest", label: "Discovery", example: "12 new enquiries this month" },
].map((item, i) => ({ ...item, title: benefits[i][0], copy: benefits[i][1] }));
export const money = (n:number) => "PKR " + n.toLocaleString("en-US");

export function Invite({ dialogId }: { dialogId?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState("");
  return <>
    <button className="invite" onClick={() => dialog.current?.showModal()}>List your space <span aria-hidden>↗</span></button>
    <dialog id={dialogId} ref={dialog} aria-label="Listing preview">
      <button className="dismiss" aria-label="Close" onClick={()=>dialog.current?.close()}>×</button>
      <small>Listing preview</small>
      <h3>List your space</h3>
      <form onSubmit={e=>{
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setPreview([data.get("location"), data.get("format"), money(Number(data.get("rate"))) + " per week"].join(" · "));
      }} onChange={()=>setPreview("")}>
        <label>Location<input name="location" required pattern=".*\S.*" placeholder="Clifton, Karachi"/></label>
        <label>Format<select name="format">{formats.map(f=><option key={f.name}>{f.name}</option>)}</select></label>
        <label>Weekly rate (PKR)<input type="number" name="rate" required min="1" placeholder="45000"/></label>
        <button className="invite">Preview listing</button>
        <output>{preview}</output>
        <p>Demo only. Nothing is published or saved.</p>
      </form>
    </dialog>
  </>;
}

export default function ListYourSpace({ dialogId }: { dialogId?: string }) {
  return (
    <FieldGuide heading="List your space" items={ownerItems} initialIndex={0}>
      <Invite dialogId={dialogId}/>
    </FieldGuide>
  );
}
