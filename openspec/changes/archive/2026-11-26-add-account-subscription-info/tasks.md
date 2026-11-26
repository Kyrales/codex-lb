# Account Subscription Information Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Add the approved informational subscription date and seller cabinet shortcut per account.

**Architecture:** Extend the existing account model and Accounts API with two nullable fields and one atomic PUT operation. Reuse existing UI dialogs, permission checks, TanStack mutations and i18n; share subscription presentation between the list and detail.

**Tech Stack:** Python, SQLAlchemy/Alembic, FastAPI/Pydantic; React/TypeScript, Zod, date-fns, Vitest.

**Spec:** `design.md`, `specs/account-subscription-info/spec.md` in this change folder. Approved mockup: `../work/account-subscription-visible-link.html` relative to fork root.

## Global Constraints

- Informational fields only; no effect on routing, account status, quota or authentication.
- Date-only value displayed as DD.MM.YYYY regardless of locale/general preferences, inclusive end date, browser-local calendar days, HTTP/HTTPS URLs only.
- One Subscription editor; external-link icon immediately beside the term in list and detail.
- Preserve existing warmup information and native keyboard accessibility.
- No new dependencies. No branches, commits, push or deployment without explicit user request, per `.agents/conventions/git-workflow.md`.
- OpenSpec remains the source of truth; this file is the implementation plan and task tracker.
- Keep the fork patch additive: no routing/token/identity algorithm changes, no separate metadata service/database, no extra read round trip or N+1 reads. Separate UI components own the new behavior.
- Seller URL visibility to guests/viewers is explicitly authorized by the user; preserve existing masking of other account fields and existing write permissions.
- Integrate future upstream releases into fork builds; retain deployed fork migrations unchanged and add a merge revision when needed. Do not promise stock upstream image compatibility with the fork database.

## Review Focus

- A seller link must not be nested inside the list row's existing button; keyboard selection and independent link activation must both work (Task 2).
- A date without a URL and URL without a date must work independently (Tasks 1–2).
- In-flight saves must not close or overwrite the editor of a newly selected account (Task 2).
- Daylight saving and browser-local midnight must not change the stored date or miscount days (Task 2).
- Refresh, same-account reimport and pending deletion must preserve established persistence semantics (Task 1).

## Task 1: Persist and expose subscription metadata

**Files:** modify `app/db/models.py`, `app/modules/accounts/{schemas,mappers,repository,service,api}.py`; create `app/db/alembic/versions/20261126_000000_add_account_subscription_info.py`, `tests/integration/test_account_subscription_info.py`; extend `tests/integration/test_migrations.py`.

**Interfaces:** model `subscription_expires_on: date | None`, `seller_url: str | None`; JSON `subscriptionExpiresOn: YYYY-MM-DD | null`, `sellerUrl: string | null`. `PUT /api/accounts/{account_id}/subscription` accepts both required nullable fields and returns them with `accountId`. `AccountsRepository.update_subscription_info(account_id: str, subscription_expires_on: date | None, seller_url: str | None) -> bool`; `AccountsService.set_subscription_info` has the same signature and result.

- [x] Write API tests: save `2026-12-15` and `https://example.com/seller/1`, read both through GET, update/clear each independently, verify another account is unchanged. Assert invalid date and URL requests leave both saved values intact; whitespace-only URL clears it and valid surrounding whitespace is trimmed. Check missing/pending-deletion accounts return established not-found envelopes; unauthorized writers are rejected.
- [x] Run `uv run pytest tests/integration/test_account_subscription_info.py -q`; confirm failure due to the missing feature.
- [x] Add nullable SQL DATE and text columns. Determine the actual Alembic head using the project's `app.db.migrate._build_alembic_config` and Alembic ScriptDirectory, not an unconfigured `alembic heads`. Fetch and inspect fork `origin/main` and the intended release ref of `upstream` (Soju06) separately; set `down_revision` to the intended current parent. Keep this change on the current branch unless the user explicitly requests a branch.
- [x] Add request/response schemas with strict date-only validation, trim URL, reject non-HTTP/HTTPS or missing hosts; perform one update under existing writer/commit and pending-deletion rules. Require `Permission.ACCOUNTS_WRITE`. Return both fields in account summaries. Reuse alias endpoint error handling.
- [x] Add refresh and same-account reimport tests proving manual metadata survives. Confirm existing import/update assignments leave the new fields intact; change those paths only if needed. Add migration upgrade/downgrade/upgrade coverage for old rows defaulting to NULL and unchanged existing credentials.
- [x] Pin canonical-wins consolidation: canonical manual fields stay unchanged, deleted duplicates' fields are not combined; import-without-overwrite yielding a new local ID starts with NULL fields. Preserve current identity reconciliation rather than adding new conflict rules. Assert guest/viewer reads include the seller URL as explicitly authorized while existing identity fields remain masked; writes still require ACCOUNTS_WRITE.
- [x] Run the focused API/migration tests and `uv run python scripts/check_migration_topology.py`; expect passing tests and a single valid migration head. Report any Windows-only runner limitation explicitly.

