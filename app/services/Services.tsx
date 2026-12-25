"use client";

import Link from "next/link";
import { useMarket } from "../market/Market";
import { services } from "./data";
import Poster from "./Poster";
import s from "./services.module.css";

export default function Services() {
  const { base } = useMarket();
  return <div className={s.services}>
    {!base && <>
      <h1>Brand activations</h1>
      <p>Choose a service and tell us where, when and who you want to reach. We’ll plan the setup, staffing and delivery.</p>
    </>}
    <div className={s.cards}>{services.map(service =>
      <Link key={service.slug} href={base + "/services/" + service.slug}>
        <Poster slug={service.slug} />
        <div>
          <h2>{service.name}</h2>
          <p>{service.summary}</p>
          <b>View service <span>↗</span></b>
        </div>
      </Link>
    )}</div>
  </div>;
}
