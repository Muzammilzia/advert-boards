import Dashboard from "../../Dashboard";

export const metadata = { title: "Advertiser dashboard | Advert Boards" };

export default async function Layout({ params, children }: { params: Promise<{ accountId: string }>; children: React.ReactNode }) {
  const { accountId } = await params;
  return <Dashboard accountId={accountId} role="advertiser">{children}</Dashboard>;
}
