"use server";
import { createInsightsClient, Ecosystem } from "@/lib/clients/InsightClient";

export async function getPackageDetails(
  ecosystem: string,
  name: string,
  version: string
) {
  const client = createInsightsClient();
  const ecokey = ecosystem.toUpperCase() as keyof typeof Ecosystem;
  const eco = Ecosystem[ecokey];

  if (eco === undefined) {
    throw new Error(`Unsupported Ecosystem: ${ecosystem}`);
  }

  const res = await client.getPackageVersionInsight({
    packageVersion: {
      package: {
        ecosystem: eco,
        name,
      },
      version,
    },
  });
  return res.packageVersion
}
