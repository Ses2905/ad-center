/**
 * cli/ld/token-render.mjs — the `token` command's query assembly, token-name
 * verification and plain-text report, on top of the lookup engine in
 * tokens.mjs.
 *
 * Pure: no I/O. The caller loads the index (reference/themes/tokens.json in a
 * scaffolded app, src/themes in the ld-kit repo), passes stdin in as a reader,
 * and prints the returned text. `ld token` (cli.mjs) and the contributor CLI's
 * `token` (scripts/ldcontributor, via scripts/ldcontributor/engine.mjs) both
 * render through here, so they answer the same query with the same text. Ships verbatim into
 * generated projects as scripts/ld/token-render.mjs.
 */

import {findTokens, parseTokenQuery, suggestTokenNames, tokenValueLabel} from './tokens.mjs';

const TOKEN_NAME = /--ld-[\w-]*\w/g;

/**
 * Arguments → one query string. Several declarations may arrive as separate
 * quoted arguments (`token "padding: 16px" "color: #333"`) or as one string;
 * bare words (`token padding 16px`) are one declaration. `-` reads stdin, which
 * is the robust route for a pasted block that shell quoting would mangle.
 *
 * @param {string[]} rest positional arguments
 * @param {() => string} [readStdin] called only for `-`; may throw
 */
