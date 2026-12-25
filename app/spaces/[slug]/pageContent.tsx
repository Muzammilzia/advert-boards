import Link from "next/link";
import { notFound } from "next/navigation";
import { money, spaces } from "../data";
import { Actions } from "../../market/Actions";
import Gallery from "./Gallery";
import Planner from "./Planner";
import s from "./detail.module.css";

function Facts({ rows }: { rows: Record<string, string | number> }) {
  return <dl className={s.facts}>{Object.entries(rows).map(([label, value]) =>
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
  )}</dl>;
}

const number = (n: number) => n.toLocaleString("en-US");
const range = (values: number[]) => values.map(number).join("–");

export function Details({ slug, base }: { slug: string; base: string }) {
  const path = base + "/spaces";
  const space = spaces.find(item => item.slug === slug);
  if (!space) notFound();
  const { physical: p, digital: d, audience: a, transit: t, pricing, booking, verification: v } = space;
  const coords = [space.latitude, space.longitude].join(", ");
  const score = (item: typeof space) => Number(item.city === space.city) * 2 + Number(item.format === space.format);
  const related = spaces.filter(item => item.slug !== slug).sort((x,y) => score(y)-score(x)).slice(0,3);

  return <article className={s.content}>
    <div className={s.trail}>
      <Link href={path}>All spaces</Link> / <Link href={path + "?city=" + space.city}>{space.city}</Link> / {space.id}
      <span>Demo listing</span>
    </div>
    <h1>{space.title}</h1>
    <div className={s.meta}>
      {space.featured && <strong>Featured</strong>}
      <b>{space.available ? "Available" : "Booked"}</b> · {space.format} · {space.size} · {p.lighting}
    </div>
    <Actions item={"/spaces/" + slug} />
    <div className={s.layout}>
      <Gallery media={space.media} />
      <Planner slug={space.slug} pricing={pricing} booking={booking} />
      <div className={s.info}>
        <h2>About this space</h2>
        <p>{space.description}</p>
        <p><b>{space.address}, {space.city}</b><br/>Near {space.landmark} · {coords}</p>
        <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(coords)} target="_blank" rel="noopener noreferrer">View sample location on Google Maps ↗</a>
        <h2>Audience estimates</h2>
        <div className={s.metrics}>
          <div>Daily reach<b>{range(a.dailyReach)}</b></div>
          <div>Monthly impressions<b>{number(a.monthlyImpressions)}</b></div>
          <div>Monthly unique reach<b>{number(a.monthlyUniqueReach)}</b></div>
          <div>Cost per 1,000 impressions<b>{money(a.cpm)}</b></div>
        </div>
        <details>
          <summary>Traffic &amp; visibility</summary>
          <Facts rows={{
            "Average daily traffic": number(a.vehiclesPerDay) + " vehicles", "Daily footfall": number(a.footfallPerDay),
            "People per vehicle": range(a.occupancy), "Traffic speed": range(a.speedKmh) + " km/h",
            "Viewing time": range(a.dwellSeconds) + " seconds", "Sightline": range(a.visibilityMetres) + " m",
            "Peak hours": a.peakHours.join(", "), Corridor: a.corridor, Audience: a.demographics.join(", "),
          }}/>
          <h3>Traffic mix</h3>
          {Object.entries(a.composition).map(([kind, share]) => <div key={kind} className={s.bar}>
            {kind}<meter min="0" max="100" value={share} aria-label={kind}/>{share}%
          </div>)}
          <p>{a.methodology} CPM uses monthly rent only.</p>
        </details>
        <details>
          <summary>Display specifications</summary>
          <Facts rows={{
            Format: space.format, Display: space.displayFormat, Structure: p.structure, Classification: p.classification,
            "Width × height": space.size, "Display area": number(space.displayAreaSqFt) + " sq ft",
            Orientation: space.orientation, Mounting: p.mounting, "Height above ground": p.heightAboveGroundFt + " ft",
            Faces: p.faces, "Listed side": p.side, Facing: p.facing, "Traffic direction": p.direction,
            "Road side": p.roadSide, Lighting: p.lighting, "Lighting hours": p.lightingHours,
            Obstructions: p.obstructions, Material: p.material,
          }}/>
        </details>
        {d && <details open>
          <summary>Digital playback &amp; artwork</summary>
          <Facts rows={{
            Resolution: d.resolution, "Pixel pitch": d.pixelPitchMm + " mm", "Slot length": d.slotSeconds + " seconds",
            "Loop length": d.loopSeconds + " seconds", "Slots per loop": d.slotsPerLoop, "Plays per day": number(d.playsPerDay),
            "Operating hours": d.operatingHours, "File formats": d.fileTypes.join(", "), "Maximum size": d.maxFileMb + " MB",
            Audio: d.audio ? "Supported" : "Muted",
          }}/>
        </details>}
        {t && <details open>
          <summary>Transit route</summary>
          <Facts rows={{ Route: t.route, "Fleet size": t.fleetSize, "Trips per day": t.tripsPerDay, "Operating hours": t.operatingHours }}/>
        </details>}
        <details>
          <summary>Costs &amp; booking terms</summary>
          <Facts rows={{
            Rent: money(pricing.monthly) + " per " + pricing.unit, Printing: money(pricing.printing),
            Installation: money(pricing.installation), Removal: money(pricing.removal),
            Discount: pricing.discountPercent + "% off rent for " + pricing.discountMinDays + "+ days",
            Negotiable: pricing.negotiable ? "Yes" : "No", "Quote requests": pricing.acceptsQuotes ? "Accepted" : "Unavailable",
            Booking: booking.autoBook ? "Automatic" : "Owner approval", "Lead time": booking.leadHours + " hours",
            Duration: booking.minDays + "–" + booking.maxDays + " days", Cancellation: booking.cancellation,
            "Restricted content": booking.restrictions.join(", "),
          }}/>
          <p>Rent is prorated on a 30-day month. Production includes printing, installation and removal once per campaign.</p>
        </details>
        <details>
          <summary>Media owner &amp; verification</summary>
          <p>All owner and permit details are fictional.</p>
          <Facts rows={{
            "Media owner": space.owner.name, "Owner ID": space.owner.id, Ownership: v.ownership,
            Permission: v.permission, "NOC expiry": v.permissionExpiry, Approval: v.approval,
            "Site audit": v.audit, "Last verified": v.lastVerified, Status: space.status,
            Created: space.createdAt, Updated: space.updatedAt,
          }}/>
        </details>
        <h2>Questions about {space.area}</h2>
        <details><summary>Who typically sees this placement?</summary>
          <p>{a.demographics.join(", ")}. The busiest periods are {a.peakHours.join(" and ")}.</p>
        </details>
        <details><summary>How far ahead should I plan?</summary>
          <p>Allow at least {booking.leadHours} hours for preparation and plan for a minimum of {booking.minDays} days. Duration shortcuts skip booked dates.</p>
        </details>
      </div>
    </div>
    <h2>Explore more spaces</h2>
    <div className={s.related}>{related.map(item => <Link href={path + "/" + item.slug} key={item.id}>
      <img src={item.image} alt={item.alt} loading="lazy" />
      <b>{item.area}, {item.city}</b>
      {item.format} · {money(item.rate)}/month
    </Link>)}</div>
  </article>;
}
