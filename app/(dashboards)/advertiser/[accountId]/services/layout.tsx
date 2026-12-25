import s from "../../../../spaces/spaces.module.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={s.page + " " + s.embedded}>{children}</div>;
}
