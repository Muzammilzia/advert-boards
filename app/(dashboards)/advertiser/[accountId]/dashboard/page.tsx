import Dashboard from "../../../Dashboard";

export const metadata = { title: "Advertiser dashboard | Advert Boards" };

export default async function Page({ params }: { params: Promise<{ accountId: string }> }) {
  const { accountId } = await params;
  return <Dashboard accountId={accountId} role="advertiser" />;
}
