"use client";

import { createContext, useContext, useState } from "react";
import type { Account } from "../(access)/accounts/demo";
import type { Team } from "./team";

export type Request = {
  item: string;
  fields: Record<string,string>;
  kind: "Quote" | "Booking";
  status: "Pending" | "Confirmed" | "Cancelled";
};
type Data = {
  team?: Team;
  saved: string[];
  requests: Request[];
  contact: string;
};
const empty: Data = { saved: [], requests: [], contact: "" };
const Market = createContext<Data & {
  account?: Account;
  base: string;
  update: (patch: Partial<Data>) => void;
}>({ ...empty, base: "", update: () => {} });

export const useMarket = () => useContext(Market);

export function MarketProvider({ account, children }: { account: Account; children: React.ReactNode }) {
  const key = "advert-boards:market:" + account.id;
  const [data, setData] = useState<Data>(() => {
    const stored = sessionStorage.getItem(key);
    if (stored) {
      const { saved, requests, contact, team }: Data = JSON.parse(stored);
      // Older tabs can contain campaign references in briefs and the default role.
      for (const request of requests) delete request.fields.Campaign;
      for (const role of team?.roles ?? []) {
        if (role.id === "manager" && role.name === "Campaign manager") role.name = "Bookings manager";
      }
      return { saved, requests, contact, team };
    }
    if (account.id !== "2") return empty;
    return {
      ...empty, contact: "demo@example.com",
      requests: ["/spaces/clifton","/spaces/gulberg"].map(item => ({
        kind: "Booking" as const, status: "Confirmed" as const, item, fields: { Period: "December 2026" }
      })),
    };
  });
  function update(patch: Partial<Data>) {
    const next = { ...data, ...patch };
    sessionStorage.setItem(key, JSON.stringify(next));
    setData(next);
  }
  return <Market.Provider value={{ ...data, base: "/advertiser/" + account.id, account, update }}>
    {children}
  </Market.Provider>;
}
