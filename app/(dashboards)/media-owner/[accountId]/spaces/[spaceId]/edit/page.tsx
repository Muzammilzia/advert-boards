import SpaceForm from "../../SpaceForm";

export default async function Page({ params }: { params: Promise<{ spaceId: string }> }) {
  const { spaceId } = await params;
  return <SpaceForm id={spaceId} />;
}
