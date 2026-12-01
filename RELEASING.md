# Releasing

`@remcp/dsh-plugin` is published by GitHub Actions through npm **trusted publishing** (OIDC). No npm token and no one-time password is involved.

## One-time setup (already done)

npm → `@remcp/dsh-plugin` → Settings → Trusted Publisher:

| Field | Value |
|---|---|
| Provider | GitHub Actions |
| Organization | `getremcp` |
| Repository | `dsh-plugin` |
| Workflow | `release.yml` |
| Environment | *(empty)* |
| Trust id | `fd81d366-8500-419d-96a1-0bb8742026d4` |

## Release steps

1. Choose the next semver version and update it in `package.json`.
2. Commit and push `main`:
   ```sh
   git commit -am "Release X.Y.Z"
   git push origin main
   ```
3. Create an annotated tag that matches the version exactly and push it:
   ```sh
   git tag -a vX.Y.Z -m "X.Y.Z"
   git push origin vX.Y.Z
   ```
4. `.github/workflows/release.yml` then:
   - fails if the tag (`vX.Y.Z`) does not match `package.json` `version`;
   - skips publishing when that version already exists on npm;
   - runs `npm test`;
   - publishes with `--provenance`.

Nothing else is required. The workflow attaches SLSA provenance and a registry signature.

## Verify a release

```sh
npm view @remcp/dsh-plugin version
npm view @remcp/dsh-plugin@X.Y.Z dist.attestations
```

The published tarball must contain `index.js`, `cordis.patch.yml`, `locale/en.json`, `locale/zh.json`, `docs/DETAIL.md`, `docs/preview.svg`, and `icon.png`.

## When a release fails

- Nothing is published and the version stays free. Fix the problem, delete the tag locally and on the remote (`git push origin :vX.Y.Z`), then tag the fixed commit again.
- Do not create a second tag for the same version.
- Manual `workflow_dispatch` runs are supported for recovery; the same tag/version and already-published guards apply.

## Manual publishing

Not used. If trusted publishing is ever unavailable, publish only as a deliberate emergency with an account that has 2FA, and revoke any token immediately afterwards.
