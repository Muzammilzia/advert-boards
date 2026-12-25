import { useMarket } from "./Market";

const advertiserAreas = ["Bookings", "Quote requests", "Saved items", "Payments", "Employees", "Roles and permissions", "Settings"] as const;
const ownerAreas = ["My Spaces", "Bookings", "Revenue", "Employees", "Roles and permissions", "Settings"] as const;
export type Access = "None" | "View" | "Manage";
export type Role = { id: string; name: string; permissions: Partial<Record<typeof advertiserAreas[number] | typeof ownerAreas[number], Access>> };
export type Employee = { id: string; name: string; email: string; roleId: string; active: boolean };
export type Team = { roles: Role[]; employees: Employee[] };

const advertiserRoles: Role[] = [
  { id: "manager", name: "Bookings manager", permissions: {
    Bookings: "Manage", "Quote requests": "Manage", "Saved items": "Manage",
    Payments: "View", Employees: "View", "Roles and permissions": "None", Settings: "None",
  }},
  { id: "viewer", name: "Viewer", permissions: {
    Bookings: "View", "Quote requests": "View", "Saved items": "View",
    Payments: "None", Employees: "None", "Roles and permissions": "None", Settings: "None",
  }},
];

const ownerRoles: Role[] = [
  { id: "manager", name: "Inventory manager", permissions: {
    "My Spaces": "Manage", Bookings: "Manage", Revenue: "View",
    Employees: "View", "Roles and permissions": "None", Settings: "None",
  }},
  { id: "viewer", name: "Viewer", permissions: {
    "My Spaces": "View", Bookings: "View", Revenue: "None",
    Employees: "None", "Roles and permissions": "None", Settings: "None",
  }},
];

const examples: Employee[] = [
  { id: "1", name: "Sara Ali", email: "sara@example.com", roleId: "manager", active: true },
  { id: "2", name: "Omar Khan", email: "omar@example.com", roleId: "viewer", active: true },
];

export function useTeam() {
  const { team, account, update, base } = useMarket();
  const owner = account?.type === "media-owner";
  const areas = owner ? ownerAreas : advertiserAreas;
  const current = team ?? {
    roles: owner ? ownerRoles : advertiserRoles,
    employees: account && ["1", "2", "3"].includes(account.id) ? examples : [],
  };
  return { ...current, areas, base, save: (changes: Partial<Team>) => update({ team: { ...current, ...changes } }) };
}
