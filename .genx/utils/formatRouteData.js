const {
  gridOptionsSerializer,
  gridColumnsSerializer,
} = require('./gridSerializers');
const formatJSONValue = require('./formatJSONValue');
const toJsStringLiteral = require('./toJsStringLiteral');
const { getFormattedComment, getFormattedTodo } = require('./getTodosAndComments')
const getLayoutType = require('./getLayoutType');
const { COMPONENT_TYPE, FRAMEWORK_ANGULAR_ALIAS, FRAMEWORK_REACT_ALIAS } = require('../static');

// The factory the grid serialisers emit for an FDC3 click marker. It lives in the
// generated src/utils/fdc3.ts, which every app has; a tile imports it only when
// FDC3EventHandlersEnabled is true — so detection has to key off the very same marker
// the serialisers act on.
const FDC3_EVENT_FACTORY = 'sendEventOnChannel';

// The factories a column definition may call that the generated src/utils exports (display.ts and
// fdc3.ts). Imported per file from what that file's serialised content calls, so neither file ever
// carries an unused import.
const UTILS_FACTORIES = [
  'blankWhenEmpty',
  'enumLabelFormatter',
  'enumPillParams',
  'getCurrencyValueFormatter',
  FDC3_EVENT_FACTORY,
];

// The generated app's oxfmt print width: an import that fits stays on one line, as oxfmt prints it.
const PRINT_WIDTH = 100;

/**
 * The `import { … } from '<from>';` statement for the names a serialised file calls, printed the
 * way oxfmt would print it, or undefined when it calls none.
 */
const printImport = (names, from) => {
  const oneLine = `import { ${names.join(', ')} } from '${from}';`;
  if (oneLine.length <= PRINT_WIDTH) return oneLine;
  return `import {\n${names.map((name) => `  ${name},`).join('\n')}\n} from '${from}';`;
};

const utilsImportFor = (serialised, from = '../../../utils') => {
  const names = UTILS_FACTORIES.filter((name) => serialised?.includes(`${name}(`)).sort();
  return names.length ? printImport(names, from) : undefined;
};

// The display helpers live in the React app's src/utils/display.ts only.
const DISPLAY_FACTORIES = [
  'blankWhenEmpty',
  'enumLabelFormatter',
  'enumPillParams',
  'getCurrencyValueFormatter',
];

const callsDisplayFactory = (value) =>
  (value?.type === 'function' || value?.type === 'valueFormatter') &&
  DISPLAY_FACTORIES.includes(value.name);

/**
 * A column without the display helpers, for a framework that has none: each entry that calls one is
 * left out, and a status-pill renderer whose params were left out goes with them, so the column falls
 * back to plain text instead of calling a function its app does not have.
 */
const withoutDisplayFactories = (column) => {
  if (!column || typeof column !== 'object') return column;
  const kept = Object.fromEntries(
    Object.entries(column).filter(([, value]) => !callsDisplayFactory(value)),
  );
  if (kept.cellRenderer === 'statusPill' && !kept.cellRendererParams) delete kept.cellRenderer;
  return kept;
};

const columnsFor = (framework, columns) =>
  framework === FRAMEWORK_REACT_ALIAS || !Array.isArray(columns)
    ? columns
    : columns.map(withoutDisplayFactories);

// The entity-manager menu props, as the enum members their React props are typed with.
const CRUD_MENU_STYLES = { 'actions-vertical': 'ActionsVertical', 'actions-horizontal': 'ActionsHorizontal' };
const CRUD_MENU_POSITIONS = { column: 'Column', top: 'Top', bottom: 'Bottom', action: 'Action', none: 'None' };

/**
 * A custom action's `disabled` check, `disabledUnless('STATUS', ['NEW', 'OPEN'], 'ORDER.STATUS')`, from
 * Create's `disabledUnless: { field, oneOf, enumKey? }`, or undefined when the action has none. The enum
 * key, when Create gives one, makes the row's value read against that enum alone.
 */
const disabledJsFor = (disabledUnless) => {
  const field = disabledUnless?.field;
  const oneOf = Array.isArray(disabledUnless?.oneOf)
    ? disabledUnless.oneOf.filter((value) => typeof value === 'string')
    : [];
  if (typeof field !== 'string' || !field || !oneOf.length) return undefined;
  const enumKey = disabledUnless?.enumKey;
  const key = typeof enumKey === 'string' && enumKey ? `, ${toJsStringLiteral(enumKey)}` : '';
  return `disabledUnless(${toJsStringLiteral(field)}, [${oneOf.map(toJsStringLiteral).join(', ')}]${key})`;
};

