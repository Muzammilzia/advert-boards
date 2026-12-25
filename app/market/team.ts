import { useMarket } from "./Market";

export const areas = ["Bookings", "Quote requests", "Saved items", "Payments", "Employees", "Roles and permissions", "Settings"] as const;
export type Access = "None" | "View" | "Manage";
export type Role = { id: string; name: string; permissions: Record<typeof areas[number], Access> };
export type Employee = { id: string; name: string; email: string; roleId: string; active: boolean };
export type Team = { roles: Role[]; employees: Employee[] };

const roles: Role[] = [
  { id: "manager", name: "Bookings manager", permissions: {
    Bookings: "Manage", "Quote requests": "Manage", "Saved items": "Manage",
    Payments: "View", Employees: "View", "Roles and permissions": "None", Settings: "None",
  }},
  { id: "viewer", name: "Viewer", permissions: {
    Bookings: "View", "Quote requests": "View", "Saved items": "View",
    Payments: "None", Employees: "None", "Roles and permissions": "None", Settings: "None",
  }},
];

const examples: Employee[] = [
  { id: "1", name: "Sara Ali", email: "sara@example.com", roleId: "manager", active: true },
  { id: "2", name: "Omar Khan", email: "omar@example.com", roleId: "viewer", active: true },
];

export function useTeam() {
  const { team, account, update, base } = useMarket();
  const current = team ?? { roles, employees: account?.id === "2" ? examples : [] };
  return { ...current, base, save: (changes: Partial<Team>) => update({ team: { ...current, ...changes } }) };
}
