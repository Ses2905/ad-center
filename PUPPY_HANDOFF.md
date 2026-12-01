# Code Puppy Handoff: Walmart Connect Ad Center Prototype

## What this is

A single-file, standalone HTML prototype of the Walmart Connect Ad Center concept: a unified measurement and reporting hub spanning Home, All Campaigns, Measurement + Reporting, and Insights Explorer. It is a stakeholder-validation concept, not production code. Auth, APIs, and metric definitions are mocked.

## Files

| File | Purpose |
|---|---|
| `baseline/Walmart_Connect_Prototype.html` | Untouched reference copy (662,445 bytes), kept as-is (still has the original inline `onclick` markup). |
| `Walmart_Connect_Prototype.html` | Working copy. Fixed and published (see below). This is the one to keep editing. |
| `Walmart_Connect_Visual_Handoff.pdf` | Visual handoff spec. Primary design reference. |
| `AGENT_START_PROMPT.md` | Original build prompt and scope. |
| `srcdoc_repro_harness.html` | Local test fixture: loads the prototype into a sandboxed `srcdoc` iframe matching Puppy Pages' exact sandbox attribute (no `allow-same-origin`). Use this to catch null-origin-document bugs (history API, localStorage, etc.) before publishing — a plain local server will NOT reproduce them. |

## Publishing to Code Puppy

- **Page name:** `ad-center-measurement-hub`
- **Access level:** `business` (Walmart-internal). Do not use `public` for this unreleased concept.
- **Source file:** `Walmart_Connect_Prototype.html` (working copy, fixed per below, currently version 3 live).
- **Published via:** the `share-puppy` sub-agent (handles auth/upload; avoids the CERTIFICATE_VERIFY_FAILED and hook-timeout issues hit by earlier manual curl/Python attempts).
- **Live URL:** `https://puppy.walmart.com/sharing/s0s1bfe/ad-center-measurement-hub` (version 3, published, real root cause fixed — see below).

## Known issue: nav/buttons did nothing after upload — FIXED (v3, real root cause)

Three layers were peeled back here; only the last one was the actual bug:

1. **v1 (wrong):** 170 inline `onclick="..."` (+ 40 `onchange`, 13 `oninput`, 1
   `onsubmit`) attributes, 16 href-less `<a>` tags. Converted to
   `data-onclick`/etc. + a delegated listener using `new Function(code)`.
   Broke on puppy.walmart.com because `new Function()` trips CSP's
   `unsafe-eval` restriction (a different keyword than `unsafe-inline`).
2. **v2 (necessary, but not sufficient):** replaced `new Function()` with a
   hand-written, eval-free recursive-descent parser/interpreter (see the
   "Puppy Pages compatibility shim (v2: eval-free)" block near `</body>`).
   Verified clean under a locally-reproduced CSP matching production
   (`script-src 'self' 'unsafe-inline'`, no `unsafe-eval`). This was correct
   and is still in place, but nav *still* didn't visibly update after
   publishing — a real DevTools Issue even showed a residual `unsafe-eval`
   violation, which pointed suspicion (wrongly, as it turned out) at
   `paInjectScript()` in the platform's own wrapper.
3. **v3 (the actual bug):** Puppy Pages' viewer loads shared content via
   `frameEl.srcdoc = paInjectScript(page.html_content)` into a `<iframe
   sandbox="allow-scripts allow-forms ...">` **without `allow-same-origin`**
   — the document's origin is `null`. The *original, untouched* app code's
   `go(s,p)` function calls `history.replaceState(null,'','#'+s+'/'+...)` to
   keep the URL hash in sync. In a null-origin document, `replaceState` with
   a URL that resolves to a real origin throws
   `SecurityError: ... cannot be created in a document with origin null and
   URL about:srcdoc`. Since that call sits *before* `render()` in the same
   synchronous function body, the exception aborted `go()` mid-flight —
   `state.section`/`state.page` got updated, but `render()` never ran, so
   the screen just sat there looking unresponsive. This is how the user
   caught it: a real console stack trace (`SecurityError ... at go ...`)
   confirmed it precisely, cutting through two rounds of CSP-related red
   herrings.

   Fix: wrapped the one `history.replaceState(...)` call site in `go()` with
   `try{...}catch(e){}` so a failure there can't block the rest of the
   function. Also found and fixed one pre-existing, unrelated gap of the same
   species: `setNotificationPref()` had an unwrapped `localStorage.setItem`
   call (every other `localStorage` call in the file was already wrapped in
   try/catch — this one slipped through in the original app).

**Verified against the real failure condition, not just locally:** built
`srcdoc_repro_harness.html` (kept in this folder) — a tiny page that loads
`Walmart_Connect_Prototype.html` into a `srcdoc` iframe with the *exact*
sandbox attribute Puppy Pages uses (no `allow-same-origin`). `qa-kitten`
clicked through sidebar nav inside that actual null-origin sandboxed iframe
and confirmed the heading updates correctly on every click, zero console
errors. This harness is worth keeping and reusing for any future change
that touches navigation/history/storage, since it's the only way to catch
this class of bug locally — a plain `python3 -m http.server` test (or even
a CSP-matched one without the iframe) will NOT reproduce it.

