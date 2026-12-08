# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Deploy

```bash
clasp push          # Push all files in apps-script/ to the linked script
```

After every `clasp push`, create a **new deployment** in the Apps Script editor (Deploy → Manage deployments → New version). The web app serves the last published deployment, not the HEAD of the script. Users will not see changes until a new version is deployed.

There is no build step, no test runner, and no package manager. All files in `apps-script/` are uploaded as-is.

To authenticate: `clasp login` (one-time, opens browser OAuth flow).

## Architecture

**Stack:** Google Apps Script V8 — no npm, no bundler, no framework. The entry point is `doGet()` in `Code.gs`, which renders `index.html` as an HtmlService template and serves it as an IFRAME-sandboxed web app.

**Server → Client data injection** happens at render time in `doGet()`. Template variables (set as `tmpl.foo = ...`) are embedded into `index.html` via `<?= foo ?>` (auto-escaped) or `<?!= foo ?>` (raw, used for JSON). These become `window.*` globals on the client:

```javascript
// Code.gs doGet():
tmpl.calendarData = JSON.stringify(getCalendarData()).replace(/<\/script/gi, '<\\/script');

// index.html:
<script>window.CALENDAR_DATA = <?!= calendarData ?>;</script>
```

Always escape `</script>` in JSON strings before injection — use the `.replace(/<\/script/gi, '<\\/script')` pattern already established in `doGet()`.

**Client → Server RPC** uses `google.script.run`:

```javascript
google.script.run
  .withSuccessHandler(fn)
  .withFailureHandler(fn)
  .myServerFunction(arg);
```

All calls are async. Never block the UI waiting for them. Keep failure handlers silent or non-intrusive.

**Tab/section navigation** (all in `client.html`):
- `#tabData` div holds hidden `<i data-section="X" data-tab="Y" data-label="Z">` elements — this is the tab registry.
- `openSection(key)` reads those elements, builds nav buttons dynamically in `#navRow`, hides `#greeter`, shows `#portal`.
- `showTab(tab)` hides all `.tabview` divs, shows `#view-{tab}`.
- `observeTab(id, fn)` defers initialization until a tab's hidden attribute is removed — use this inside every tab IIFE to lazy-load expensive work.

**IIFE pattern** — every tab's JS is a self-contained IIFE appended to `client.html`. Private state stays inside. Public hooks go on `window.*`. Each IIFE calls `observeTab('view-{tab}', fn)` to wire up its logic.

## Sheet & Data Architecture

**Script Properties** hold all sheet IDs (never hardcoded in `Code.gs` except `EPB_HUB_SHEET_ID`):

| Property | Purpose |
|---|---|
| `TEAM_SHEET_ID` | Primary data: Team Calendar, Accountability Matrix, any new tabs |
| `FORM_RESPONSE_SHEET_ID` | Google Form response sheet |
| `BR_QUERIES_SHEET_ID` | Pipeline/BR queries dashboard |
| `EPB_HUB_SHEET_ID` | Hardcoded — admin access list (`Admin - Access` tab, column A) |

**Standard caching pattern** — always check cache first, write on miss, use `'acct_matrix_v1'`-style versioned keys so stale cache is avoided after schema changes:

```javascript
function getFooData() {
  var cache = CacheService.getScriptCache();
  try { var hit = cache.get('foo_v1'); if (hit) return JSON.parse(hit); } catch(e) {}
  // ... fetch from sheet ...
  try { cache.put('foo_v1', JSON.stringify(result), 900); } catch(e) {}
  return result;
}
```

**Defensive header detection** — never hardcode column indices. Map headers by name:

```javascript
var hdrs = rows[0].map(function(h) { return String(h).trim().toLowerCase(); });
var iName = hdrs.indexOf('employee name');
```

**New sheet tabs** — always add to `TEAM_SHEET_ID`. Format with `setBackground('#4b286d')` / `setFontColor('#ffffff')` / `setFontWeight('bold')` on row 1 and call `setFrozenRows(1)`. Provide a one-time `seedXxx()` setup function that runs from the Apps Script editor.

## Admin Gating

`_isAdminUser()` reads column A of the `Admin - Access` tab in `EPB_HUB_SHEET_ID`. It returns `false` on any error (fail-safe). The result is injected as `window.IS_ADMIN` at page load. Gate admin server functions both server-side (call `_isAdminUser()` at top of function) and client-side (`if (!window.IS_ADMIN) return`).

## CSS & Design Tokens

All CSS lives in `styles.html`, included via `<?!= include('styles') ?>`. Design tokens in `:root`:

```
--purple: #4B286D   --purple-d: #38205A   --purple-l: #63398B
--ink: #2A1A3E      --tint: #F6F2FA       --tint2: #F0EAF7
--green: #66CC00    --lime: #8FDD3D       --line: #E8E6EC
```

Reusable component classes: `.gt-wrap`/`.gt` (tables), `.swap-bar`/`.swap-b` (filter pills), `.pbadge`/`.pbadge.info` (badges), `.btn-primary`/`.btn-ghost` (buttons), `.modal-overlay`/`.modal-box` (modals), `.epb-toast`/`#epbToast` (toast — call `window._epbToast('msg')`).

Z-index scale: nav = 60, toast = 300, map controls = 1000, floating chat pill = 1250, floating chat panel = 1300, modal = 1200.

## Meeting Pages

Meeting pages (`meeting-*.html`) are served via `?meeting=november-2026` parameter in `doGet()` — completely separate from the main portal. They are self-contained (inline styles, no dependency on `styles.html` or `client.html`). The current meeting (`MEETINGS[0]`) is access-controlled by the `NOVEMBER_2026_RELEASED` Script Property.

## Key One-Time Setup Functions (run from Apps Script editor)

| Function | Purpose |
|---|---|
| `setupTeamSheet()` | Creates the primary Google Sheet and sets `TEAM_SHEET_ID` |
| `createTeamInputForm()` | Creates the Google Form for baseball cards |
| `syncTeamData()` | Reads form responses → updates `TEAM_CARD_DATA` / `PET_CARD_DATA` Script Properties |
| `syncTeamCalendar()` | Syncs Derek's Google Calendar events into the Team Calendar tab |
| `seedAccountabilityMatrix()` | Creates and populates the Accountability Matrix tab |
