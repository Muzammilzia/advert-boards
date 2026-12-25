import { Suspense } from "react";
import Catalogue from "./Catalogue";

export const metadata = { title: "Find advertising spaces | Advert Boards" };

export default function SpacesPage() {
  return (
    <>
      <h1>Find spaces</h1>
      <Suspense fallback={<p>Loading spaces…</p>}>
        <Catalogue />
      </Suspense>
    </>
  );
}