const DEFAULT_CONFIRM_MESSAGE = 'Are you sure you want to proceed?';

const formatCustomEvents = (customEvents) => {
  if (!customEvents) return;

  return customEvents.map(event => ({
    ...event,
    // An action that acts on no row (a bulk insert, an import) says `requiresSelection: false`;
    // everything else needs a selected row, which is the platform's own reading of the flag.
    requiresSelectionJs: event.requiresSelection === false ? 'false' : 'true',
    disabledJs: disabledJsFor(event.disabledUnless),
    // Always a real boolean: the templates emit `hasForm: {{this.hasForm}},`
    // and an omitted flag would otherwise render `hasForm: ,`.
    hasForm: !!event.hasForm,
    uischema: event.hasForm ? formatJSONValue(event.uischema) : undefined,
    defaultValues: event.defaultValues ? formatJSONValue(event.defaultValues) : undefined,
    // Ready-made JS string literals (quotes included) for the sites that emit
    // JS rather than markup. Handlebars can only HTML-escape or not escape at
    // all, and neither is correct for a JS literal: `{{ }}` turns `'` into
    // `&#x27;` and `{{{ }}}` leaves the apostrophe to terminate the string.
    tooltipJs: event.tooltip ? toJsStringLiteral(event.tooltip) : undefined,
    confirmSubmitMessageJs: event.confirmSubmit
      ? toJsStringLiteral(event.confirmSubmit.message || DEFAULT_CONFIRM_MESSAGE)
      : undefined,
  }));
};

