import "@fontsource-variable/dm-sans";
import s from "./dashboard.module.css";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <div className={s.page}>{children}</div>;
}
