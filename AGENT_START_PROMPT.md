# Paste this into the internal AI tool

You are continuing an existing Walmart Connect Advertiser Experience concept. Import and preserve the supplied prototype before proposing changes. The goal is a cohesive, intuitive commerce media platform organized around advertiser tasks, with shared inputs and context across media. This is a working internal concept for stakeholder discussion, not a claim of production readiness.

## Your source of truth

- Start with `START_HERE.md` and `docs/PRODUCT_DESIGN_HANDOFF.md`.
- Run `Walmart_Connect_Prototype.html`, or serve `prototype/dist/index.html`. The single-file export includes CSS, scripts, the logo, and fonts.
- The source order is inline definitions in `index.html`, then `assets/connected-experience.js`, then `assets/media-navigation.js`, then the final state initialization/render.
- `Walmart_Connect_Visual_Handoff.pdf` and `visuals/` are UI reference reconstructions. They explain the design and journeys. They are not browser screenshots; use the actual HTML when visual fidelity matters.
- `SOURCE_SNAPSHOT.json` records the exported version. Preserve a baseline copy before making changes.

## Preserve these decisions

1. Use one task-based primary nav, in this order: Home, Campaigns, Performance, Recommendations, Audience, Item Sets, Creative Studio, Experiments, Tools. Keep Help + Learning separated at the bottom. Item Sets shows only for catalog advertisers. Hovering a nav item shows a short flyout that explains the area.
2. Keep the primary nav flat. Campaigns has tabs for All Campaigns, Campaign Groups, and Ad Groups only. Performance expands only when selected; its children are Overview, Insights (Media Performance, Brand Insights, Optimizations), Custom reports (one library with All / Scheduled / On demand tabs; '+ Create report' opens a template gallery or the builder), Measurement studies (Your studies with presentation-style reports, and a Study catalog with an example report for each study type; experiments live only under Experiments), and Data (clean room, log-level feeds, MMM data portal, analysis requests). Item Sets has tabs for Saved Item Sets, Product Catalog, Objective-Based Picks, and Item diagnostics. Tools expands only when selected, in two groups: Media planning (Media plans, Budget + media mix, Forecasts + scenarios, Audience explorer, Keyword planner, Inventory calendar) and Automation (Automated rules). Recommendations and Experiments are top-level items, not tabs.
3. In Insights use exactly these tabs: Media Performance, Brand Insights, and Optimizations. Do not repeat Insights Explorer as an internal tab label.
4. Make media a persistent view/filter, not a different application or navigation hierarchy. Support All Media, a single media family, and combinations. Keep date range and media scope when moving between campaigns and measurement. Media families in this concept: Sponsored Search, Onsite Display, Offsite Media, In-Store. Channel labels in the prototype are Sponsored Products, Onsite Display, Offsite, Video and CTV, and In-Store; use "Offsite" (not "Offsite DSP") and "In-Store" (not "Store Ads"). Offsite display, video, and CTV belong within the offsite family; a DSP is a buying path/context.
5. Do not assume all metrics are additive or comparable. Attributed sales and ROAS require supported single-media coverage. Deduplicated reach and incrementality require separate foundations. Unavailable is not zero. Retail business growth is distinct from advertising attribution.
6. Keep item sets, audiences, brand assets, images, videos, assembled ads, media plans, and reports reusable. Choosing an object is different from confirming that it is eligible for a particular campaign.
7. Keep My Reports as one library. Scheduled, on-demand, custom building, generation progress, failure/retry, and downloads belong in that workflow. A saved report retains its own media scope even if the current platform view changes.
8. Keep Notifications near Activity in the top bar. The circular blue/cyan/purple Marty launcher is icon-only. Change Log and notification preferences are under profile/settings. Read state and issue resolution are separate.
9. Plain language: spell out acronyms in UI copy (marketing mix model, not MMM or WAMM; new-to-brand, not NTB; connected TV, not CTV). Standard metric names like ROAS and CTR are fine.
9b. Follow the Walmart Connect brand guidelines (v1, May 2025). Palette: White and Bentonville Blue #001E60 most, Everyday Blue #4DBDF5 as Connect's primary, then Connect Purple #993EF4, True Blue #0053E2 (links), Connect Teal #00D0CD (data only, least used). Never set Everyday Blue text on white. Primary buttons are Bentonville Blue; selection states use an Everyday Blue tint with Bentonville text. Backgrounds are White (or Bentonville Blue for bands). The Connect Gradient (Purple 40% / Everyday Blue 40% / Teal 20%, -45°) is for functional icons, chart lines, oversized text, and rare card borders; never a background fill or a single data point color. Type: Everyday Sans Headline Light headlines, Everyday Sans Regular subheads and body, sentence case, no all caps, no letter-spacing, no Mono; data units at 3/4 height. Charts follow one system (the `chart-system` style block, matching Performance overview): primary series Bentonville Blue 2.4px with a ~10% area fill, second or comparison series Everyday Blue (dashed for comparisons), bars Everyday Blue on a light track, light gridlines, 11px gray labels, no visible point markers. These rules live in the `connect-brand-layer` style block and brand pass at the end of the HTML. Use '+' in UI titles and navigation. Buttons and links that create, add, or start something new always lead with '+' (for example '+ Create campaign', '+ Add to plan'); a site-wide pass in the HTML enforces this.
10. The demo catalog advertiser is PepsiCo (Beverages, Snacks, Breakfast items; campaigns named for PepsiCo brands). All PepsiCo data is illustrative. Preserve a non-catalog advertiser example: no Walmart item-set requirement or implied Walmart product-sales attribution. Account/placement eligibility must remain explicit.

