import type { ICellRendererParams, ValueFormatterParams } from '@ag-grid-community/core';
import { getConnect } from '@genesislcap/foundation-comms';
import { useCallback, useEffect, useRef, useState } from 'react';
import { enumDisplay, enumPalette, type EnumTone, type SemanticTone } from './enum-display';

/**
 * How the app shows its enum values and amounts: one place that grids, charts and custom screens
 * read, so a value reads and looks the same wherever it appears.
 *
 * The labels and tones come from `enum-display.ts`, which Genesis Create generates from the
 * project's data model. A semantic tone is a meaning, drawn with the theme's own tokens so it follows
 * the theme; any other tone names a colour of the app's palette (`enumPalette`).
 */

const TONE_TOKEN: Record<SemanticTone, string> = {
  success: '--success-color',
  danger: '--error-color',
  warning: '--warning-color',
  info: '--info-color',
  buy: '--buy-color',
  sell: '--sell-color',
  neutral: '--neutral-foreground-rest',
  accent: '--accent-fill-rest',
};

/** `PRICE_REQUEST` -> `Price request`: the label of a value the display map does not name. */
const sentenceCase = (value: string): string => {
  const words = value
    .trim()
    .toLowerCase()
    .split(/[_\s]+/)
    .filter(Boolean);
  if (!words.length) return '';
  const text = words.join(' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/**
 * The member a value names. A Genesis server sends an enum value as its display alias when the model
 * gives it one (`Awaiting price` for `PRICE_REQUEST`), so a value is matched by its token first and
 * then by its label.
 */
const memberOf = (key: string, value: unknown) => {
  if (value === null || value === undefined) return undefined;
  const members = enumDisplay[key];
  if (!members) return undefined;
  const text = String(value);
  return members[text] ?? Object.values(members).find((member) => names(member, text));
};

/** True when `text` is how a server may send this member: its alias, or its label. */
const names = (member: { label: string; alias?: string }, text: string): boolean =>
  member.alias === text || member.label === text;

/**
 * The token a value of `field` stands for, read only against the enums of that field (`ORDER.STATUS`,
 * `TRADE.STATUS`): the value itself when it is a token, or the token whose label it is. Another field's
 * enum may give the same label to a different token, so it never decides.
 */
const tokenOfField = (field: string, value: unknown): string => {
  const text = String(value ?? '');
  for (const [key, members] of Object.entries(enumDisplay)) {
    if (!key.endsWith(`.${field}`)) continue;
    if (members[text]) return text;
    const hit = Object.entries(members).find(([, member]) => names(member, text));
    if (hit) return hit[0];
  }
  return text;
};

/**
 * The token of one value of an enum field, keyed `ENTITY.FIELD`, whichever form the row carries it in
 * (`Awaiting price` -> `PRICE_REQUEST`). Compare through it, never with `row.STATUS === 'PRICE_REQUEST'`
 * alone: a server sends a value as its label when the model gives it one.
 */
export const enumToken = (key: string, value: unknown): string => {
  if (value === null || value === undefined) return '';
  const text = String(value);
  const members = enumDisplay[key];
  if (!members || members[text]) return text;
  return Object.entries(members).find(([, member]) => names(member, text))?.[0] ?? text;
};

/** The label of one value of an enum field, keyed `ENTITY.FIELD`. */
export const enumLabel = (key: string, value: unknown): string => {
  if (value === null || value === undefined) return '';
  return memberOf(key, value)?.label ?? sentenceCase(String(value));
};

/** The tone of one value of an enum field, keyed `ENTITY.FIELD`; `neutral` when it has none. */
export const enumTone = (key: string, value: unknown): EnumTone =>
  memberOf(key, value)?.tone ?? 'neutral';

/**
 * The text and fill colours a tone is drawn with: a semantic tone from the theme's own tokens, a
 * named one from the app's palette, anything else as `neutral`.
 */
export const toneColors = (tone: EnumTone): { text: string; background: string } => {
  const token = TONE_TOKEN[tone as SemanticTone];
  const colour = token ? `var(${token})` : (enumPalette[tone] ?? `var(${TONE_TOKEN.neutral})`);
  return {
    text: colour,
    background: `color-mix(in srgb, ${colour} 16%, transparent)`,
  };
};

/**
 * Cell renderer params for an enum column drawn as a status pill: the value's label, in its tone.
 * Use with `cellRenderer: 'statusPill'`.
 */
export const enumPillParams = (key: string) => (params: ICellRendererParams) => {
  if (params.value === null || params.value === undefined || params.value === '') {
    return { text: '', backgroundColor: 'transparent' };
  }
  const { text, background } = toneColors(enumTone(key, params.value));
  return { text: enumLabel(key, params.value), textColor: text, backgroundColor: background };
};

/**
 * A pill column's renderer selector: an empty cell for an empty value, else the column's own status
 * pill (a selector that returns nothing falls back to `cellRenderer`). The status pill draws its pill
 * whatever its text, so a nullable enum (a cancel reason on an open order) showed an empty ring.
 */
export const blankWhenEmpty = () => (params: ICellRendererParams) =>
  params.value === null || params.value === undefined || params.value === ''
    ? { component: () => '' }
    : undefined;

/** A value formatter that shows an enum column's labels as plain text. */
export const enumLabelFormatter = (key: string) => (params: ValueFormatterParams) =>
  enumLabel(key, params.value);

/** A chart field formatter (axis labels, legend, tooltip) that shows an enum's labels. */
export const enumLabelOf =
  (key: string) =>
  (value: unknown): string =>
    enumLabel(key, value);

/** Readable defaults for a tone when the theme's token cannot be read (no document, or not set yet). */
const TONE_FALLBACK: Record<SemanticTone, string> = {
  success: '#22c55e',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  buy: '#22c55e',
  sell: '#ef4444',
  neutral: '#94a3b8',
  accent: '#6366f1',
};

/**
 * A concrete colour for a chart: a canvas cannot read `var(--success-color)`, so a theme token is read off
 * the page where the design system set it; a palette colour is used as it is.
 */
const concreteColour = (tone: EnumTone): string => {
  const token = TONE_TOKEN[tone as SemanticTone];
  if (!token) return enumPalette[tone] ?? TONE_FALLBACK.neutral;
  if (typeof document !== 'undefined') {
    const holders = [
      document.querySelector('rapid-design-system-provider'),
      document.body,
      document.documentElement,
    ];
    for (const el of holders) {
      const value = el ? getComputedStyle(el).getPropertyValue(token).trim() : '';
      if (value) return value;
    }
  }
  return TONE_FALLBACK[tone as SemanticTone];
};

/**
 * A chart colour callback for groups that are an enum's values, keyed `ENTITY.FIELD`: each group in its
 * tone, as the pills draw it (Settled green, Rejected red). Use as `color: enumColorOf('TRADE.STATUS')`.
 */
export const enumColorOf =
  (key: string, field = 'groupBy') =>
  (datum: Record<string, unknown>): string =>
    concreteColour(enumTone(key, datum?.[field]));

/** A number in compact form for an axis, a tooltip or a label: 13,390,000,000 -> 13.4B. */
export const compactNumber = (value: unknown): string => {
  const n = Number(value);
  return Number.isFinite(n)
    ? new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 }).format(n)
    : String(value ?? '');
};

