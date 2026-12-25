import { Suspense } from "react";
import Catalogue from "../../../../spaces/Catalogue";

export { metadata } from "../../../../spaces/page";

export default function Page() {
  return <Suspense fallback={<p>Loading spaces.</p>}><Catalogue /></Suspense>;
}
