# Alchemy dashboard

A dashboard for your [Alchemy v2](https://alchemy.run) stacks, in your own Cloudflare account. It
lists every stack and stage of the account's state store (`Cloudflare.state()`) and draws each stage
as a diagram of its resources.

This repository is the whole setup: one stack and one Worker, behind Cloudflare Access. Only the
members of your Cloudflare account can open it, and they sign in with their Cloudflare account.

| File                           | What it is                                         |
| ------------------------------ | -------------------------------------------------- |
| `alchemy.run.ts`               | The stack, which yields the predefined Worker.     |
| `.github/workflows/deploy.yml` | A deploy on each push to `main`.                   |

The Worker is `@samebase/alchemy-kit/dashboard/worker`, a part of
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

## Settings

Variables of the shell that deploys set the Worker's name, a custom domain and the state store. The
[kit's README](https://github.com/samebase/samebase/tree/main/packages/alchemy-kit#dashboard) lists
them.

## Change who may enter

The predefined Worker lets in the members of your Cloudflare account. For another rule, such as
everyone with an email address of one domain, build the Worker from its parts: the kit's README
shows how.

## Remove it

```sh
pnpm run destroy
```

This removes the Worker and its Access application. The state store and your stacks stay.
