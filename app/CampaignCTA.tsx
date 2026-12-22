"use client";

import Link from "next/link";
import styles from "./page.module.css";

function showDialog(id: string) {
  const dialog = document.getElementById(id);
  if (dialog instanceof HTMLDialogElement) dialog.showModal();
}

export default function CampaignCTA() {
  return (
    <section className={styles.cta} aria-labelledby="cta-title">
      <h2 id="cta-title">Ready to own the street?</h2>
      <p>Find the right outdoor advertising space for your next campaign.</p>
      <div>
        <button aria-haspopup="dialog" onClick={() => showDialog("marketplace-preview")}>
          Explore Spaces
        </button>
        <button aria-haspopup="dialog" onClick={() => showDialog("listing-preview")}>
          List Your Space
        </button>
      </div>
      <p className={styles.help}>Have questions? <Link href="/contact-us">Contact Us</Link></p>
    </section>
  );
}
