import "@fontsource-variable/dm-sans";
import Link from "next/link";
import { Brand } from "../logo-ideas/Brand";
import { logos } from "../logo-ideas/logos";
import ContactForm from "./ContactForm";
import styles from "./contact.module.css";

export const metadata = { title: "Contact us | Advert Boards" };

export default function ContactPage() {
  const logo = logos.find(({ slug }) => slug === "out-loud")!;
  return (
    <div className={styles.page}>
      <header>
        <Link href="/"><Brand logo={logo} /></Link>
        <Link href="/">← Back to home</Link>
      </header>
      <main>
        <div>
          <h1>Contact us</h1>
          <p>Planning a campaign or listing a space? Tell us what you have in mind.</p>
          <div className={styles.photo} aria-hidden="true" />
        </div>
        <ContactForm />
      </main>
    </div>
  );
}
