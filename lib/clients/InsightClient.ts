import { Ecosystem } from "@buf/safedep_api.bufbuild_es/safedep/messages/package/v1/ecosystem_pb.js";
import { InsightService } from "@buf/safedep_api.bufbuild_es/safedep/services/insights/v2/insights_pb.js";
import { Interceptor, createClient } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-web";

function authInterceptor(token: string, tenant: string): Interceptor {
  return (next) => async (req) => {
    req.header.set("authorization", token);
    req.header.set("x-tenant-id", tenant);
    return next(req);
  };
}

export function createInsightsClient() {
  const token = `${process.env.SAFEDEP_API_KEY}`;
  const tenant = `${process.env.SAFEDEP_TENANT_ID}`;

  if (!token || !tenant) {
    throw new Error("Missing required environment variables");
  }

  const transport = createConnectTransport({
    baseUrl: "https://api.safedep.io",
    interceptors: [authInterceptor(token, tenant)],
  });

  return createClient(InsightService, transport);
}
export { Ecosystem };
