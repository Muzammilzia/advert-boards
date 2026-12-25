import { Details } from "../../../../../services/[slug]/pageContent";

export default async function Page({ params }: { params: Promise<{ accountId: string; slug: string }> }) {
  const { accountId, slug } = await params;
  return <Details slug={slug} base={"/advertiser/" + accountId} />;
}
