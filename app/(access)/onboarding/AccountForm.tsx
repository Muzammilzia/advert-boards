"use client";

import { useRouter } from "next/navigation";
import { formats } from "../../formats";
import { addAccount, roles, type Account } from "../accounts/demo";
import shared from "../access.module.css";
import styles from "./form.module.css";

export default function AccountForm({ type }: { type: Account["type"] }) {
  const router = useRouter();
  const owner = type === "media-owner";
  const role = roles[type];

  return (
    <div className={styles.setup}>
      <div className={styles.intro}>
        <span>{role.label}</span>
        <h1>{owner ? "Tell us about your spaces" : "Tell us about your organisation"}</h1>
        <p>{owner ? "Set up your business profile before adding individual locations." :
          "Start with your organization and an estimate of how many placements you need."}</p>
        <img src={role.image} alt="" />
      </div>
      <form onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        addAccount(String(data.get("name")).trim(), type, {
          companySize: String(data.get("companySize")),
          city: String(data.get("city")).trim(),
          spaceCount: Number(data.get("spaceCount")),
          formats: data.getAll("formats").map(String),
        });
        router.replace("/accounts");
      }}>
        <label>Company or organization name
          <input name="name" autoComplete="organization" required pattern=".*\S.*" maxLength={60}
            placeholder={owner ? "Karachi Outdoor Media" : "Mango Studio"} />
        </label>
        <div className={styles.pair}>
          <label>Company size
            <select name="companySize" defaultValue="" required>
              <option value="" disabled>Select size</option>
              {["Just me", "2–10 employees", "11–50 employees", "51–200 employees", "201–500 employees", "501+ employees"].map(size =>
                <option key={size}>{size}</option>
              )}
            </select>
          </label>
          <label>{owner ? "Spaces you manage" : "Spaces you need"}
            <input name="spaceCount" type="number" min="0" step="1" required inputMode="numeric" placeholder={owner ? "12" : "3"} />
          </label>
        </div>
        <label>{owner ? "Primary operating city" : "Target city"} <span>(optional)</span>
          <input name="city" maxLength={80} placeholder="Karachi" />
        </label>
        <fieldset>
          <legend>{owner ? "Formats you offer" : "Formats of interest"} <span>(optional)</span></legend>
          <div className={styles.options}>
            {formats.map(({ name }) => (
              <label key={name}>
                <input type="checkbox" name="formats" value={name} />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        <button className={shared.action} type="submit">Create {role.label} account</button>
        <p>Demo accounts are saved in this tab only.</p>
      </form>
    </div>
  );
}
