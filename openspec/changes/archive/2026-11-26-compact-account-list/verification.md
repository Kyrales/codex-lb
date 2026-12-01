# Verification

Browser fixture: twelve populated accounts, both quota windows, subscription dates and seller links, viewport 1440×900 CSS pixels.

- Before: row height 172.5 px, scroll area 459.5 px; two complete rows visible.
- After: normal row 97.75 px; urgent bold labels can wrap warmup information, resulting in 112.75 px rows. Scroll area 556 px; five complete rows visible in the mixed fixture.
- Explanatory status note is inside the scroll area after accounts. Add action stays outside it.
- 320 and 390 px widths have no horizontal document overflow. Seller anchors remain outside selection buttons.
- Real browser sort selector exposes ascending and descending subscription-days choices. Ascending places the 30.11.2026 accounts first.
- Urgent label measured as font-weight 700, red text and 10%-opacity red background. Example: `Until 30.11.2026 · 4 days left`.
- Independent reviewer found a lost warmup-click selection path. Fixed by forwarding non-interactive row clicks to existing selection, retaining native button keyboard handling and independent links. Added observed RED→GREEN regression and accessible description check.

Evidence is in `evidence/`. Browser uses synthetic API responses; unrelated mocked health/trend requests can report errors. No production changes, commit or push performed for this adjustment.

Final checks: 185 frontend tests in 21 files passed, TypeScript build check passed, full frontend ESLint passed, Vite production build passed (existing large-chunk warning), strict OpenSpec change validation and git diff whitespace check passed.
