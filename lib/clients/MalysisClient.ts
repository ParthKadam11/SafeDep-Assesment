import { MalwareAnalysisService } from "@buf/safedep_api.bufbuild_es/safedep/services/malysis/v1/malysis_pb.js";
import { createClient, Interceptor } from "@connectrpc/connect";
import { createConnectTransport } from "@connectrpc/connect-web";
import { Ecosystem } from "@buf/safedep_api.bufbuild_es/safedep/messages/package/v1/ecosystem_pb.js";

function authInterceptor(token: string, tenant: string): Interceptor {
  return (next) => async (req) => {
    req.header.set("authorization", token);
    req.header.set("x-tenant-id", tenant);
    return next(req);
  };
}

export function createMalysisClient() {
  const token = `${process.env.SAFEDEP_API_KEY}`;
  const tenant = `${process.env.SAFEDEP_TENANT_ID}`;

  if (!token || !tenant) {
    throw new Error("Missing required environment variables");
  }

  const transport = createConnectTransport({
    baseUrl: "https://api.safedep.io",
    interceptors: [authInterceptor(token, tenant)],
  });

  return createClient(MalwareAnalysisService, transport);
}

export { Ecosystem };
