## Why

Operators need a manual reminder of each account's subscription end date and a shortcut to its seller cabinet. Existing quota and token expiry displays do not describe the purchased subscription term.

## What Changes

- Store optional subscription end date and seller cabinet URL per local account.
- Edit both fields through one Subscription action.
- Display the end date and calendar days remaining in Accounts, with a seller-link icon immediately beside the term.
- Keep the metadata informational and preserve it during token refresh and same-account reimport.

## Capabilities

### New Capabilities
- `account-subscription-info`: manual subscription metadata and its Accounts presentation.

### Modified Capabilities
None.

## Impact

Account database schema/migration, Accounts API, React Accounts list and detail, localized labels, focused integration and frontend tests. No new dependencies or routing changes.
