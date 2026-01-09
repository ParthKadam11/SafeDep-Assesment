import { getPackageDetails } from "@/app/actions";

interface PageParams {
  ecosystem: string;
  name: string;
  version: string;
}

export default async function Page({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { ecosystem, name, version } = await params;
  const data = await getPackageDetails(ecosystem, name, version);
  return (
    <div>
      <h1>Route Working</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
