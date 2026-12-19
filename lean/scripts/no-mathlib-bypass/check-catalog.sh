#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
lake env lean scripts/no-mathlib-bypass/ValidateNames.lean
node scripts/no-mathlib-bypass/ValidateCatalog.ts
