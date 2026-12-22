export const roles = {
  "media-owner": {
    label: "Media Owner",
    image: "/fast-lane.webp",
  },
  advertiser: {
    label: "Advertiser",
    image: "/transit.webp",
  },
};

export type AccountDetails = {
  companySize: string;
  spaceCount: number;
  city: string;
  formats: string[];
};

export type Account = {
  id: string;
  name: string;
  type: keyof typeof roles;
  image?: string;
  details?: AccountDetails;
};

const samples: Account[] = [
  { id: "1", name: "Karachi Outdoor Media", type: "media-owner", image: "/roam.webp" },
  { id: "2", name: "Mango Studio", type: "advertiser" },
  { id: "3", name: "Clifton Digital", type: "media-owner", image: "/tidal.webp" },
];

const currentUser = "advert-boards:current-user";
const demo = "advert-boards:demo";

// Browser-only preview. Keep each login's accounts separate within this tab.
export async function startSession(email: string) {
  const normalized = email.trim().toLowerCase();
  let key = demo;
  if (normalized !== "demo@example.com") {
    const bytes = new TextEncoder().encode(normalized);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    key = "advert-boards:user:" + Array.from(new Uint8Array(digest)).join("-");
  }
  sessionStorage.setItem(currentUser, key);
  return getAccounts().length ? "/accounts" : "/onboarding";
}

function userKey() {
  return sessionStorage.getItem(currentUser) ?? demo;
}

export function getAccounts(): Account[] {
  const key = userKey();
  const saved = sessionStorage.getItem(key);
  return saved ? JSON.parse(saved) : key === demo ? samples : [];
}

export function addAccount(name: string, type: Account["type"], details: AccountDetails) {
  const account = { id: crypto.randomUUID(), name, type, details };
  sessionStorage.setItem(userKey(), JSON.stringify([...getAccounts(), account]));
}

export function selectAccount(account: Account) {
  sessionStorage.setItem(userKey() + ":active", account.id);
}

export function activeId() {
  return sessionStorage.getItem(userKey() + ":active");
}
