const paths = {
  overview: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  spaces: "M2 4h20v13H2z M9 17v4m6-4v4M6 21h12 M5 13l4-4 4 4 3-3 3 3",
  campaigns: "M3 9h5l12-5v15L8 14H3z M8 9v5m-3 0 2 7h4l-2-6",
  bookings: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2 M7 3v4m10-4v4M3 10h18 M9 15l2 2 4-4",
  income: "M4 3v17h17M8 15v-4m5 4V5m5 10V8",
  inbox: "M3 5h18v14H3z M3 6l9 7 9-7",
  switch: "M3 7h17l-4-4m5 14H4l4 4",
  close: "M6 6l12 12M18 6 6 18",
  menu: "M3 6h18M3 12h18M3 18h18",
  collapse: "M2 5q0-2 2-2h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2z M9 3v18m8-12-3 3 3 3",
  expand: "M2 5q0-2 2-2h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2z M9 3v18m5-12 3 3-3 3",
  home: "M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9",
};

export type IconName = keyof typeof paths;

export default function Icon({ name }: { name: IconName }) {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>;
}