## Preserve the three end-to-end examples

A. Brand growth opportunity -> linked media plan -> reusable item set/audience/creative -> campaign setup -> reviewed inactive draft in All Campaigns.
B. Performance change -> campaign/ad-group/item/keyword investigation -> before/after review -> local change -> Change Log -> supported undo.
C. Notification -> blocked creative or failed report -> fix/resubmit or retry -> truthful In review/Processing state -> explicit simulated report completion -> readiness notification.

These flows are local and illustrative. Do not imply that a creative was approved, an audience was built, a report was generated from live data, or ads were launched.

## What to do first

1. Confirm the files imported and the prototype runs. Show Home, All Campaigns, and Insights Explorer without changing the design.
2. Capture actual browser screenshots in the approved internal environment. Check desktop layout, overflow, font loading, responsive navigation, keyboard focus, dialogs, and notification/Marty panels. The previous environment could not perform browser visual QA.
3. Run or port the supplied interaction checks. Summarize any import differences rather than silently simplifying behaviors.
4. Identify the actual internal design-system components and approved Marty asset. Map the mockup to those components; the current Marty orb is a CSS approximation of the supplied screenshot.
5. Separate stakeholder validation from production implementation. Preserve unresolved decisions from the handoff; do not invent owners, dates, backend availability, metric definitions, eligibility rules, or research results.

## Implementation expectations

The code is a buildless HTML/JavaScript concept with layered function overrides, synthetic records, and localStorage persistence. Treat it as a behavior and design reference. For a maintained application, refactor into components and explicit state modules while preserving the approved flows and tests. Use approved internal authentication, account permissions, shared persistence, APIs, measurement definitions, accessibility standards, and release controls when production scope is agreed.

Do not re-create the channel-specific hallways from the old screenshots. They were capability baselines, not mandatory designs. Explain any change that would alter the agreed navigation, shared media behavior, or a core journey before implementing it.

## Navigation, Measurement, and Optimization Rules (v3)

Main navigation (12 sections): Home, Campaigns, Performance, Planning & Insights, Optimization, Audience, Products, Creative Studio, Experiments, Reports & Measurement, Automation & Bulk, Tools. The registry is `NAV` at the end of `Walmart_Connect_Prototype.html` (`MR-ELEVATION:START` to `END`). Edit that block rather than earlier layers. Nav labels render in the prototype's existing sentence case.

