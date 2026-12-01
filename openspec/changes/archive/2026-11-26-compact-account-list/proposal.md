## Why
The subscription footer adds too much vertical space and the fixed list height plus pinned explanatory text leave only about three account rows visible.

## What Changes
- Tighten account row spacing and group subscription metadata with warmup labels.
- Use a small seller shortcut in the list while retaining an accessible link.
- Give the scroll region more viewport height and place explanatory text after the accounts inside it.
- Add ascending/descending subscription-days sorting with unknown dates last.
- Preserve account selection, quotas, metadata, keyboard behavior and subscription editing.

## Capabilities
### Modified Capabilities
- `account-subscription-info`: compact presentation in the Accounts list.

## Impact
Accounts UI only. No API, database, routing or dependency changes.
