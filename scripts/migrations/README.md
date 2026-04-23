# Migration Notes

Use Prisma migrations via:

- `pnpm db:generate`
- `pnpm db:migrate`

Rules:

- Never introduce breaking schema changes without explicit migration notes.
- For destructive changes, stage as:
  1. additive migration
  2. backfill script
  3. cleanup migration
- Keep event and payment tables backward-compatible for webhook replay safety.