const formatRouteData = (framework, route) => {
  const layoutKey = route?.layoutKey || `${route.name}_${Date.now()}`;
  const layoutType =
    framework === FRAMEWORK_ANGULAR_ALIAS
      ? 'tabs-panel'
      : route?.layoutType || getLayoutType(route);

  let FDC3EventHandlersEnabled = false;
  const tiles = route.tiles?.map((tile, index) => {
    const config = tile.config || {};
    const metadata = tile.metadata || {};
    const componentType = COMPONENT_TYPE[tile.type];
    const componentName = `${route.name}-${tile.title.replace(/[^0-9a-z]/gi, '')}-${componentType}`;
    const todo = metadata?.todo && getFormattedTodo(metadata.todo);
    const comment = metadata?.comment && getFormattedComment(metadata.comment);

    const {
      createFormUiSchema,
      updateFormUiSchema,
      filterFormUiSchema,
      uischema,
      customEvents,
      eventing,
    } = config;
    const columns = columnsFor(framework, config.columns);
    const gridOptions = config.gridOptions?.columns
      ? { ...config.gridOptions, columns: columnsFor(framework, config.gridOptions.columns) }
      : config.gridOptions;

    const isSmartForm = tile.type === 'smart-form';

    // A smart-form IS a create form, so `createFormUiSchema` and `uischema` name the
    // same thing there. Normalise to `uischema` — the key every framework's form
    // partial actually consumes — so the schema is wired into the form instead of
    // being emitted as an unread constant (and so both keys together cannot emit
    // two `createFormSchema` exports).
    const effectiveUischema = isSmartForm ? uischema || createFormUiSchema : uischema;
    const effectiveCreateFormUiSchema = isSmartForm ? undefined : createFormUiSchema;

    // Permission code the whole tile is gated on, or null when it always renders.
    // A smart-form has no read-only mode, so it is gated on updateRight; every
    // other tile type renders for view-only users and uses updateRight solely to
    // disable its CRUD affordances.
    const { viewRight, updateRight } = config.permissions || {};
    const wholeTileRight = viewRight || (isSmartForm ? updateRight : undefined) || null;
    // `getViewUpdateRightComponent(getUser(), code)` is needed by the whole-tile
    // gate and by the entity-manager CRUD props; emitting it anywhere else would
    // leave unused imports behind.
    const usesPermissionHelper =
      !!wholeTileRight ||
      !!(
        tile.type === 'entity-manager' &&
        updateRight &&
        (config.createEvent || config.updateEvent || config.deleteEvent)
      );

    // An FDC3 marker can sit on any grid handler (onRowClicked, onCellClicked, ...)
    // in either gridOptions or columns, so detect it from the serialised output —
    // exactly what the templates' `ifContains ... 'sendEventOnChannel'` guards see.
    const serialisedGridOptions = gridOptionsSerializer(gridOptions);
    const serialisedColumns = gridColumnsSerializer(columns);
    if (
      serialisedGridOptions?.includes(FDC3_EVENT_FACTORY) ||
      serialisedColumns?.includes(FDC3_EVENT_FACTORY)
    ) {
      FDC3EventHandlersEnabled = true;
    }

    const formattedCustomEvents = formatCustomEvents(customEvents);
    const isEntityManager = tile.type === 'entity-manager';
    // The create form takes the parent's fields from the row the page's master tile selected, as the
    // listener's mappings name them, so a detail grid never asks for the parent it already shows. Only
    // when Create asks (`createDefaultsFromSelection`): a listener alone filters the grid, and must not
    // hold Add back until a row is picked.
    const listenerMappings = eventing?.listener?.mappings || [];
    const createDefaults = !!(
      isEntityManager &&
      config.createEvent &&
      config.createDefaultsFromSelection === true &&
      listenerMappings.length
    );
    // Every grid starts from the app's column sizing (`gridDefaults` in the app's components file), and a
    // tile's own options win over it key by key. An entity manager set to `sizeColumnsToFit: false`
    // takes none, so its columns keep their configured widths (AG Grid's 200px when none is given).
    const noAutoSize = isEntityManager && config.sizeColumnsToFit === false;
    const crudMenuStyle = isEntityManager ? CRUD_MENU_STYLES[config.crudMenuStyle] : undefined;
    const crudMenuPosition = isEntityManager ? CRUD_MENU_POSITIONS[config.crudMenuPosition] : undefined;
    const usesDatasourceConfig =
      (tile.type === 'entity-manager' || tile.type === 'grid-pro') &&
      !!(config.snapshot || config.reqrep || eventing?.listener);
    // One import from the app's src/utils for everything the component itself calls.
    const enumChart = tile.type === 'chart' && typeof config.groupByEnum === 'string' && !!config.groupByEnum;
    // A chart grouped by a link to another table (a security's ISIN) shows each group by that table's
    // name field, as Create names it: `groupByLink: { table, key, label }`.
    const link = config.groupByLink;
    const linkChart =
      tile.type === 'chart' &&
      !enumChart &&
      !!(link && link.table && link.key && link.label && link.label !== link.key);
    const componentUtilsNames = [
      tile.type === 'chart' && 'compactNumber',
      enumChart && 'enumColorOf',
      enumChart && 'enumLabelOf',
      linkChart && 'useLinkLabels',
      usesPermissionHelper && 'getViewUpdateRightComponent',
    ].filter(Boolean);
    // One import from @genesislcap/foundation-entity-management for everything the tile names.
    const entityManagementImports = [
      crudMenuStyle && 'ActionsMenuStyle',
      crudMenuPosition && 'CrudMenuPosition',
      usesDatasourceConfig && 'DatasourceConfiguration',
    ].filter(Boolean);

    return {
      ...tile,
      componentName,
      componentType,
      // JS string literal (quotes included) for the flexlayout tab names, which
      // are emitted into a TS object rather than into markup.
      titleJs: toJsStringLiteral(tile.title),
      config: {
        ...config,
        index,
        wholeTileRight,
        usesPermissionHelper,
        gridOptions: serialisedGridOptions,
        useOnlyTemplateCols: !!gridOptions?.columns,
        noAutoSize,
        createFormUiSchema: formatJSONValue(effectiveCreateFormUiSchema),
        updateFormUiSchema: formatJSONValue(updateFormUiSchema),
        filterFormUiSchema: formatJSONValue(filterFormUiSchema),
        uischema: formatJSONValue(effectiveUischema),
        columns: serialisedColumns,
        columnsUtilsImport: utilsImportFor(serialisedColumns),
        gridOptionsUtilsImport: utilsImportFor(serialisedGridOptions),
        customEvents: formattedCustomEvents,
        eventsDisabledUnless: !!formattedCustomEvents?.some((event) => event.disabledJs),
        crudMenuStyle,
        crudMenuPosition,
        createDefaults,
        entityManagementImports: entityManagementImports.length
          ? entityManagementImports.join(', ')
          : undefined,
        componentUtilsImport: componentUtilsNames.length
          ? printImport(componentUtilsNames, '../../../utils')
          : undefined,
        groupByEnumJs:
          typeof config.groupByEnum === 'string' && config.groupByEnum
            ? toJsStringLiteral(config.groupByEnum)
            : undefined,
        groupByLinkJs: linkChart
          ? [link.table, link.key, link.label].map(toJsStringLiteral).join(', ')
          : undefined,
        eventing: {
          publishEventName: eventing?.publishEventName || null,
          listener: eventing?.listener || null,
        },
      },
      metadata: {
        ...metadata,
        todo,
        comment
      }
    };
  });

  return {
    ...route,
    icon: route.icon || 'cog',
    layoutType,
    layoutKey,
    tiles,
    FDC3EventHandlersEnabled,
  };
};

module.exports = formatRouteData;
