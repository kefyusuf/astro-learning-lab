# Release & rollback contract

Two build-time adapter targets (ADR-004): **Node/Docker** (default)
and **Cloudflare Workers** (`DEPLOY_TARGET=cloudflare`). This page is
the delivery contract for both: what counts as a verified revision,
what gates publication, and how to roll back.

## Verified revision

A revision is a candidate for publication only when all of these
hold for the exact source SHA:

- `pnpm install --frozen-lockfile` succeeds (the lockfile in git is
  the resolved dependency identity).
- Production dependency audit is clean (`pnpm audit --prod`).
- `format:check`, `lint`, `check`, and `build` pass.
- The Playwright suite passes against the production preview the
  run itself built (`reuseExistingServer: false` — a foreign preview
  server is never trusted), on Chromium, Firefox, and WebKit.
- The Docker image builds, boots, and answers `/api/health` and
  `/status/` (CI `docker` job smoke test).

Local emulator evidence (`wrangler dev`) proves Workers-shaped
behavior locally; it is not deployed-platform evidence. Only a
`wrangler deploy` run proves the latter.

## Publication gates

| Surface            | Trigger                                                                                                                    | Gate                                                                                                                                                                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cloudflare Workers | `workflow_run` after CI succeeds on `main`, or manual dispatch with explicit confirmation (`.github/workflows/deploy.yml`) | Exact CI-verified SHA; `SITE_URL` must be a canonical `https://` origin (the `example.com` fallback is rejected in the preflight step). Until the owner configures the Cloudflare secrets the job skips with a warning — setting the secrets is the opt-in to automatic deploys |
| GitHub release     | Maintainer merges the release-please PR (`.github/workflows/release.yml`)                                                  | Branch protection requires green CI on the release PR; the push run itself only opens/updates that PR                                                                                                                                                                           |
| Docker image       | Built and smoke-tested in CI (`astro-learning-lab:ci`)                                                                     | No automatic registry publication; publishing remains an owner decision                                                                                                                                                                                                         |

No workflow deploys or releases on a bare push anymore: a push
cannot know whether CI passed for that revision.

## Rollback

- **Workers:** redeploy the previous verified SHA —
  `workflow_dispatch` on the Deploy workflow with confirmation, or
  `pnpm exec wrangler rollback` for an immediate revert to the
  previous deployment. The `SITE_URL` preflight still applies.
- **Docker/Node:** run the previous image (tag by SHA when
  publishing) or rebuild from the previous verified commit;
  `docker compose up` healthchecks `/api/health`.
- **GitHub release:** revert the release commit on `main` (or
  unpublish/delete the release) and let release-please regenerate;
  never rewrite the published tag in place.

## Target-specific limits (truthful runtime info)

- `/status` and the server island report process uptime/version only
  on Node; on Workers they say so instead of inventing metrics.
- Sessions: Node adapter uses the filesystem driver, Workers uses an
  auto-provisioned KV namespace — same `Astro.session` API, different
  durability/eviction semantics.
- Rate limiting is an in-memory per-instance deterrent on both
  targets; the platform WAF is the real control on Workers
  (see `docs/architecture/security.md`).

## Blocked / unverified checks

Recorded honestly rather than hidden:

- Dev-dependency advisories with no patched release yet remain in
  the full `pnpm audit` output (production audit is clean and is the
  CI gate). See `docs/architecture/security.md`.
- Actual Workers deployment and GitHub release publication are
  owner-controlled and were not performed as part of this change.
