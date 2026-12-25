import Image from "next/image";
import Link from "next/link";
import Showcase from "./Showcase";
import s from "./activations.module.css";

export const metadata = { title: "Brand activations | Advert Boards" };

export default function Page() {
  return <>
    <section className={s.hero}>
      <div>
        <div className={s.label}>Brand activations</div>
        <h1>Bring your brand<br/>into the <em>real world.
          <svg viewBox="0 0 320 21" aria-hidden="true">
            <path d="M3 17Q138 -10 316 10Q321 12 313 14Q158 4 9 21Z" fill="#f4c443"/>
          </svg>
        </em></h1>
        <p>From campus stalls to city-wide roadshows, meet your audience face to face. We handle the setup, staffing and delivery.</p>
      </div>
      <div className={s.photos} aria-hidden="true">
        <Image src="/activations/roadshows.webp" alt="" width={760} height={504} unoptimized />
        <Image src="/activations/hero.webp" alt="" width={760} height={504} unoptimized loading="eager" />
        <svg viewBox="0 0 100 100" fill="none">
          <path fill="#f8cd50" d="M50 0 58 12 70 4 73 19 87 16 85 31 99 34 90 47 100 57 86 64 91 78 76 78 74 93 61 87 52 100 43 88 30 96 27 81 12 84 15 69 1 66 10 53 0 43 14 36 9 22 24 22 26 7 39 13Z"/>
          <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" transform="rotate(-13 50 50)">
            <path d="M39 36v7m22-7v7M30 54c6 24 34 24 40 0"/>
          </g>
        </svg>
      </div>
    </section>
    <Showcase />
    <section className={s.contact}>
      <div><h2>Have something else in mind?</h2>
      <p>Tell us your idea. We’ll help you plan a custom activation.</p></div>
      <Link href="/contact-us">Discuss your campaign <span aria-hidden="true">↗</span></Link>
    </section>
  </>;
}
