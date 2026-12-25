"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { statuses, useInventory } from "../../../../market/inventory";
import { money } from "../../../../spaces/data";
import Icon from "../../../Icon";
import s from "./inventory.module.css";

export default function SpacesPage() {
  const { items, path } = useInventory();
  const params = useSearchParams();
  const search = params.get("q") ?? "";
  const status = params.get("status") ?? "";
  const query = params.size ? "?" + params.toString() : "";
  function filter(key: string, value: string) {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    window.history.replaceState(null, "", url);
  }
  const rows = items.filter(row => (!status || row.status === status) &&
    [row.name, row.city, row.format].join(" ").toLowerCase().includes(search.trim().toLowerCase()));

  return <div className={s.inventory}>
    <div className={s.tools}>
      <input type="search" aria-label="Search spaces" placeholder="Search by space, city or format"
        value={search} onChange={e => filter("q", e.target.value)} />
      <select aria-label="Filter by status" value={status} onChange={e => filter("status", e.target.value)}>
        <option value="">All statuses</option>
        {statuses.map(value => <option key={value}>{value}</option>)}
      </select>
      <Link className={s.primary} href={path + "/new" + query}><span aria-hidden="true">+</span> Add new space</Link>
    </div>
    <div className={s.sheet}>
      <table aria-label="My spaces">
        <thead><tr><th>Space</th><th>Format</th><th>Size (ft)</th><th>Monthly rent</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {rows.map(row => <tr key={row.id}>
            <th scope="row">
              <div className={s.name}>
                {row.image ? <img src={"/" + row.image + ".webp"} alt="" /> : <Icon name="spaces" />}
                <div>{row.name}<small>{row.city}</small></div>
              </div>
            </th>
            <td data-label="Format">{row.format}</td>
            <td data-label="Size (ft)">{row.width} &times; {row.height}</td>
            <td data-label="Monthly rent">{money(row.rate)}</td>
            <td data-label="Status"><span className={s.status} data-state={row.status}>{row.status}</span></td>
            <td><div className={s.actions}>
              <Link href={path + "/" + row.id + query}>View</Link>
              <Link href={path + "/" + row.id + "/edit" + query}>Edit</Link>
            </div></td>
          </tr>)}
        </tbody>
      </table>
      {!rows.length && <p role="status">{items.length ? "No spaces match your filters." : "No spaces yet. Add your first space to get started."}</p>}
    </div>
  </div>;
}
