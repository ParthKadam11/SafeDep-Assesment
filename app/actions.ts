"use server";
import { createInsightsClient, Ecosystem } from "@/lib/clients/InsightClient";
import { createMalysisClient } from "@/lib/clients/malysisClient";

export async function getPackageDetails(
  ecosystem: string,
  name: string,
  version: string
) {
  const insightsClient = createInsightsClient();
  const malysisClient = createMalysisClient();
  const ecokey = ecosystem.toUpperCase() as keyof typeof Ecosystem;
  const eco = Ecosystem[ecokey];

  if (eco === undefined) {
    throw new Error(`Unsupported Ecosystem: ${ecosystem}`);
  }

  const Insight = await insightsClient.getPackageVersionInsight({
    packageVersion: {
      package: {
        ecosystem: eco,
        name,
      },
      version,
    },
  });

  let Malysis = null;

  try {
    Malysis = await malysisClient.analyzePackage({
      target: {
        packageVersion: {
          package: {
            ecosystem: eco,
            name,
          },
          version,
        },
      },
    });
  } catch {
    Malysis = null;
  }

  return {
    insights: Insight,
    malysis: Malysis ? Malysis: null
  };
}