**Lessons for next time:**
- `python3 -m http.server` sends no CSP header at all — use a server that
  sends a real `script-src` CSP without `unsafe-eval` when testing anything
  destined for puppy.walmart.com (see `/tmp/csp_server.py` pattern).
- CSP compliance alone isn't enough for Puppy Pages — the content also runs
  in a **null-origin sandboxed `srcdoc` iframe**. Anything that assumes a
  normal browsing context (`history.pushState`/`replaceState`, `localStorage`,
  possibly `BroadcastChannel`, `document.domain`, top-level `postMessage`
  assumptions, etc.) needs a try/catch or a feature-detection guard, because
  all of those can throw in a null-origin document. `srcdoc_repro_harness.html`
  is the fast way to check.
- When debugging "it doesn't work," prioritize getting an exact console
  stack trace over a DevTools "Issues" tab summary — the Issues tab's
  generic CSP explainer sent this investigation down a two-round detour
  before the real `SecurityError` stack trace (with file/line and call
  chain) nailed it in one shot.

## Verification checklist (after upload)

- [x] Sidebar navigation switches Home, All Campaigns, Measurement + Reporting, Insights Explorer (verified locally)
- [x] Budget + Media Mix links open the planning view (verified locally, via "Continue planning →" button)
- [x] Insights Explorer channel links and report links open their detail views (verified locally)
- [ ] Media scope picker opens and closes
- [ ] Data details and tour open
- [x] Study detail links open (verified locally, opens modal)
- [ ] Keyboard: Tab reaches all actionable controls with visible focus rings (CSS looks correct; needs a real human Tab-through, not just automated check)
- [x] Access level shows `business` on the Puppy page
- [ ] Page loads from a Walmart network without certificate warnings (needs your authenticated browser — automated QA can't get past SSO)

## Out of scope for this handoff

- Production auth, APIs, and metric definitions (all mocked)
- Living Design component mapping and the PROTOTYPE banner/Help control removal (see visual handoff)
- Stakeholder-validation vs production separation

## Brand colors (v4)

Official Walmart Connect palette, extracted from `/Users/s0s1bfe/Desktop/Brand Guidelines - Walmart Connect.pdf` (v1.2, May 2025):

| Role | Name | Hex | CSS var |
|---|---|---|---|
| Primary | Bentonville Blue | `#001E60` | `--navy`, `--ink` |
| Primary | Everyday Blue | `#4DBDF5` | `--cyan` |
| Primary | White | `#FFFFFF` | (literal) |
| Secondary | True Blue | `#0053E2` | `--blue` |
| Secondary | Connect Teal | `#00D0CD` | `--teal` (new) |
| Secondary | Connect Purple | `#993EF4` | `--purple` (new) |

**Connect Gradient:** linear, -45deg, Purple → Everyday Blue → Teal, in that order (brand-specified 40/40/20 weighting). Never as a page/section background; never on small text. Currently used for the Marty avatar orb only (`.marty-mark`).

**ADA note from the brand guide's own testing:** Everyday Blue (`#4DBDF5`) text on a White background **fails** AAA contrast (both large and small text) — it's a background/accent color, not a body-text color. Bentonville Blue on White, and White or Everyday Blue on Bentonville Blue, all pass.

**What changed:**
- Found and removed a duplicate `:root{}` block (added in a later CSS pass, never cleaned up) that was silently overriding `--ink`/`--muted`/`--line`/`--bg`/`--pale` with generic non-brand values — body text was rendering as plain dark gray (`#2e2f32`) instead of the brand-correct, ADA-passing Bentonville Blue ink. One `:root` block now, at the top of the file.
- Added `--teal` and `--purple` CSS variables (previously undeclared — the secondary palette wasn't represented anywhere).
- Fixed the Marty orb gradient: was 5 approximated/invented hex values across 3 stacked gradients; now the exact 3 official hex values in one linear gradient at the documented -45deg angle.
- Fixed one chart-preview bar color (`#79b3ec` → exact Everyday Blue).
- Deliberately left two near-brand-but-not-exact colors alone: the global focus-ring outline (`#78b7ff`) and the primary-button hover-darken shade (`#0044b8`). Both are intentional *derived* UI-state colors, not brand-identity colors — recoloring them to literal brand hex would reduce their functional distinctiveness (focus rings in particular benefit from being visually distinct from action-blue) for no brand benefit.
- Deliberately did **not** touch the semantic status colors (success green `--green:#167349`, warning gold, error red used in tag badges). These communicate state (active/pending/failed), not brand identity; the brand guide doesn't govern them, and recoloring e.g. "success" to Connect Purple would hurt usability for zero brand gain.
- Did not do a wholesale rewrite of the ~100 other hardcoded hex values in the stylesheet (mostly derived grays for borders/hovers/shadows) — those are harmonious neutrals, not brand violations, and touching all of them would be high-risk, high-effort, and not meaningfully more "on brand."

Verified CSS-only: JS script content confirmed byte-for-byte identical before/after (the nav/history.replaceState fix from v3 is untouched).
