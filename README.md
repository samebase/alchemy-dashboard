# Alchemy dashboard

A dashboard for your [Alchemy v2](https://alchemy.run) stacks, in your own Cloudflare account. It
lists every stack and stage of the account's state store (`Cloudflare.state()`) and draws each stage
as a diagram of its resources.

This repository is the whole setup: one stack and one Worker, behind Cloudflare Access. Only the
members of your Cloudflare account can open it, and they sign in with their Cloudflare account.

| File                           | What it is                                             |
| ------------------------------ | ------------------------------------------------------ |
| `alchemy.run.ts`               | The stack.                                             |
| `dashboard.ts`                 | The Worker: the dashboard, its data and who may enter. |
| `.github/workflows/deploy.yml` | A deploy on each push to `main`.                       |

Alchemy bundles the file that default-exports a Worker as its script, so the Worker has a file of
its own.

The dashboard is a part of
[`@samebase/alchemy-kit`](https://github.com/samebase/samebase/tree/main/packages/alchemy-kit#dashboard).

## Deploy from your computer

Your Cloudflare account needs Zero Trust, turned on once.

```sh
pnpm install
pnpm exec alchemy login
pnpm run deploy
```

The command prints the dashboard's URL. A first deploy also makes the account's state store, if the
account has none.

## Deploy from GitHub

1. Make your own repository from this one: select **Use this template**.
2. In the repository's settings, add the variable `CLOUDFLARE_ACCOUNT_ID` and the secret
   `CLOUDFLARE_API_TOKEN`. [Alchemy's CI guide](https://alchemy.run/environments/ci) shows how to
   make the token. To the permissions of the guide (Workers Scripts Write and Secrets Store Write
   are the ones that this stack uses), add Access: Apps and Policies Edit and Access: Identity
   Providers Read.
3. Push to `main`.

The workflow does nothing until the variable is there.

## Change who may enter

The `access` in `dashboard.ts` is a Cloudflare Access application. For everyone with an email
address of one domain:

```ts
access: { policies: [{ decision: "allow", include: [{ emailDomain: "example.com" }] }] },
```

## Remove it

```sh
pnpm run destroy
```

This removes the Worker and its Access application. The state store and your stacks stay.
