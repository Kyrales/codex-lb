# Manual account subscription information

Operators use the manually entered subscription end date to estimate remaining purchased use and the seller cabinet URL to reach the seller quickly. These are optional local account metadata, independent of upstream plan and token expiry. The normative behavior is in [spec.md](spec.md).

One Subscription editor handles both values. The date is shown as DD.MM.YYYY; on 26 November 2026, an end date of 15 December reads `Until 15.12.2026 · 19 days left`. The seller shortcut sits immediately beside the term. The user explicitly authorized seller URL visibility to guests and viewers; existing identity masking and write permissions remain unchanged.

Two nullable account columns and one narrow save operation minimize fork integration points. No routing, identity, token or warmup algorithms change. The UI uses separate presentation/editor components; list links are siblings of the native selection button. Errors retain the draft; shared pending state prevents overlapping edits across account switches.

## Fork upgrades and rollback

Integrate upstream releases into the fork and retain already applied fork revisions unchanged. If upstream and fork introduce separate descendants of a released parent, add an Alembic merge revision and validate one resulting head. Test the upgrade on a backup/copy of the previous fork database and confirm manual metadata and credentials survive. A stock upstream image does not know the fork's revision; replacing the fork image with it on the modified database is not a supported update procedure. Rollback uses the matching fork build and database backup.

Initial verification used SQLite migration round trips, API/UI regressions and a real browser with synthetic data at desktop and mobile widths. PostgreSQL execution and production rollout require environment-specific validation.
