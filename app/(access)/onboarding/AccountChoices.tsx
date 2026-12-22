import Link from "next/link";
import { roles } from "../accounts/demo";
import styles from "../access.module.css";

const accounts = [
  {
    type: "media-owner",
    ...roles["media-owner"],
    heading: "I own advertising spaces",
    description: "List your spaces, manage bookings and grow your revenue.",
    benefits: [
      "Manage listings and availability",
      "Set rates and respond to quotes",
      "Receive and automate bookings",
      "Track revenue by location",
    ],
  },
  {
    type: "advertiser",
    ...roles["advertiser"],
    heading: "I want to advertise",
    description: "Discover spaces, compare prices and launch campaigns.",
    benefits: [
      "Find spaces and compare prices",
      "Request and negotiate quotes",
      "Book spaces for your dates",
      "Manage campaigns across locations",
    ],
  },
] as const;

export default function AccountChoices() {
  return (
    <div className={styles.cards}>
      {accounts.map(account => (
        <article key={account.type}>
          <img src={account.image} alt="" />
          <div>
            <h2>{account.heading}</h2>
            <p>{account.description}</p>
            <ul>{account.benefits.map(item => <li key={item}>{item}</li>)}</ul>
            <Link className={styles.action} href={`/onboarding/${account.type}`}>
              Continue as {account.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
