"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMarket } from "../market/Market";
import { spaces, money } from "./data";
import s from "./spaces.module.css";

const cities = [...new Set(spaces.map(space => space.city))].sort();
const formats = [...new Set(spaces.map(space => space.format))].sort();
const budgets = [100000, 200000, 300000, 400000];

export default function Catalogue() {
  const { base } = useMarket();
  const initial = useSearchParams();
  const [params, setParams] = useState(() => new URLSearchParams(initial.toString()));

  useEffect(() => {
    const restore = () => setParams(new URLSearchParams(window.location.search));
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  const query = params.get("q") ?? "";
  const city = params.get("city") ?? "";
  const format = params.get("format") ?? "";
  const budget = params.get("maxPrice") ?? "";
  const available = params.get("available") === "true";
  const sort = params.get("sort") ?? "";

  function update(key: string, value: string) {
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    setParams(url.searchParams);
    window.history.replaceState(null, "", url);
  }

  const results = spaces.filter(space =>
    (!city || space.city.toLowerCase() === city.toLowerCase()) &&
    (!format || space.format.toLowerCase() === format.toLowerCase()) &&
    (!budget || space.rate <= Number(budget)) &&
    (!available || space.available) &&
    [space.area, space.city, space.format, space.id, space.title, space.landmark, space.address, space.owner.name, space.physical.structure].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  if (!sort) results.sort((a,b) => Number(b.featured) - Number(a.featured));
  if (sort === "asc") results.sort((a,b) => a.rate - b.rate);
  if (sort === "desc") results.sort((a,b) => b.rate - a.rate);

  return <>
    <div className={s.filters} role="search" aria-label="Find advertising spaces">
      <label className={s.search}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
        </svg>
        <input type="search" aria-label="Search spaces" placeholder="Search by area, city or format" value={query}
          onChange={event => update("q",event.target.value)} />
      </label>
      <select aria-label="City" value={city.toLowerCase()} onChange={event => update("city",event.target.value)}>
        <option value="">All cities</option>
        {cities.map(name => <option key={name} value={name.toLowerCase()}>{name}</option>)}
      </select>
      <select aria-label="Format" value={format.toLowerCase()} onChange={event => update("format",event.target.value)}>
        <option value="">All formats</option>
        {formats.map(name => <option key={name} value={name.toLowerCase()}>{name}</option>)}
      </select>
      <select aria-label="Monthly budget" value={budget} onChange={event => update("maxPrice",event.target.value)}>
        <option value="">Monthly budget</option>
        {budgets.map(rate => <option key={rate} value={rate}>Up to {money(rate)}</option>)}
      </select>
    </div>
    <div className={s.tools}>
      <strong aria-live="polite">{results.length} {results.length === 1 ? "space" : "spaces"}</strong>
      <label><input type="checkbox" checked={available} onChange={e => update("available", e.target.checked ? "true" : "")}/> Available only</label>
      {(query || city || format || budget || available) && <button onClick={() => {
        window.history.replaceState(null, "", base + "/spaces");
        setParams(new URLSearchParams());
      }}>Clear filters</button>}
      <select aria-label="Sort spaces" value={sort} onChange={e => update("sort",e.target.value)}>
        <option value="">Featured</option>
        <option value="asc">Price low to high</option>
        <option value="desc">Price high to low</option>
      </select>
    </div>
    <div className={s.grid}>
      {results.map(space => (
        <Link className={s.card} href={base + "/spaces/" + space.slug} key={space.slug}>
          <div className={s.photo}>
            {space.featured && <b className={s.featured}>Featured</b>}
            <img src={space.image} alt={space.alt}/>
            <span data-open={space.available}>{space.available ? "Available" : "Booked"}</span>
          </div>
          <div className={s.info}>
            <small>{space.format} · {space.size}</small>
            <h2>{space.area}, {space.city}</h2>
            <small>{space.physical.lighting} · {space.audience.dailyReach.map(n => n.toLocaleString("en-US")).join("–")} people/day</small>
            <div className={s.price}><strong>{money(space.rate)}</strong> / month <span aria-hidden="true">↗</span></div>
          </div>
        </Link>
      ))}
    </div>
    {!results.length && <div className={s.empty}><h2>No matching spaces</h2><p>Try another area or clear the filters to see all spaces.</p></div>}
    <p className={s.note}>Sample listings · Prices and availability are for preview only.</p>
  </>;
}
