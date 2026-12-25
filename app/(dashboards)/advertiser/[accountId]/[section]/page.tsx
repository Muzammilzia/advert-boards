import { notFound } from "next/navigation";
import Manager from "../../../../market/Manager";

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!["saved","bookings","quotes","payments","settings"].includes(section)) notFound();
  return <Manager section={section} />;
}
