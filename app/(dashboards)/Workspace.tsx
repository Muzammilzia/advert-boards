"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { roles, type Account } from "../(access)/accounts/demo";
import Icon, { type IconName } from "./Icon";
import s from "./dashboard.module.css";

export type View = "overview" | "activity" | "bookings" | "finance";

type Props = {
  account: Account;
  view?: View;
  onChange?: (view: View) => void;
  children: ReactNode;
};

const groups: [string, [string, IconName, string][]][] = [
  ["Overview", [["dashboard", "overview", "Dashboard"]]],
  ["Explore", [["spaces", "spaces", "Find Spaces"], ["services", "services", "Brand Activations"], ["saved", "saved", "Saved Items"]]],
  ["Manage", [["bookings", "bookings", "Bookings"], ["quotes", "inbox", "Quote Requests"]]],
  ["Team", [["employees", "employees", "Employees"], ["roles-and-permissions", "roles", "Roles and Permissions"]]],
  ["Account", [["payments", "income", "Payments"], ["settings", "settings", "Settings"]]],
];

export default function Workspace({ account, view, onChange, children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const owner = account.type === "media-owner";
  const base = "/advertiser/" + account.id;
  const pathname = usePathname();
  const section = pathname.split("/")[3];
  const title = groups.flatMap(([, links]) => links).find(([id]) => section === id)?.[2];
  const items: [View, IconName, string][] = [
    ["overview", "overview", "Overview"],
    ["activity", "spaces", "My spaces"],
    ["bookings", "bookings", "Bookings"],
    ["finance", "income", "Revenue"],
  ];

  function navigation(mobile: boolean) {
    const compact = !mobile && collapsed;
    const toggle = mobile ? "Close menu" : compact ? "Expand sidebar" : "Collapse sidebar";
    return (
      <div className={s.navigation} data-compact={compact}>
        <div className={s.navTop}>
          {!compact && <span>Menu</span>}
          <button title={toggle} aria-label={toggle} aria-expanded={!compact}
            onClick={() => mobile ? drawer.current?.close() : setCollapsed(!collapsed)}>
            <Icon name={mobile ? "close" : compact ? "expand" : "collapse"} />
          </button>
        </div>
        {owner ? <nav aria-label="Dashboard">
          {items.map(([id, icon, label]) => (
            <button key={id} title={label} aria-label={label} aria-current={id === view ? "page" : undefined}
              onClick={() => { onChange?.(id); drawer.current?.close(); }}>
              <Icon name={icon}/>{!compact && label}
            </button>
          ))}
        </nav> : groups.map(([group, links]) =>
          <nav key={group} aria-label={group}>
            {!compact && group !== "Overview" && <span className={s.group}>{group}</span>}
            {links.map(([id, icon, label]) =>
              <Link key={id} title={label} aria-label={label} aria-current={section === id ? "page" : undefined}
                href={base + "/" + id} onClick={() => drawer.current?.close()}>
                <Icon name={icon} />{!compact && label}
              </Link>
            )}
          </nav>
        )}
        {owner && <nav className={s.quickLinks} aria-label="Quick links">
          <Link href="/spaces" title="Find Spaces" aria-label="Find Spaces"><Icon name="spaces" />{!compact && "Find Spaces"}</Link>
        </nav>}
      </div>
    );
  }

  return <>
    <header className={s.topbar}>
      <button className={s.menu} aria-label="Open menu" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
        <Icon name="menu" />
      </button>
      <div className={s.account} title={account.name}>
        <img src={account.image ?? roles[account.type].image} alt="" />
        <strong>{account.name}</strong>
      </div>
      <button type="button" className={s.profile} popoverTarget="profile-links" aria-label="Account menu">
        <span aria-hidden="true">MZ</span>
        <span><strong>Muzzammil Zia</strong><small>demo@example.com</small></span>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <nav id="profile-links" popover="auto" aria-label="Account links" className={s.profileLinks}>
        <Link href="/"><Icon name="home" />Home</Link>
        <Link href="/contact-us"><Icon name="inbox" />Contact us</Link>
        <Link href="/accounts"><Icon name="switch" />Switch account</Link>
      </nav>
    </header>
    <div className={s.body}>
      <aside className={s.sidebar}>{navigation(false)}</aside>
      <dialog className={s.drawer} ref={drawer} aria-label="Dashboard menu"
        onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
        {navigation(true)}
      </dialog>
      <main>
        {(owner || !["dashboard","spaces","services"].includes(section)) && <div className={s.heading}>
          <div>
            <small>{roles[account.type].label} dashboard</small>
            <h1>{owner ? items.find(([id]) => id === view)?.[2] : title}</h1>
          </div>
          <span>Demo account</span>
        </div>}
        {children}
      </main>
    </div>
  </>;
}
