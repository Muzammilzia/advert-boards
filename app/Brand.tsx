import styles from "./brand.module.css";

export function Brand() {
  return (
    <span className={styles.brand} data-brand="out-loud">
      <svg aria-hidden="true" viewBox="0 0 64 64" fill="currentColor">
        <path fillRule="evenodd" d="M3 28 16 25 21 45 8 48ZM20 23 38 6 49 47 25 44ZM12 51 21 49 25 59 16 61ZM46 15 51 4 57 7 51 18ZM51 22 62 19 63 25 52 28ZM53 32 63 36 60 42 52 38Z"/>
      </svg>
      <span>Advert<span> </span>Boards</span>
    </span>
  );
}