## Task 2: Implement editor and adjacent seller shortcut

**Files:** modify `frontend/src/features/accounts/{schemas,api}.ts`, `hooks/use-accounts.ts`, `components/{accounts-page,account-detail,account-list-item}.tsx`, and existing tests; create `components/account-subscription-info.tsx`, `components/account-subscription-dialog.tsx` with matching test files; add labels to `frontend/src/i18n/locales/{en,ko,zh-CN}.json` and adjust mocks only where necessary.

**Interfaces:** `AccountSubscriptionInfoRequest` has `subscriptionExpiresOn: string | null` and `sellerUrl: string | null`; `setAccountSubscriptionInfo(accountId: string, payload: AccountSubscriptionInfoRequest)` uses the Task 1 PUT route. Expose `subscriptionInfoMutation` from `useAccounts`; pass `onSetSubscriptionInfo(accountId, payload): Promise<unknown>` to the detail/editor. `AccountSubscriptionInfo({expiresOn, sellerUrl})` renders the shared metadata area.

- [x] Add failing user-facing tests for future date (26 November → 15 December = 19 days), last day, expired and empty date, URL-only metadata, icon immediately beside the date, `target="_blank"` and `rel="noopener noreferrer"`, link activation leaving list selection unchanged.
- [x] Run targeted Vitest tests and confirm the new cases fail.
- [x] Extend Zod schemas/API/mutation using the existing alias mutation pattern. Invalidate Accounts reads after save; include mutation state in the page's existing busy/error handling.
- [x] Render a single Subscription action and dialog using existing UI components and native date/URL inputs. The save sends both fields atomically. Cancel discards edits; failure retains draft and shows the error. Respect read-only access. Reset drafts on account changes and prevent late completion for one account affecting another.
- [x] Use `differenceInCalendarDays` and local date-component parsing, never `new Date(YYYY-MM-DD)` for display. Use fixed `dd.MM.yyyy` format as the user requested, with existing i18n/pluralization for labels. Refresh at local day boundary and on page visibility return; clean up listeners/timers.
- [x] Reuse shared metadata presentation under existing quotas/warmup and in the selected panel. Use a neutral container, retain the existing native selection button and add a sibling real external anchor, with an accessible label. Do not replace the button with a parent role=button containing the anchor. Preserve selection hit area and focus ring; test Tab/Enter/Space selection and independent link activation. Keep the ↗ icon visibly identifiable and the clickable target usable on narrow screens.
- [x] Add dialog tests for independent clears, invalid URL, cancel, failed save, read-only access and account switch during save; add calendar-boundary/DST and midnight/visibility tests. Run focused Vitest tests and `bun run typecheck` from `frontend`; expect passing results.

## Task 3: Verify integration and synchronize specifications

**Files:** `frontend/src/__integration__/accounts-flow.test.tsx`, the feature's OpenSpec artifacts, `openspec/specs/account-subscription-info/{spec,context}.md`, screenshot evidence under this change folder.

- [x] Extend the Accounts integration flow: select account → edit both fields → save → observe updated term and correct link; reload account data and verify persistence. Check empty and failed-save states.
- [x] Run relevant backend account/mappers/repository tests, focused frontend component/integration tests, `bun run lint`, `bun run typecheck` and `bun run build`; run `uv run ruff check` / `uv run ruff format --check` for touched Python files and repository migration topology checks. Do not broaden repeatedly after checks pass.
- [x] Inspect desktop and 320–390 px layouts in a browser without Computer Use; capture before/after evidence. Verify actual visible icon, edit interactions and the new-tab target. Use an isolated test database, not live account credentials.
- [x] Check migration topology against fork origin/main and the chosen upstream release ref separately with `scripts/check_migration_topology.py --base-ref <ref>`. Document checked SHAs. For future upstream integration, retain deployed migrations unchanged and add a new merge revision if two released histories share a parent; never reparent an already applied revision.
- [x] Verify migration from a copy/test snapshot of the previous fork schema to the new fork schema, with account/token/identity/quota fixtures unchanged and new metadata preserved where present. Exercise downgrade only via Alembic configured by the project on an isolated test database; codex-lb-db has no downgrade subcommand. Document backup/restore rollback and that plain upstream images do not know fork revisions.
- [x] Validate OpenSpec with `openspec validate --specs` and `openspec validate add-account-subscription-info --strict`. Synchronize normative requirements and stable context; archive only after verification succeeds.
- [x] Review the resulting diff against the approved design and tests. Report local validation results and any unverified runtime/migration scenarios; do not claim deployment or commit.
