import * as Cloudflare from "@alchemy.run/cloudflare";
import Dashboard from "@samebase/alchemy-kit/dashboard/worker";
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";

export default Alchemy.Stack(
  "alchemy-dashboard",
  { providers: Cloudflare.providers(), state: Cloudflare.state() },
  Effect.gen(function* () {
    const dashboard = yield* Dashboard;
    return { url: dashboard.url };
  }),
);
