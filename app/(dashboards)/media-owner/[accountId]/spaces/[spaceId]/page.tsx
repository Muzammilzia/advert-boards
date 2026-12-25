"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useInventory } from "../../../../../market/inventory";
import { money } from "../../../../../spaces/data";
import s from "../inventory.module.css";

export default function SpaceDetails() {
  const { spaceId } = useParams<{ spaceId: string }>();
  const { items, path } = useInventory();
  const params = useSearchParams();
  const row = items.find(item => item.id === spaceId);
  const query = params.size ? "?" + params.toString() : "";

  const editParams = new URLSearchParams(params.toString());
  editParams.set("from", "detail");

  return <div className={s.inventory}>
    <Link className={s.back} href={path + query}>&larr; My Spaces</Link>
    {!row ? <p>Space unavailable in this account.</p> : <article className={s.panel}>
      <div className={s.title}>
        <h1>{row.name}</h1>
        <Link className={s.primary} href={path + "/" + row.id + "/edit?" + editParams.toString()}>Edit space</Link>
      </div>
      {row.image && <img className={s.cover} src={"/" + row.image + ".webp"} alt="" />}
      <dl>
        <div><dt>City</dt><dd>{row.city}</dd></div>
        <div><dt>Format</dt><dd>{row.format}</dd></div>
        <div><dt>Status</dt><dd><span className={s.status} data-state={row.status}>{row.status}</span></dd></div>
        <div><dt>Size</dt><dd>{row.width} &times; {row.height} ft</dd></div>
        <div><dt>Monthly rent</dt><dd>{money(row.rate)}</dd></div>
      </dl>
    </article>}
  </div>;
}
