import { useMarket } from "./Market";

export const formats = ["Billboard", "Digital billboard", "Bus shelter", "Wall poster", "Transit advertising"] as const;
export const statuses = ["Available", "Booked", "Pending", "Draft"] as const;

export type Listing = {
  id: string;
  name: string;
  city: string;
  format: typeof formats[number];
  status: typeof statuses[number];
  width: number;
  height: number;
  rate: number;
  image?: string;
};

const sample: Listing[] = [
  { id: "1", name: "Shahrah-e-Faisal", city: "Karachi", format: "Billboard", status: "Booked", width: 40, height: 20, rate: 350000, image: "roam" },
  { id: "2", name: "Gulshan-e-Iqbal", city: "Karachi", format: "Bus shelter", status: "Available", width: 4, height: 6, rate: 75000, image: "zest" },
  { id: "3", name: "Clifton Block 5", city: "Karachi", format: "Billboard", status: "Booked", width: 48, height: 14, rate: 260000, image: "fast-lane" },
];

const clifton: Listing[] = [
  { id: "1", name: "Marine Promenade", city: "Clifton", format: "Digital billboard", status: "Booked", width: 60, height: 20, rate: 400000, image: "tidal" },
  { ...sample[1], name: "Boat Basin", city: "Clifton" },
  { ...sample[0], id: "3", name: "Sea View Road", city: "Clifton", status: "Available" },
];

export function useInventory() {
  const { account, listings, update, base } = useMarket();
  const initial = account?.id === "1" ? sample : account?.id === "3" ? clifton :
    sample.slice(0, account?.details?.spaceCount ?? 0).map(item => ({ ...item, status: "Draft" as const }));
  const items = listings ?? initial;
  function save(item: Listing) {
    const id = item.id || crypto.randomUUID();
    update({ listings: item.id ? items.map(row => row.id === item.id ? item : row)
      : [{ ...item, id }, ...items] });
    return id;
  }
  return { items, save, path: base + "/spaces", city: account?.details?.city ?? "Karachi" };
}
