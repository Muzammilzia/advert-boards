import type { Logo } from "./logos";
import s from "./logos.module.css";

export function Mark({logo, size}: {logo: Logo; size?:number}) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64" fill="currentColor">
      <path fillRule="evenodd" d={logo.path}/>
      {logo.accent && <path fill="var(--accent)" d={logo.accent}/>}
    </svg>
  );
}

export function Brand({logo, symbol=false}: {logo:Logo; symbol?:boolean}) {
  return (
    <span className={s.brand} data-brand={logo.slug} data-symbol={symbol}>
      <Mark logo={logo}/>
      {!symbol && <span>Advert<span className={s.space}> </span>Boards</span>}
    </span>
  );
}
