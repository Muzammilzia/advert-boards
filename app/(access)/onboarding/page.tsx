import Link from "next/link";
import AccountChoices from "./AccountChoices";
import styles from "../access.module.css";

export const metadata = { title: "Choose an account | Advert Boards" };

export default function OnboardingPage() {
  return (
    <div className={styles.onboarding}>
      <h1>How will you use Advert Boards?</h1>
      <p>Choose where to start. You can add another account later.</p>
      <AccountChoices />
      <Link href="/">Continue browsing</Link>
    </div>
  );
}
