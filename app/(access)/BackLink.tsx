"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function BackLink() {
  const path = usePathname();
  const router = useRouter();
  if (path !== "/accounts" && !path.startsWith("/onboarding")) return <Link href="/">← Back to home</Link>;

  function goBack() {
    if (window.history.length > 1) router.back();
    else router.replace(path.startsWith("/onboarding/") ? "/onboarding" : "/");
  }

  return <button type="button" onClick={goBack}><span aria-hidden="true">← </span>Back</button>;
}
