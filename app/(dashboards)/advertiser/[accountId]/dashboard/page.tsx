"use client";

import Icon from "../../../Icon";
import { useMarket } from "../../../../market/Market";
import s from "./summary.module.css";

export default function Page() {
  const { requests } = useMarket();
  const active = new Set<string>();
  const pending = new Set<string>();
  for (const request of requests) {
    if (request.status === "Confirmed") active.add(request.item);
    if (request.status === "Pending") pending.add(request.item);
  }
  // Count each listing once, even when a booking follows a quote.
  for (const item of active) pending.delete(item);
  function counts(prefix: string) {
    const matches = (item: string) => item.startsWith(prefix);
    return { active: [...active].filter(matches).length, pending: [...pending].filter(matches).length };
  }
  const cards = [
    { name: "Spaces", icon: "spaces", ...counts("/spaces/") },
    { name: "Brand activations", icon: "services", ...counts("/services/") },
  ] as const;

  return <div className={s.cards}>
    {cards.map(card => <section key={card.name}>
      <h2><Icon name={card.icon} />{card.name}</h2>
      <dl>
        <div><dt>Active</dt><dd>{card.active}</dd></div>
        <div><dt>Pending</dt><dd>{card.pending}</dd></div>
      </dl>
    </section>)}
  </div>;
}
