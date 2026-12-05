# Manual regression checklist

Open `index.html` in a current browser. No installation or external service is required. Reset the search, category and time controls before each independent case.

| Scenario | Expected result with the current six sample recipes |
| --- | --- |
| Initial load; all categories, no time limit | 6 cards; count matches |
| Search `گوجه` | 2 cards: املت گوجه and سالاد شیرازی |
| Search `  گوجه  ` | Same 2 cards (surrounding spaces ignored) |
| Search `خیار` | 2 cards: سالاد شیرازی and ماست و خیار |
| Category `صبحانه` | 2 cards: املت گوجه and پنکیک ساده |
| Maximum time 20 minutes | 3 cards: املت گوجه, سالاد شیرازی and ماست و خیار |
| Category `صبحانه` + maximum 20 minutes | 1 card: املت گوجه |
| Category `غذای اصلی` + maximum 20 minutes | 0 cards and the empty-state message |
| Search `<script>` | 0 cards; input remains text, no markup executes |
| Clear all filters after an empty result | 6 cards and no stale empty-state message |

## Accessibility and layout

- Use only the keyboard to focus search and both selects; results update without a page reload.
- Check the result count is announced by a screen reader when changing filters (`role=status`, `aria-live=polite`).
- Check at a 320 CSS-pixel viewport and a desktop viewport; inspect text wrapping and horizontal scrolling.
- Verify the page is right-to-left and that ingredients and preparation steps remain readable.
- Inspect the browser console for unexpected errors.

Record the browser, viewport, case, actual result and reproduction steps when reporting a failure. These are expected results derived from the current source, not a record of executed browser tests. Update the counts if the sample data changes.


## Automated search checks

Run `node --test tests/search.test.cjs` with Node.js 20 or newer. The test uses a minimal DOM stub to exercise search, Arabic/Persian keyboard variants, spacing and combined filters without installing dependencies. Real browser and screen-reader checks above remain manual.
