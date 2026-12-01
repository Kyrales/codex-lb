## ADDED Requirements

### Requirement: Highlight subscriptions with at most five days remaining
The complete subscription term label SHALL be bold red in both the account list and selected-account panel when the remaining calendar days are between zero and five inclusive. Labels with six or more remaining days SHALL retain their normal presentation.

#### Scenario: Inclusive urgency threshold
- **GIVEN** today is 26.11.2026
- **WHEN** a subscription expires on 30.11.2026 or 01.12.2026
- **THEN** its entire date and remaining-days label is bold red
- **AND** a subscription expiring on 02.12.2026 is not emphasized

### Requirement: Compact account list preserves readable metadata
The Accounts list SHALL group subscription date and seller shortcut with the warmup metadata, reduce per-row whitespace, and place the explanatory status note after accounts inside the scroll region. Existing selection, quota windows and keyboard link behavior MUST be preserved. The selected-account detail SHALL retain its larger link control.

#### Scenario: More accounts fit on the same screen
- **GIVEN** a 1440 by 900 CSS-pixel viewport with twelve accounts carrying both quota windows, subscription dates and seller URLs
- **WHEN** the operator views the Accounts list
- **THEN** at least five complete rows fit before the footer without scrolling
- **AND** the date remains DD.MM.YYYY and the seller shortcut stays adjacent to it

### Requirement: Sort by remaining subscription days
The account sort selector SHALL offer ascending and descending subscription-days ordering. Undated accounts SHALL remain last in both directions. Ascending ordering SHALL place expired dates before future dates. Sorting MUST preserve the input array and MUST NOT change account routing or selection.

#### Scenario: Subscription sort directions
- **GIVEN** dated accounts with expiry dates 2026-11-30 and 2026-12-24, and an undated account
- **WHEN** ascending subscription sorting is selected
- **THEN** 2026-11-30 precedes 2026-12-24 and the undated account is last
- **AND** descending sorting reverses the dated accounts while retaining the undated account last