export function tokenQueryFrom(rest, readStdin = () => '') {
  if (rest[0] === '-') {
    try {
      return readStdin();
    } catch {
      return '';
    }
  }
  const structured = rest.length > 1 && rest.some((a) => /[:=;{]|\s/.test(a));
  return rest.join(structured ? '\n' : ' ');
}

/** Every distinct `--ld-*` name in a query, bare or inside `var()`. */
export function tokenNamesIn(query) {
  return [...new Set(query.match(TOKEN_NAME) ?? [])];
}

/** True when the query is nothing but token names, bare or wrapped in `var()`. */
export function isOnlyTokenNames(query) {
  return !query
    .replace(/var\(\s*--ld-[\w-]*\w\s*(?:,[^()]*)?\)/g, ' ')
    .replace(TOKEN_NAME, ' ')
    .replace(/[\s,;]+/g, '');
}

/**
 * Does each name exist? Unknown names carry the closest real names.
 *
 * @param {{name: string}[]} index
 * @param {string[]} named
 * @param {string[]|null} [known] every declared name (theme files declare more than base.css); defaults to the index
 */
export function verifyTokenNames(index, named, known = null) {
  const all = known ?? index.map((t) => t.name);
  const knownSet = new Set(all);
  const byName = new Map(index.map((t) => [t.name, t]));
  return named.map((name) => ({
    name,
    exists: knownSet.has(name),
    value: byName.has(name) ? tokenValueLabel(byName.get(name)) : null,
    suggestions: knownSet.has(name) ? [] : suggestTokenNames(name, all),
  }));
}

/** Several lookups share the screen, so show fewer alternatives for each. */
export function defaultTokenLimit(query) {
  const valueCount = parseTokenQuery(query).declarations.reduce((n, d) => n + d.parts.filter((p) => p.isValue).length, 0);
  return valueCount > 2 ? 3 : 5;
}

/**
 * Answer one query. Exit code 1 when any `--ld-*` name in it is not a token,
 * else 0; a value with no token is an answer (TOKEN GAP), not a failure.
 *
 * @returns {{kind: 'names', results: object[], code: number} |
 *   {kind: 'lookup', query: string, names: object[], result: object, code: number}}
 */
export function queryTokens({query, index, known = null, limit}) {
  const named = tokenNamesIn(query);
  if (named.length && isOnlyTokenNames(query)) {
    const results = verifyTokenNames(index, named, known);
    return {kind: 'names', results, code: results.every((r) => r.exists) ? 0 : 1};
  }
  // Mixed input (`padding: var(--ld-…); margin: 8px`): verify each name, then look up the rest.
  const names = named.length ? verifyTokenNames(index, named, known) : [];
  const result = findTokens(index, query, {limit: limit ?? defaultTokenLimit(query)});
  return {kind: 'lookup', query, names, result, code: names.every((r) => r.exists) ? 0 : 1};
}

/** The `--json` object for a report: plain data, without the parsed comparison values. */
export function tokenJson(report) {
  if (report.kind === 'names') return {mode: 'names', results: report.results};
  const {query, names, result} = report;
  const payload = names.length ? {query, names, ...result} : {query, ...result};
  return JSON.parse(JSON.stringify(payload, (k, v) => (k === 'value' && typeof v === 'object' ? undefined : v)));
}

const plain = (s) => s;

/** One verified name: `— exists`, or `NOT A TOKEN` with the closest real names. */
export function renderNameResult(r, byName, {invoke, dim = plain}) {
  if (r.exists) return `\nvar(${r.name})  ${dim(r.value ?? '(theme-scoped)')}  — exists`;
  const lines = [`\n${r.name} — NOT A TOKEN`];
  if (r.suggestions.length) {
    lines.push('  did you mean (copy the exact string):');
    for (const s of r.suggestions) lines.push(`    var(${s})  ${dim(byName.has(s) ? tokenValueLabel(byName.get(s)) : '')}`);
  } else {
    lines.push(`  nothing close — look it up by value: \`${invoke} token <prop> <value>\``);
  }
  return lines.join('\n');
}

/** `semantic`, `primitive` or `other`, from the token's name. */
export function tokenTier(name) {
  if (name.includes('-semantic-')) return 'semantic';
  if (name.includes('-primitive-')) return 'primitive';
  return 'other';
}

const TIER_HEADINGS = [
  ['semantic', 'SEMANTIC (prefer these — re-themeable):'],
  ['primitive', 'PRIMITIVE (fallback only — document why in PR):'],
  ['other', 'OTHER:'],
];

/**
 * Exact colour matches under tier headings. Only colours: for lengths the
 * engine ranks the spacing scale above semantic icon sizes, and grouping by
 * tier would reverse that.
 */
function tieredLines(m, show) {
  const lines = [];
  for (const [tier, heading] of TIER_HEADINGS) {
    const tokens = m.exact.filter((t) => tokenTier(t.name) === tier);
    if (tokens.length) {
      lines.push(`  ${heading}`, ...tokens.map(show));
    } else if (tier === 'semantic' && m.exactTotal === m.exact.length) {
      // Only when every match is shown; a hidden one could be semantic.
      lines.push(`  SEMANTIC: none — use a primitive and note "TOKEN GAP: no semantic token for ${m.raw}" in the PR.`);
    }
  }
  return lines;
}

function matchStatus(m) {
  if (m.invalid) return ` — a negative ${m.property} is invalid CSS; no token applies`;
  const neg = m.negated ? ' — negative: matched by magnitude, write calc(-1 * var(…))' : '';
  if (m.exact.length) return neg;
  if (m.unparsed) return ' — no token family for this value (relative units and unitless multipliers stay literal)';
  if (m.literal) return ' — 0 needs no token';
  if (m.nearest.length === 0) return neg + (m.responsive?.length ? ' — no fixed token' : ' — no token of a matching kind');
  if (m.snap) return `${neg} — no exact token. Snap to the nearest step:`;
  return m.value.type === 'color'
    ? ' — TOKEN GAP: nothing close; flag it in the PR rather than hardcoding.'
    : `${neg} — nothing close; a one-off layout size may stay literal, otherwise pick a step:`;
}

/**
 * The plain-text report, exactly as `ld token` prints it: each entry is one
 * line, newline-terminated, so the caller writes the string as is.
 *
 * @param {ReturnType<typeof queryTokens>} report
 * @param {{index: object[], known?: string[]|null, invoke: string, dim?: (s: string) => string}} opts
 *   invoke: how to run the CLI, quoted in hints. dim: optional styling for secondary text.
 */
export function renderTokenResults(report, {index, known = null, invoke, dim = plain}) {
  const parts = [];
  const out = (s) => parts.push(s.endsWith('\n') ? s : `${s}\n`);
  const byName = new Map(index.map((t) => [t.name, t]));

  if (report.kind === 'names') {
    for (const r of report.results) out(renderNameResult(r, byName, {invoke, dim}));
    out('');
    return parts.join('');
  }

  const {names, result} = report;
  for (const r of names) out(renderNameResult(r, byName, {invoke, dim}));

  const line = (t) => `    var(${t.name})  ${dim(tokenValueLabel(t))}`;
  const skippedNote = () => {
    if (result.skipped?.length) out(dim(`No token family — keep the literal value: ${[...new Set(result.skipped)].join(', ')}`));
  };

  if (result.mode === 'family') {
    for (const f of result.families) {
      out(`\n${f.property} tokens — ${f.total} found\n`);
      for (const t of f.tokens) out(line(t));
      if (f.total > f.tokens.length) out(dim(`    … ${f.total - f.tokens.length} more — narrow the query`));
    }
    out('');
    skippedNote();
    return parts.join('');
  }

  if (result.mode === 'name') {
    out(`\ntokens matching "${result.words.join(' ')}" — ${result.total} found\n`);
    if (result.total === 0) {
      const near = suggestTokenNames(`--ld-${result.words.join('-')}`, known ?? index.map((t) => t.name));
      if (near.length) {
        out('  did you mean:');
        for (const n of near) out(line(byName.get(n) ?? {name: n, value: ''}));
      } else {
        out(`  (none — try a value instead, e.g. \`${invoke} token 16px\`)`);
      }
    }
    for (const t of result.tokens) out(line(t));
    if (result.total > result.tokens.length) out(dim(`    … ${result.total - result.tokens.length} more — narrow the query`));
    out('');
    skippedNote();
    return parts.join('');
  }

  for (const d of result.declarations) {
    const ms = result.matches.filter((m) => m.decl === d.index);
    const single = ms.length === 1;
    out(`\n${d.source}${single ? matchStatus(ms[0]) : ''}`);
    for (const m of ms) {
      if (!single) out(`  ${m.raw}${matchStatus(m)}`);
      const show = m.negated ? (t) => `    calc(-1 * var(${t.name}))  ${dim(`-(${tokenValueLabel(t)})`)}` : line;
      const isColor = m.value?.type === 'color';
      for (const l of isColor && m.exact.length ? tieredLines(m, show) : m.exact.map(show)) out(l);
      if (m.exactTotal > m.exact.length) out(dim(`    … ${m.exactTotal - m.exact.length} more with this value (--limit to see them)`));
      for (const g of m.nearest) {
        const unit = m.value.type === 'length' ? 'px' : m.value.type === 'duration' ? 'ms' : '';
        const delta = isColor ? `Δ${g.distance.toFixed(1)}` : `${g.delta > 0 ? '+' : ''}${+g.delta.toFixed(2)}${unit}`;
        out(`  ${g.value} (${delta})`);
        for (const t of g.tokens) out(show(t));
      }
      if (m.responsive?.length) {
        out(`  responsive (changes with viewport width — use only if the size should scale):`);
        for (const t of m.responsive) out(show(t));
      }
    }
  }

  const suggestions = result.declarations.map((d) => d.suggestion).filter(Boolean);
  if (suggestions.length) {
    out('\nSuggested CSS (put it in a class, not style={{}}):');
    for (const s of suggestions) out(`  ${s}`);
  }
  out('');
  skippedNote();
  return parts.join('');
}
