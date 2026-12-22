"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { roles, type Account } from "../(access)/accounts/demo";
import Icon, { type IconName } from "./Icon";
import s from "./dashboard.module.css";

export type View = "overview" | "activity" | "bookings" | "finance";

type Props = {
  account: Account;
  view: View;
  onChange: (view: View) => void;
  children: ReactNode;
};

export default function Workspace({ account, view, onChange, children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const owner = account.type === "media-owner";
  const items: [View, IconName, string][] = [
    ["overview", "overview", "Overview"],
    ["activity", owner ? "spaces" : "campaigns", owner ? "My spaces" : "Campaigns"],
    ["bookings", "bookings", "Bookings"],
    ["finance", "income", owner ? "Revenue" : "Spending"],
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
        <nav aria-label="Dashboard">
          {items.map(([id, icon, label]) => (
            <button key={id} title={label} aria-label={label} aria-current={id === view ? "page" : undefined}
              onClick={() => { onChange(id); drawer.current?.close(); }}>
              <Icon name={icon}/>{!compact && label}
            </button>
          ))}
        </nav>
        <nav aria-label="Account">
          <Link href="/" title="Home" aria-label="Home"><Icon name="home" />{!compact && "Home"}</Link>
          <Link href="/contact-us" title="Contact us" aria-label="Contact us"><Icon name="inbox" />{!compact && "Contact us"}</Link>
          <Link href="/accounts" title="Switch account" aria-label="Switch account"><Icon name="switch" />{!compact && "Switch account"}</Link>
        </nav>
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
      <div className={s.profile}>
        <span aria-hidden="true">MZ</span>
        <div><strong>Muzzammil Zia</strong><small>demo@example.com</small></div>
      </div>
    </header>
    <div className={s.body}>
      <aside className={s.sidebar}>{navigation(false)}</aside>
      <dialog className={s.drawer} ref={drawer} aria-label="Dashboard menu"
        onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
        {navigation(true)}
      </dialog>
      <main>
        <div className={s.heading}>
          <div>
            <small>{roles[account.type].label} dashboard</small>
            <h1>{items.find(([id]) => id === view)?.[2]}</h1>
          </div>
          <span>Demo account</span>
        </div>
        {children}
      </main>
    </div>
  </>;
}
