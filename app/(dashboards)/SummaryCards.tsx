import Icon, { type IconName } from "./Icon";
import s from "./summary.module.css";

type Card = { name: string; icon: IconName; active: number; pending: number };

export default function SummaryCards({ cards }: { cards: readonly Card[] }) {
  return <div className={s.cards}>
    {cards.map(card => <section key={card.name}>
      <h2><Icon name={card.icon} />{card.name}</h2>
      <dl>
        <div><dt>Active</dt><dd>{card.active}</dd></div>
        <div><dt>Pending</dt><dd>{card.pending}</dd></div>
      </dl>
    </section>)}
  </div>;
}
