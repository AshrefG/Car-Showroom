# Branching Strategy

Two long-lived branches, each mapped to exactly one environment. Nothing reaches production except through `dev`.

## Branches

| Branch | Environment | Protected | Who commits here |
|---|---|---|---|
| `main` | **Production** | Yes: no direct pushes, PR only, required reviews + green CI | Release manager, via PR from `dev` or a `hotfix/*` branch |
| `dev` | **Staging** | Yes: no direct pushes, PR only, required green CI | Everyone, via PR from `feature/*`, `fix/*`, `chore/*` |
| `feature/*`, `fix/*`, `chore/*` | none (ephemeral) | No | Whoever owns the task |
| `hotfix/*` | none (branched from `main`) | No | Whoever owns the emergency fix |

`main` never receives a commit that has not already run on `dev`. This is the whole point of the model: staging is a mandatory checkpoint, not an optional one.

## Day-to-day flow

```
feature/booking-whatsapp-handoff
        |
        v  (PR, CI green, 1 review)
       dev  ---------------------------> deploys to staging automatically
        |
        v  (PR, CI green, 1 review, manual staging sign-off)
       main -------------------------->  deploys to production automatically
```

1. Branch off `dev` for any change: `git checkout -b feature/<short-name> dev`.
2. Open a PR back into `dev`. CI (`.github/workflows/ci.yml`) must pass: typecheck, lint, unit tests, build.
3. Merge to `dev` triggers the staging deploy (see [deployment.md](deployment.md)). Verify on staging before proceeding.
4. When `dev` is stable and staging has been sanity-checked, open a PR `dev -> main`. This PR's diff is the release; review it as such.
5. Merge to `main` triggers the production deploy. Tag the release: `git tag vX.Y.Z && git push origin vX.Y.Z`.

## Hotfixes

For a production-only emergency (staging is not currently deployable, or the fix cannot wait for `dev` to stabilize):

```bash
git checkout -b hotfix/<short-name> main
# fix, commit
# PR hotfix/* -> main, merge, deploy, tag
git checkout dev && git merge main   # back-merge so dev never regresses behind main
```

## Rules

- No `git push --force` to `dev` or `main`, ever.
- No direct commits to `dev` or `main` once branch protection is enabled (see below); everything is a PR.
- A PR into `main` that is not `dev -> main` or `hotfix/* -> main` should be rejected: production only ever receives what staging has already run.
- Version tags live on `main` only, semver (`v1.2.0`).

## Recommended GitHub branch protection (apply once, via repo Settings or `gh api`)

For both `main` and `dev`:
- Require a pull request before merging (no direct pushes)
- Require status checks to pass (`ci`) before merging
- Require branches to be up to date before merging
- Require at least 1 approving review (drop to 0 for a solo maintainer, but keep required status checks)

Additionally for `main` only:
- Restrict who can push (release manager / CI only)
- Require linear history (no merge commits muddying the release log)

These settings are not applied automatically; they change repository configuration and should be confirmed with the repo owner first.