const ISO_CURRENCY = /^[A-Z]{3}$/;

/** `0,0.00` -> 2: the decimal places a numeral-style format asks for. */
const decimalsOf = (format: string): number => {
  const dot = format.indexOf('.');
  return dot < 0 ? 0 : format.slice(dot + 1).replace(/[^0#]/g, '').length;
};

/**
 * An amount as text in its currency: `formatAmount(1250, 'USD')` is `$1,250.00` in the user's locale.
 * For custom screens (a detail panel, a card, a KPI) so an amount reads as it does in the grids. A
 * code that is not ISO 4217 shows the number with the code after it; no code shows the number alone.
 */
export const formatAmount = (value: unknown, currency?: unknown, format = '0,0.00'): string => {
  const amount = typeof value === 'number' ? value : Number(value);
  if (value === null || value === undefined || value === '' || Number.isNaN(amount)) return '';
  const decimals = decimalsOf(format);
  const code = String(currency ?? '').toUpperCase();
  if (ISO_CURRENCY.test(code)) {
    try {
      return new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: code,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(amount);
    } catch {
      // An unknown code: fall through to the plain number.
    }
  }
  const number = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
  return code ? `${number} ${code}` : number;
};

/**
 * A value formatter for an amount whose currency is another field of the same row: `1,250.00 USD`
 * becomes `$1,250.00`, in the user's locale (see {@link formatAmount}).
 */
export const getCurrencyValueFormatter =
  (currencyField: string, format = '0,0.00') =>
  (params: ValueFormatterParams): string =>
    formatAmount(params.value, params.data?.[currencyField], format);

/**
 * A custom action's `disabled` check: the action is off unless a row is selected and its `field`
 * holds one of `allowed`. Used for an action that only makes sense from some states, such as
 * cancelling an order that is still open. `enumKey` (`ORDER.STATUS`) names the enum the value is read
 * against; without it, the enums of a field of that name are.
 */
export const disabledUnless =
  (field: string, allowed: readonly string[], enumKey?: string) =>
  (row: Record<string, unknown> | null | undefined): boolean =>
    !row ||
    !allowed.includes(enumKey ? enumToken(enumKey, row[field]) : tokenOfField(field, row[field]));

/** How old a name may be before a chart showing it reads it again, so renamed rows show. */
const LINK_LABELS_TTL_MS = 60_000;
/** The most keys one lookup asks for. */
const LINK_LOOKUP_BATCH = 100;

/** How long a key whose lookup failed waits before the charts showing it ask again. */
const LINK_RETRY_MS = 10_000;

/**
 * A criteria string matching `field` to any of `values`, each in its own type: a number as a number, a
 * text key as quoted text, so a text key such as `00123` is never compared as the number 123.
 */
const criteriaFor = (field: string, values: readonly unknown[]): string =>
  values
    .map((v) =>
      typeof v === 'number' || typeof v === 'bigint'
        ? `${field} == ${v}`
        : `${field} == '${String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`,
    )
    .join(' || ');

/**
 * The rows of `resource` whose `field` is one of `values`, however the server offers it: its metadata
 * says whether the name is a data server query (one snapshot with a criteria match, rows in `ROW`) or a
 * request server resource (a request per value, rows in `REPLY`), as the platform's own datasources
 * decide. A resource the metadata does not type is requested, since every Genesis table has a request
 * server resource of its own name. `failed` lists the values whose read failed, which are not "no row".
 */
const readRowsMatching = async (
  resource: string,
  field: string,
  values: readonly unknown[],
): Promise<{ rows: Array<Record<string, unknown>>; failed: Set<string> }> => {
  const connect = getConnect();
  const meta = await connect.getMetadata(resource).catch(() => undefined);
  if (meta?.TYPE === 'DATASERVER') {
    try {
      const snapshot = (await connect.snapshot(resource, {
        MAX_ROWS: values.length,
        CRITERIA_MATCH: criteriaFor(field, values),
      })) as { ROW?: Array<Record<string, unknown>> };
      return { rows: snapshot?.ROW ?? [], failed: new Set() };
    } catch {
      return { rows: [], failed: new Set(values.map(String)) };
    }
  }
  const failed = new Set<string>();
  const replies = await Promise.all(
    values.map((value) =>
      connect
        .request(resource, { REQUEST: { [field]: value }, DETAILS: { MAX_ROWS: 1 } })
        .then((reply) => (reply as { REPLY?: Array<Record<string, unknown>> })?.REPLY ?? [])
        .catch(() => {
          failed.add(String(value));
          return [];
        }),
    ),
  );
  return { rows: replies.flat(), failed };
};

/** A key's name (undefined when no row has the key) and when it was read. */
type LinkName = { name: string | undefined; at: number };

/**
 * The names read so far, by `table|key|label` and then by key, shared by every chart. Only the keys a
 * chart showed are ever read, so a linked table of any size costs a read of those keys alone. Dropped
 * when the connection closes, so a user who signs out and another who signs in never share names.
 */
const linkNames = new Map<string, Map<string, LinkName>>();
/** The keys being read now, by `table|key|label`, so two charts never ask for the same key twice. */
const linkReading = new Map<string, Set<string>>();
/** Keys whose read failed, by `table|key|label`, and when they may be asked again. */
const linkFailedUntil = new Map<string, Map<string, number>>();
/** The charts labelling with `table|key|label`, each told when names arrive or a lookup should retry. */
const linkListeners = new Map<string, Set<() => void>>();
const notify = (cacheKey: string) => linkListeners.get(cacheKey)?.forEach((listener) => listener());
let linkCacheWatched = false;
const watchConnection = () => {
  if (linkCacheWatched) return;
  const connected$ = getConnect().isConnected$;
  if (!connected$) return;
  linkCacheWatched = true;
  connected$.subscribe((connected: boolean) => {
    if (!connected) {
      linkNames.clear();
      linkReading.clear();
      linkFailedUntil.clear();
    }
  });
};

const nameOf = (row: Record<string, unknown> | undefined, key: string, label: string) => {
  const name = row?.[label];
  return name === undefined || name === null || name === '' ? String(row?.[key]) : String(name);
};

/** Holds failed keys back for {@link LINK_RETRY_MS}, then tells the charts, whose next render asks again. */
const coolDown = (cacheKey: string, keys: string[]) => {
  const failedUntil = linkFailedUntil.get(cacheKey) ?? new Map<string, number>();
  linkFailedUntil.set(cacheKey, failedUntil);
  const until = Date.now() + LINK_RETRY_MS;
  keys.forEach((key) => failedUntil.set(key, until));
  setTimeout(() => notify(cacheKey), LINK_RETRY_MS);
};

/**
 * Reads the names of `values` and tells every chart labelling with them, whichever chart asked. A value
 * whose read failed is not stored, so it is asked again: the charts are told after
 * {@link LINK_RETRY_MS}, and the next render looks it up.
 */
const readLinkNames = (
  cacheKey: string,
  table: string,
  key: string,
  label: string,
  values: unknown[],
) => {
  const reading = linkReading.get(cacheKey) ?? new Set<string>();
  linkReading.set(cacheKey, reading);
  values.forEach((value) => reading.add(String(value)));
  readRowsMatching(table, key, values)
    .then(({ rows, failed }) => {
      const found = new Map(rows.map((row) => [String(row?.[key]), nameOf(row, key, label)]));
      const names = linkNames.get(cacheKey) ?? new Map<string, LinkName>();
      linkNames.set(cacheKey, names);
      const at = Date.now();
      const read = values.map(String).filter((value) => !failed.has(value));
      for (const value of read) names.set(value, { name: found.get(value), at });
      // Tell the charts only of names that arrived; a failed key waits out its cooldown, so a server
      // that keeps failing gets one retry every LINK_RETRY_MS, not a request per render.
      if (read.length) notify(cacheKey);
      if (failed.size) coolDown(cacheKey, [...failed]);
    })
    .catch(() => coolDown(cacheKey, values.map(String)))
    .finally(() => values.forEach((value) => reading.delete(String(value))));
};

/**
 * How a value that is another table's key reads: that row's name. A chart grouped by a security's ISIN
 * labels its bars with the security names, and shows the key itself until its name arrives or when the
 * key has no row. `table` is the linked table, `key` the field the value matches and `label` the field
 * to show, as Genesis Create names them for the chart. Each key a chart shows is read once, with the
 * others it shows, and again after {@link LINK_LABELS_TTL_MS}; every chart showing it is updated.
 */
export const useLinkLabels = (table: string, key: string, label: string) => {
  const cacheKey = `${table}|${key}|${label}`;
  // This chart's view of the shared names: a new map when names arrive, so a chart labelling with the
  // returned function re-renders.
  const [known, setKnown] = useState<Map<string, LinkName>>(
    () => new Map(linkNames.get(cacheKey) ?? []),
  );
  // Keys to read, each in its own type (a number stays a number in the criteria).
  const pending = useRef(new Map<string, unknown>());
  useEffect(() => {
    watchConnection();
    const listener = () => setKnown(new Map(linkNames.get(cacheKey) ?? []));
    const listeners = linkListeners.get(cacheKey) ?? new Set<() => void>();
    listeners.add(listener);
    linkListeners.set(cacheKey, listeners);
    listener();
    return () => {
      listeners.delete(listener);
    };
  }, [cacheKey]);
  const lookUp = useCallback(() => {
    const values = [...pending.current.values()];
    pending.current.clear();
    for (let i = 0; i < values.length; i += LINK_LOOKUP_BATCH) {
      readLinkNames(cacheKey, table, key, label, values.slice(i, i + LINK_LOOKUP_BATCH));
    }
  }, [cacheKey, table, key, label]);
  return useCallback(
    (value: unknown): string => {
      if (value === undefined || value === null) return '';
      const text = String(value);
      const entry = known.get(text) ?? linkNames.get(cacheKey)?.get(text);
      const fresh = !!entry && Date.now() - entry.at < LINK_LABELS_TTL_MS;
      const coolingDown = (linkFailedUntil.get(cacheKey)?.get(text) ?? 0) > Date.now();
      if (
        !fresh &&
        !coolingDown &&
        !linkReading.get(cacheKey)?.has(text) &&
        !pending.current.has(text)
      ) {
        pending.current.set(text, value);
        if (pending.current.size === 1) queueMicrotask(lookUp);
      }
      return entry?.name ?? text;
    },
    [cacheKey, lookUp, known],
  );
};
