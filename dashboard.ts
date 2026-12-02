import * as Cloudflare from "@alchemy.run/cloudflare";
import { alchemyDashboard } from "@samebase/alchemy-kit/dashboard";
import {
  AccessGate,
  CloudflareStateStore,
  dashboardWorkerProps,
  DurableObjectUiState,
} from "@samebase/alchemy-kit/dashboard/cloudflare";
import { Effect, Layer } from "effect";

export default class Dashboard extends Cloudflare.Worker<Dashboard>()(
  "Dashboard",
  Effect.gen(function* () {
    const { accountId } = yield* Cloudflare.CloudflareEnvironment.current;
    return {
      ...dashboardWorkerProps,
      main: import.meta.url,
      name: "alchemy-dashboard",
      access: {
        name: "alchemy-dashboard",
        policies: [
          { decision: "allow" as const, include: [{ cloudflareAccountMember: accountId }] },
        ],
        allowedIdps: [
          Cloudflare.Access.IdentityProvider.lookup({ type: "cloudflare" }).identityProviderId,
        ],
        autoRedirectToIdentity: true,
      },
    };
  }),
  alchemyDashboard().pipe(
    Effect.provide(Layer.mergeAll(CloudflareStateStore(), AccessGate, DurableObjectUiState)),
  ),
) {}
