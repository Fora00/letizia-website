#!/usr/bin/env bash
# Same gates as .github/workflows/deploy.yml, run before every commit:
# vendor check -> astro check -> build -> pa11y (WCAG AA, light + dark).
# Skip in an emergency with: git commit --no-verify
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

# Nothing that affects the built site is staged -> nothing to check.
if ! git diff --cached --name-only | grep -qE '^(site/|vendor/|package\.json|pnpm-(lock|workspace)\.yaml)'; then
  exit 0
fi

echo "pre-commit: vendor check";  pnpm vendor:check
echo "pre-commit: astro check";   pnpm check
echo "pre-commit: build";         pnpm build --silent
pnpm a11y
