const formatJSONValue = require('./formatJSONValue');

/** The tones src/utils/display.ts draws; a value with any other tone is drawn as `neutral`. */
const ENUM_TONES = ['success', 'danger', 'warning', 'info', 'buy', 'sell', 'neutral', 'accent'];

/**
 * The enum display map as the TS literal src/utils/enum-display.ts exports: `{ 'ENTITY.FIELD': {
 * VALUE: { label, tone } } }`, keeping only well-formed entries, so a malformed payload costs an
 * entry rather than the build.
 *
 * Genx runs every generated .ts file through Handlebars once more, so a `{{` in a label would be
 * expanded there: it is written as the JS escape `{{`, which reads back as `{{`.
 *
 * @param {unknown} enums `ui.display.enums` from Create
 * @returns {string} the literal, `{}` when there is nothing to show
 */
const enumDisplayJs = (enums) => {
  const clean = {};
  if (enums && typeof enums === 'object' && !Array.isArray(enums)) {
    for (const [key, members] of Object.entries(enums)) {
      if (!members || typeof members !== 'object' || Array.isArray(members)) continue;
      const kept = {};
      for (const [value, member] of Object.entries(members)) {
        if (!member || typeof member !== 'object') continue;
        const label = typeof member.label === 'string' && member.label.trim() ? member.label : value;
        const tone = ENUM_TONES.includes(member.tone) ? member.tone : 'neutral';
        kept[value] = { label, tone };
      }
      if (Object.keys(kept).length) clean[key] = kept;
    }
  }
  return formatJSONValue(clean).replace(/\{\{/g, '\\u007b\\u007b');
};

module.exports = { enumDisplayJs, ENUM_TONES };
