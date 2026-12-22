import "@fontsource-variable/dm-sans";
import "./hero-ideas/heroes.css";
import styles from "./page.module.css";
import Hero from "./hero-ideas/Hero";
import { ideas } from "./hero-ideas/ideas";
import { Brand } from "./logo-ideas/Brand";
import { logos } from "./logo-ideas/logos";
import ListYourSpace from "./ListYourSpace";
import CampaignCTA from "./CampaignCTA";
import FieldGuide from "./FieldGuide";
import AdvertisingFormats from "./AdvertisingFormats";

const outLoud = logos.find(({ slug }) => slug === "out-loud")!;

const questions = [
  {
    question: "How do I find a space for my campaign?",
    answer: <>Choose <a href="#top">Find Spaces</a> at the top of the page to compare sample locations, photos, sizes and monthly rates in Karachi, Lahore and Islamabad.</>,
  },
  {
    question: "What affects the price of a billboard?",
    answer: "Location, board size, format and campaign length all affect the rental rate. Ask the owner whether printing and installation are included before comparing quotes.",
  },
  {
    question: "What do the traffic estimates mean?",
    answer: "They show how many vehicles may pass a site each day. A vehicle count can help you compare locations, but it doesn’t tell you how many people saw your ad.",
  },
  {
    question: "Can I book a space online?",
    answer: "You can browse sample spaces in this preview. Live availability and booking requests aren’t available yet.",
  },
  {
    question: "How do I list a space I own?",
    answer: <>Go to <a href="#list-your-space">List your space</a> and enter the location, format and weekly rate. You can preview the listing without saving or publishing it.</>,
  },
];

export const metadata = { title: "Advert Boards | Outdoor advertising in Pakistan" };

export default function Home() {
  return (
    <div className="ideas" id="top">
      <main>
        <section className="landing-hero" aria-label="Outdoor advertising">
          <div className="landing-frame">
            <Hero
              index={ideas.findIndex(({ slug }) => slug === "street-prints")}
              landingLogo={<Brand logo={outLoud} />}
            />
          </div>
        </section>
        <section id="how-it-works" className={styles.guide} aria-labelledby="guide-title">
          <h2 id="guide-title" className={styles.heading}>How it works</h2>
          <div className={styles.video}>
            <span>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                <rect x="2" y="6" width="13" height="12" rx="2" />
                <path d="M15 10l6-3v10l-6-3" />
              </svg>
              Video coming soon
            </span>
          </div>
        </section>
        <AdvertisingFormats />
        <div id="why-advert-boards" className="landing-guide">
          <FieldGuide canvas />
        </div>
        <div id="list-your-space" className="owner-guide">
          <div className="landing-guide">
            <ListYourSpace dialogId="listing-preview" />
          </div>
        </div>
        <section id="faq" className={styles.faq} aria-labelledby="faq-title">
          <h2 id="faq-title">Frequently asked questions</h2>
          {questions.map(({ question, answer }) => (
            <details key={question} name="homepage-faq">
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <CampaignCTA />
      </main>
      <footer className={styles.footer}>
        <a href="#top"><Brand logo={outLoud} /></a>
        <nav aria-label="Footer">
          <a href="#how-it-works">How it works</a>
          <a href="#advertising-formats">Advertising formats</a>
          <a href="#why-advert-boards">Why Advert Boards?</a>
          <a href="#list-your-space">List your space</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div>
          <span>© {new Date().getFullYear()} Advert Boards</span>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </div>
  );
}

