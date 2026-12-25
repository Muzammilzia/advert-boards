"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAccounts, selectAccount, type Account } from "../(access)/accounts/demo";
import { MarketProvider } from "../market/Market";
import Workspace from "./Workspace";
import s from "./dashboard.module.css";

export default function Dashboard({ accountId, role, children }: { children: React.ReactNode; accountId: string; role: Account["type"] }) {
  const [account, setAccount] = useState<Account | null>();
  useEffect(() => {
    const match = getAccounts().find(item => item.id === accountId && item.type === role);
    if (match) selectAccount(match);
    setAccount(match ?? null);
  }, [accountId, role]);

  if (account === undefined) return <p className={s.message} role="status">Opening dashboard…</p>;
  if (!account) return <p className={s.message}>This account is unavailable in this session. <Link href="/accounts">Choose an account</Link></p>;
  return (
    <MarketProvider key={account.id} account={account}>
      <Workspace account={account}>{children}</Workspace>
    </MarketProvider>
  );
}
