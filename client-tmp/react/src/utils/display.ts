import type { ICellRendererParams, ValueFormatterParams } from '@ag-grid-community/core';
import { enumDisplay, type EnumTone } from './enum-display';

/**
 * How the app shows its enum values and amounts: one place that grids, charts and custom screens
 * read, so a value reads and looks the same wherever it appears.
 *
 * The labels and tones come from `enum-display.ts`, which Genesis Create generates from the
 * project's data model. A tone is a meaning, not a colour: it is drawn with the theme's own tokens,
 * so it follows the theme.
 */

const TONE_TOKEN: Record<EnumTone, string> = {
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
  return members[text] ?? Object.values(members).find((member) => member.label === text);
};

/**
 * The token a value stands for, in any enum the app knows: the value itself when it is a token, or
 * the token whose label it is. Lets a check written against tokens hold whichever form the server
 * sends.
 */
const tokenOf = (value: unknown): string => {
  const text = String(value ?? '');
  for (const members of Object.values(enumDisplay)) {
    if (members[text]) return text;
    const hit = Object.entries(members).find(([, member]) => member.label === text);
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
  return Object.entries(members).find(([, member]) => member.label === text)?.[0] ?? text;
};

/** The label of one value of an enum field, keyed `ENTITY.FIELD`. */
export const enumLabel = (key: string, value: unknown): string => {
  if (value === null || value === undefined) return '';
  return memberOf(key, value)?.label ?? sentenceCase(String(value));
};

/** The tone of one value of an enum field, keyed `ENTITY.FIELD`; `neutral` when it has none. */
export const enumTone = (key: string, value: unknown): EnumTone =>
  memberOf(key, value)?.tone ?? 'neutral';

/** The text and fill colours a tone is drawn with, from the theme's own tokens. */
export const toneColors = (tone: EnumTone): { text: string; background: string } => {
  const token = TONE_TOKEN[tone] ?? TONE_TOKEN.neutral;
  return {
    text: `var(${token})`,
    background: `color-mix(in srgb, var(${token}) 16%, transparent)`,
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

/** A value formatter that shows an enum column's labels as plain text. */
export const enumLabelFormatter = (key: string) => (params: ValueFormatterParams) =>
  enumLabel(key, params.value);

/** A chart field formatter (axis labels, legend, tooltip) that shows an enum's labels. */
export const enumLabelOf =
  (key: string) =>
  (value: unknown): string =>
    enumLabel(key, value);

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
