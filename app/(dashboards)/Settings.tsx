"use client";

import { useState } from "react";
import { useMarket } from "../market/Market";
import s from "../market/market.module.css";

export default function Settings() {
  const { account, contact, update } = useMarket();
  const [message, setMessage] = useState("");
  const owner = account?.type === "media-owner";
  return <form className={s.box} onSubmit={e => {
    e.preventDefault();
    update({ contact: String(new FormData(e.currentTarget).get("email")) });
    setMessage("Contact saved for this tab.");
  }}>
    <label>{owner ? "Booking contact email" : "Quote contact email"}<input name="email" type="email" required defaultValue={contact}/></label>
    <button>Save changes</button> <span role="status">{message}</span>
  </form>;
}
