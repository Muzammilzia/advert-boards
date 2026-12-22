"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { activeId, getAccounts, roles, type Account } from "./demo";
import styles from "../access.module.css";
import picker from "./picker.module.css";

export default function AccountPicker() {
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [selected, setSelected] = useState<Account>();

  useEffect(() => {
    const available = getAccounts();
    const id = activeId();
    setAccounts(available);
    setSelected(available.find(account => account.id === id));
  }, []);

  return (
    <div className={styles.onboarding + " " + picker.picker}>
      <h1>Choose an account</h1>
      <p>{accounts?.length === 0 ? "Create your first account to get started." : "Which account would you like to continue with?"}</p>
      <ul aria-label="Your accounts" aria-busy={!accounts}>
        {accounts?.map(account => (
          <li key={account.id}>
            <Link href={`/${account.type}/${account.id}/dashboard`}>
              <img src={account.image ?? roles[account.type].image} alt="" />
              <span className={picker.info}>
                <span className={picker.role}>{roles[account.type].label}</span>
                <strong>{account.name}</strong>
                {selected?.id === account.id && <span className={picker.current}>Current account</span>}
              </span>
              <span className={picker.arrow} aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link className={picker.create} href="/onboarding">
        <span aria-hidden="true">+</span> Create a new account
      </Link>
    </div>
  );
}
