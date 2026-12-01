# Compact account list

Small presentation adjustment requested after deployment. Retain the existing native selection button and sibling external link; reduce typography/spacing only in list rows. A compact prop on the shared subscription component keeps the selected-account detail unchanged. Group subscription and warmup information in one wrapping footer, rather than a separate tall row. Move the explanatory note into the scroll region so it no longer consumes permanently pinned space. Raise the list height cap slightly while retaining room for the application footer.

## Approaches

1. Chosen: tighten the existing list, preserve its controls and metadata. Directly addresses the supplied screenshot with a small fork diff.
2. A separate table/density preference would add new interaction and maintenance for the same request; not needed.

Subscription sorting reuses the existing numeric comparator and direction handling. Ordering ISO date-only expiry values is equivalent to ordering remaining days because today is common to all accounts; it avoids timezone-dependent day arithmetic or a new timer. Unknown dates sort last in either direction. Existing tie-breakers remain.

At 0–5 days remaining inclusive, emphasize the complete date/remaining-days label with bold red text and a faint red background in both list and detail. At 6 or more days retain normal styling. Existing expired-state copy stays unchanged.

No database, API, runtime routing or dependency changes. Work remains on feature/account-subscription-info. Server deployment and Git publication are separate from this local UI adjustment.