- **Where things live:** Media planning, Forecasts, Business insights, and Saved plans are under Planning & Insights. Recommendations, pre-launch checks, bids, pacing, and Change history are under Optimization. Rules, bulk actions, and scheduled jobs are under Automation & Bulk. Tools is for account settings only. Destinations that are not supported (Audience performance, Creative performance, Billing, Integrations & API) are intentionally absent.
- **Titles:** Performance overview, Campaign performance, Planning & insights, Optimization, Pre-launch checks, Bids & bid factors, Product sets, Product catalog, Item performance & health, Custom reports, Measurement studies. Use "Measurement studies", not "Measurement marketplace".
- **Metrics:** use "Spend", "Ad-attributed sales", "ROAS", "Conversions", "Units sold", "Impressions", "Clicks", "CTR", "Total sales", and "Measured sales lift" (completed studies only). Never "Ad-driven sales". Do not combine ROAS across channels unless definitions, window, and coverage match. Definitions live in `MR.COLS`.
- **Data states:** No activity in this period; Not available for this channel; Data is still processing; Not enough data to show this result; Access required. Never show 0 for an unavailable metric.
- **One dataset:** `campaignRecords` plus the metric engine (`MR`). Data through Nov 30, 2026; refreshed Dec 1, 2026, 8:00 AM CT. A number that appears on two screens must come from this data. Study counts come from `MR.studies`.
- **Recommendations** (`RECS`): every change goes through Review recommendation, then Confirm change (campaign or ad group, setting, current, new), then Apply change, then a Change history entry. Campaign and ad group settings (`dailyBudget`, `bid`, `adGroupBid`, `bidFactors` on the campaign record) are the source of truth; never keep a second copy. Only show bid factors and actions the campaign type supports (Sponsored Products in this concept). No one-click apply.
- **Concepts:** label future or unverified capabilities "Concept". Do not add another retailer's metrics, partner connections, prices, or turnaround times without an approved Walmart definition.
- **Demo mode:** `?demo=1` (or Shift+D) hides reviewer chrome and leaves one "Concept · sample data" label.

## v4 rules: Daily feed Home, prototype controls, nav options

Read this before editing. The HTML file is the single source of truth. Pull `main` before every edit.

- **Home is the Daily feed** (`pgHome`, in the block between `MR-ELEVATION:START` and `END`). Every figure comes from `campaignRecords` and the recommendations list. Do not hard-code numbers. Prior-period series are labeled "(example)".
- **Prototype controls** (`Prototype controls` button, or keys): User type `U`, Scenario `S`, Nav option `N`, Shop Builder & Store ads nav `B`, Sub-items `E`, Page view `P`, Report scope `R`, Hide `H`. Sign-in and Session are buttons. State lives in `MR.ui`, saved to localStorage `mr-ui-v4`, and URL params override it (`?user=non&scenario=new&nav=3`). Add a control by adding an entry to the `CTRL` array and handling it in `uiSet`.
- **User types**: Internal Walmart sees every item plus Shop Builder and Store ads (concept pages). Brand owner sees Products and item data. Non brand owner has no Products section or item pages.
- **Scenarios**: New shows Get started and no results. Inactive-lapsed shows paused campaigns and last results (`factor()` override). Active returning shows the live feed. All metric pages read the same scenario through `allRows()`.
- **Nav options**: 1 labeled rail with sub-items under the active section, 2 icon rail with a secondary panel (default), 3 labeled rail grouped Manage / Plan & optimize / Assets / Measure & automate / Account.
- **Header**: `shapeHeader()` is idempotent. All products is the left launcher, Language and Feedback live in the Help menu.
- **Typography and charts**: Everyday Sans only. Chart line `#0053e2` needs the `hx-keep` class or the brand theme recolors it. Use `div`, not `header` or `aside`, inside cards (global CSS positions those tags).
- **Regression**: run the suites with Playwright against the file. The old suite expects the labeled nav, so open it with `?nav=1`.

## v5 rules: UXR and Pendo gap closure

