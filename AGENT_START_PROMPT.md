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
2. Keep the primary nav flat. Campaigns has tabs for All Campaigns, Campaign Groups, and Ad Groups only. Performance expands only when selected; its children are Overview, Insights, Custom reports (report builder + library), and Measurement marketplace. Item Sets has tabs for Saved Item Sets, Product Catalog, Objective-Based Picks, and Item diagnostics. Tools expands only when selected, in two groups: Media planning (Media plans, Budget + media mix, Forecasts + scenarios, Audience explorer, Keyword planner, Inventory calendar) and Automation (Automated rules). Recommendations and Experiments are top-level items, not tabs.
3. The Insights Explorer route is now titled "Campaign performance" (the nav label matches). Its two tabs are "Advertising performance" and "Business & brand context". Do not repeat the page title as a tab label.
4. Make media a persistent view/filter, not a different application or navigation hierarchy. Support All Media, a single media family, and combinations. Keep date range and channel selection when moving between campaigns and measurement. Media families in this concept: Sponsored Search, Onsite Display, Offsite Media, In-Store. Channel labels in the prototype are Sponsored Products, Onsite Display, Offsite, Video and CTV, and In-Store; use "Offsite" (not "Offsite DSP") and "In-Store" (not "Store Ads"). Offsite display, video, and CTV belong within the offsite family; a DSP is a buying path/context.
5. Do not assume all metrics are additive or comparable. Attributed sales and ROAS require supported single-media coverage. Deduplicated reach and incrementality require separate foundations. Unavailable is not zero. Retail business growth is distinct from advertising attribution.
6. Keep item sets, audiences, brand assets, images, videos, assembled ads, media plans, and reports reusable. Choosing an object is different from confirming that it is eligible for a particular campaign.
7. Keep My Reports as one library. Scheduled, on-demand, custom building, generation progress, failure/retry, and downloads belong in that workflow. A saved report retains its own channel, date range, and attribution window even if the current platform view changes.
8. Keep Notifications near Activity in the top bar. The circular blue/cyan/purple Marty launcher is icon-only. Change Log and notification preferences are under profile/settings. Read state and issue resolution are separate.
9. Follow the Walmart Connect brand guidelines (v1, May 2025). Palette: White and Bentonville Blue #001E60 most, Everyday Blue #4DBDF5 as Connect's primary, then Connect Purple #993EF4, True Blue #0053E2 (links), Connect Teal #00D0CD (data only, least used). Never set Everyday Blue text on white. Primary buttons are Bentonville Blue; selection states use an Everyday Blue tint with Bentonville text. Backgrounds are White (or Bentonville Blue for bands). The Connect Gradient (Purple 40% / Everyday Blue 40% / Teal 20%, -45°) is for functional icons, chart lines, oversized text, and rare card borders; never a background fill or a single data point color. Type: Everyday Sans Headline Light headlines, Everyday Sans Regular subheads and body, sentence case, no all caps, no letter-spacing, no Mono; data units at 3/4 height. These rules live in the `connect-brand-layer` style block and brand pass at the end of the HTML. Use '+' in UI titles and navigation.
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

## Measurement + Reporting Rules (v2)

These rules govern Performance overview, Campaign performance, Custom reports, and the Measurement marketplace. They live in one block at the end of `Walmart_Connect_Prototype.html` (`MR-ELEVATION:START` to `END`). Edit that block rather than earlier layers, so the screens stay consistent.

1. **Three kinds of information stay distinct and are labeled:** advertising delivery, ad-attributed results, and broader business or measured-incrementality results. Use "Ad-attributed sales" (never "Ad-driven sales"), "Total sales" for business context, and "Measured sales lift" or "Estimated incremental sales" only for study results.
2. **Campaign-level first.** The default view is a table: Campaign, Channel, Status, Spend, Ad-attributed sales, ROAS, Conversions, Units sold, Impressions, Clicks, CTR. Columns and saved views persist when the date range changes.
3. **Use "Channel," not "Media Scope."** One metric registry (`MR.COLS`) defines every label and definition; reports reuse it.
4. **Missing values have six explicit states:** No activity, Not available (for this channel), Processing, Suppressed, Access needed, Not combined. Never show "0" for an unavailable metric. Do not combine ROAS across channels unless definitions, windows, and coverage are comparable.
5. **One sample dataset** (`campaignRecords` plus the derived metrics in the MR block). Data through Nov 30, 2026; refreshed Dec 1, 2026, 8:00 AM CT. Study counts come from `MR.studies`. If a number appears on two screens it must come from this data.
6. **Mark concepts honestly.** Study types, eligibility, data inputs, and timing are "Concept · to be confirmed." No prices, turnaround times, popularity badges, or partner "Connected" states without verification. Do not add other retailers' metrics (for example share of digital shelf) without an approved Walmart definition.
7. **Presentation mode:** add `?present=1` to the URL to hide prototype and reviewer chrome. A "Concept · sample data" tag stays on each screen.
