const formatJSONValue = require('./formatJSONValue');

/** The semantic tones src/utils/display.ts draws with the theme's own tokens. */
const ENUM_TONES = ['success', 'danger', 'warning', 'info', 'buy', 'sell', 'neutral', 'accent'];

/** A palette colour's name (lower-case kebab, never a semantic tone) and its value (`#rrggbb`). */
const PALETTE_NAME = /^[a-z][a-z0-9-]{1,23}$/;
const PALETTE_COLOUR = /^#[0-9a-fA-F]{6}$/;

/**
 * The palette a named tone is drawn with (`ui.display.palette`: Create's categorical colours and the
 * project's own), keeping only well-formed entries.
 *
 * @param {unknown} palette
 * @returns {Record<string, string>}
 */
const cleanPalette = (palette) => {
  const kept = {};
  if (palette && typeof palette === 'object' && !Array.isArray(palette)) {
    for (const [name, colour] of Object.entries(palette)) {
      if (PALETTE_NAME.test(name) && !ENUM_TONES.includes(name) && PALETTE_COLOUR.test(String(colour))) {
        kept[name] = String(colour);
      }
    }
  }
  return kept;
};

/** Genx runs every generated .ts file through Handlebars once more: a `{{` is written as its JS escape. */
const literal = (value) => formatJSONValue(value).replace(/\{\{/g, '\\u007b\\u007b');

/**
 * The enum display map as the TS literal src/utils/enum-display.ts exports: `{ 'ENTITY.FIELD': {
 * VALUE: { label, tone, alias? } } }`, keeping only well-formed entries, so a malformed payload costs
 * an entry rather than the build. A tone is a semantic tone or a name in `palette`; anything else is
 * drawn as `neutral`. `alias` is what a Genesis server sends for the value when the model gives one.
 *
 * @param {unknown} enums `ui.display.enums` from Create
 * @param {unknown} [palette] `ui.display.palette` from Create
 * @returns {string} the literal, `{}` when there is nothing to show
 */
const enumDisplayJs = (enums, palette) => {
  const colours = cleanPalette(palette);
  const clean = {};
  if (enums && typeof enums === 'object' && !Array.isArray(enums)) {
    for (const [key, members] of Object.entries(enums)) {
      if (!members || typeof members !== 'object' || Array.isArray(members)) continue;
      const kept = {};
      for (const [value, member] of Object.entries(members)) {
        if (!member || typeof member !== 'object') continue;
        const label = typeof member.label === 'string' && member.label.trim() ? member.label : value;
        const tone =
          ENUM_TONES.includes(member.tone) || Object.hasOwn(colours, member.tone) ? member.tone : 'neutral';
        const alias = typeof member.alias === 'string' && member.alias.trim() ? member.alias : undefined;
        kept[value] = alias ? { label, tone, alias } : { label, tone };
      }
      if (Object.keys(kept).length) clean[key] = kept;
    }
  }
  return literal(clean);
};

/**
 * The palette as the TS literal src/utils/enum-display.ts exports.
 *
 * @param {unknown} palette `ui.display.palette` from Create
 * @returns {string}
 */
const enumPaletteJs = (palette) => literal(cleanPalette(palette));

module.exports = { enumDisplayJs, enumPaletteJs, ENUM_TONES };
