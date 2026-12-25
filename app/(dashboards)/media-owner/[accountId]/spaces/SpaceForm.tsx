"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { formats, statuses, useInventory, type Listing } from "../../../../market/inventory";
import s from "./inventory.module.css";

export default function SpaceForm({ id }: { id?: string }) {
  const { items, save, city, path } = useInventory();
  const router = useRouter();
  const params = new URLSearchParams(useSearchParams().toString());
  const fromDetail = params.get("from") === "detail";
  params.delete("from");
  const query = params.size ? "?" + params.toString() : "";
  const selected = items.find(row => row.id === id);
  const cancel = path + (fromDetail && selected ? "/" + selected.id : "") + query;

  return <div className={s.inventory}>
    <Link className={s.back} href={path + query}>&larr; My Spaces</Link>
    {id && !selected ? <p>Space unavailable in this account.</p> : <section className={s.panel}>
      <h1>{selected ? "Edit space" : "Add new space"}</h1>
      <form key={id ?? "new"} onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const format = data.get("format") as Listing["format"];
        const savedId = save({
          id: selected?.id ?? "", name: String(data.get("name")).trim(), city: String(data.get("city")).trim(),
          format, status: data.get("status") as Listing["status"], rate: Number(data.get("rate")),
          width: Number(data.get("width")), height: Number(data.get("height")),
          image: selected?.format === format ? selected.image : undefined,
        });
        router.replace(path + "/" + savedId + query);
      }}>
        <label>Space name<input required pattern=".*\S.*" name="name" maxLength={90} defaultValue={selected?.name} placeholder="Area or location"/></label>
        <label>City<input required pattern=".*\S.*" name="city" maxLength={50} defaultValue={selected?.city ?? city}/></label>
        <label>Format<select name="format" defaultValue={selected?.format}>{formats.map(f => <option key={f}>{f}</option>)}</select></label>
        <label>Status<select name="status" defaultValue={selected?.status ?? "Pending"}>{statuses.map(f => <option key={f}>{f}</option>)}</select></label>
        <label>Width (ft)<input name="width" required type="number" min="0.01" step="0.01" defaultValue={selected?.width}/></label>
        <label>Height (ft)<input name="height" required type="number" min="0.01" step="0.01" defaultValue={selected?.height}/></label>
        <label>Monthly rent (PKR)<input name="rate" required type="number" min="1" defaultValue={selected?.rate}/></label>
        <div className={s.actions}>
          <Link href={cancel}>Cancel</Link>
          <button className={s.primary}>{selected ? "Save changes" : "Add space"}</button>
        </div>
      </form>
    </section>}
  </div>;
}