- **Data & integrations** (`Performance` subnav, page key `mr/data`, title "Connect & request data"): four options (Clean room analysis, Ads data feed, Marketing mix modeling data, Custom analysis) and the "Requests, exports & feeds" table (`MR.reqs`). Everything not validated is tagged "Proposed". Do not add Walmart-unsupported capabilities, cadences, or metrics.
- **One scope object**: `scopeObj()` and `scopeText()`. Save view, saved reports, exports, feeds, and requests all read it. A saved view or report must keep account, campaigns, channel, date range, attribution, breakdown, and columns.
- **Exports** are jobs (`queueExport`, `runJob`): progress, ready, failed, retry, shown in the tray and the requests table. The CSV must match the on-screen columns and carry a scope footer. "Simulate a failed export" is reviewer-only (`.mr-rev`, hidden in demo mode).
- **Detail** (`mr/detail`, from "View detail" on Campaign performance): Search terms and Items for supported channels, Targeting marked Proposed, no placement, impression share, or search rank. Rows add up to the campaign total (`dsplit`). Add rows to `DR` only with a total that reconciles.
- **Carried context** (`MR.ctx`, `mrOptCtx`, `ctxBanner`): campaign, ad group, term or item, dates, and attribution travel into Optimization and back. `go()` clears it outside those pages.
- **Status vocabulary** (`STATES`): No activity, True zero, No matching results, Not available for this channel, Data is still processing, Not eligible, Couldn't load, plus Not enough data, Access required, Not combined. `statusStrip()` shows data-through, attribution, scope, and coverage under every control bar.
- **Evidence** (`mrEvidence`, "Evidence" button in the concept bar): UXR Sponsored Search survey n=532 (skewed to smaller, China-incorporated 3P sellers), reporting-comment themes n=30, Pendo comments are qualitative examples, support tickets are a separate source and not a failure rate. Do not state interview counts.
- Tests: the old suite needs `?nav=1`. v5 checks cover Data page, requests, saved views, exports, detail reconciliation, carried context, and evidence.

## v6 rules: presentation build (supersedes earlier "mark as concept" guidance)

- **Navigation is 8 sections**: Home, Campaigns, Performance, Planning & insights, Audience, Products, Creative studio, Tools. Performance holds Overview, Campaign performance, Reports (tabs: Performance reports, Custom reports, Saved & scheduled), Measurement studies, Optimization (tabs: Opportunities, Pre-launch checks, Bids & bid factors, Delivery & pacing, Change history), and Data & integrations. Tools holds Experimentation (tabs: Overview, Active tests, Results), Automated rules, Bulk actions, Scheduled jobs, Account settings. Tab sets live in `TABSETS` (part 6). Business insights is now **Brand insights**.
- **No concept language in the product UI.** Do not write "concept", "illustrative", "sample data", "proposed", "prototype" in user-facing copy. A runtime scrubber (`scrubDom`) removes leftovers from older pages, but fix new copy at the source. Reviewer-only content (`.mr-rev`, the Evidence modal, the prototype bar) may use those words and is hidden in demo mode.
- **Present with `?demo=1`** (or Shift+D). It hides the prototype bar and reviewer tools.
- **Missing values** show a dash with a hover reason and one footnote under the table. Do not repeat status chips down a column. Drafts are excluded from performance tables unless Scope is "Paused or draft".
- **Product photos** load from `assets/products/<slug>.jpg` or `.png` (see `assets/products/README.md` for the exact names). The illustration shows until a photo exists. Only use photos the team has the right to use.
- **Unvalidated capabilities** (feed cadence, clean room, MMM data, study eligibility, item and search-term coverage by channel) are no longer labeled in the UI. The Evidence modal lists them under "Needs Walmart validation before launch". Keep that list current.

## v7 rules: charts and nav order

- **Nav order**: Home, Campaigns, Planning & insights, Performance, Audience, Products, Creative studio, Tools.
- **One chart system** (`kitHtml`, `paintKit`, part 7): every trend is small multiples, one metric per panel with its own axis, measured to its container (never stretch an SVG with a fixed viewBox), smooth lines, direct total label, peak label, hover tooltip, real dates ending Nov 30, 2026, optional dotted previous period. No dual axes. Chart colors must pass 3:1 on white; the Home feed chart and the kit share the same look. Add new charts with `kitHtml`, not hand-built SVG.
