import type { ICellRendererParams, ValueFormatterParams } from '@ag-grid-community/core';
import { getConnect } from '@genesislcap/foundation-comms';
import { useCallback, useEffect, useState } from 'react';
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
 * The token a value stands for, in any enum the app knows: the value itself when it is a token, or
 * the token whose label it is. Lets a check written against tokens hold whichever form the server
 * sends.
 */
const tokenOf = (value: unknown): string => {
  const text = String(value ?? '');
  for (const members of Object.values(enumDisplay)) {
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
 * cancelling an order that is still open.
 */
export const disabledUnless =
  (field: string, allowed: readonly string[]) =>
  (row: Record<string, unknown> | null | undefined): boolean =>
    !row || !allowed.includes(tokenOf(row[field]));

/**
 * A table's rows, however the server offers it: its metadata says whether the name is a data server
 * query (read with a snapshot, rows in `ROW`) or a request server resource (read with a request, rows in
 * `REPLY`), as the platform's own datasources decide. A resource the metadata does not type is
 * requested, since every Genesis table has a request server resource of its own name.
 */
const readRows = async (resource: string): Promise<Array<Record<string, unknown>>> => {
  const connect = getConnect();
  const meta = await connect.getMetadata(resource).catch(() => undefined);
  if (meta?.TYPE === 'DATASERVER') {
    const snapshot = (await connect.snapshot(resource, { MAX_ROWS: 5000 })) as {
      ROW?: Array<Record<string, unknown>>;
    };
    return snapshot?.ROW ?? [];
  }
  const reply = (await connect.request(resource, { REQUEST: {}, DETAILS: { MAX_ROWS: 5000 } })) as {
    REPLY?: Array<Record<string, unknown>>;
  };
  return reply?.REPLY ?? [];
};

/** Each linked table's names by key, read once per table and field pair for the whole app. */
const linkLabelCache = new Map<string, Promise<Map<string, string>>>();

const loadLinkLabels = (
  table: string,
  key: string,
  label: string,
): Promise<Map<string, string>> => {
  const cacheKey = `${table}|${key}|${label}`;
  let loading = linkLabelCache.get(cacheKey);
  if (!loading) {
    loading = readRows(table)
      .then((rows) => {
        const names = new Map<string, string>();
        for (const row of rows) {
          const code = row?.[key];
          if (code === undefined || code === null) continue;
          const name = row?.[label];
          names.set(
            String(code),
            name === undefined || name === null || name === '' ? String(code) : String(name),
          );
        }
        return names;
      })
      .catch(() => {
        // Unreadable now: let a later chart try again rather than keep showing codes.
        linkLabelCache.delete(cacheKey);
        return new Map<string, string>();
      });
    linkLabelCache.set(cacheKey, loading);
  }
  return loading;
};

/**
 * How a value that is another table's key reads: that row's name. A chart grouped by a security's ISIN
 * labels its bars with the security names, and shows the key itself until the names arrive or when a
 * key has no row. `table` is the linked table, `key` the field the value matches and `label` the field
 * to show, as Genesis Create names them for the chart.
 */
export const useLinkLabels = (table: string, key: string, label: string) => {
  const [names, setNames] = useState<Map<string, string> | undefined>(undefined);
  useEffect(() => {
    let live = true;
    loadLinkLabels(table, key, label).then((loaded) => {
      if (live) setNames(loaded);
    });
    return () => {
      live = false;
    };
  }, [table, key, label]);
  return useCallback(
    (value: unknown): string =>
      value === undefined || value === null ? '' : (names?.get(String(value)) ?? String(value)),
    [names],
  );
};
