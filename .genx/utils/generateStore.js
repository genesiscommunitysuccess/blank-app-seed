const { dirname, join, resolve } = require('node:path');
const makeDirectory = require('./makeDirectory');
const {
  FRAMEWORK_WEB_COMPONENTS_ALIAS,
  FRAMEWORK_ANGULAR_ALIAS,
  FRAMEWORK_REACT_ALIAS,
  DIR_TEMPLATE_BY_FRAMEWORK,
} = require('../static');

const getStorePathByFramework = (framework) => {
  if (framework === FRAMEWORK_WEB_COMPONENTS_ALIAS) {
    return `../../client/src/store/store.ts`;
  }
  if (framework === FRAMEWORK_REACT_ALIAS) {
    return `../../client/src/store/store.ts`;
  }
  if (framework === FRAMEWORK_ANGULAR_ALIAS) {
    return `../../client/src/app/store/store.ts`;
  }
  return null;
};

const aggregateFromRoutes = (routes = []) => {
  const aggregation = routes.reduce(
    (acc, route) => {
      const routeEvents = Array.from(
        new Set(
          (route.tiles || [])
            .map((t) => t.config?.eventing?.publishEventName)
            .filter(Boolean)
            .concat(
              (route.tiles || [])
                .map((t) => t.config?.eventing?.listener?.eventName)
                .filter(Boolean),
            ),
        ),
      );

      const routeListeners = (route.tiles || [])
        .filter((t) => t.config?.eventing?.listener)
        .map((t) => ({
          tileName: t.title,
          eventName: t.config.eventing.listener.eventName,
          mappings: t.config.eventing.listener.mappings || [],
          // formatRouteData decides it: an entity manager with a create event, whose create form then
          // takes the mapped fields from the selected parent row.
          createDefaults: !!t.config.createDefaults,
        }));

      acc.events = Array.from(new Set(acc.events.concat(routeEvents)));
      acc.listeners = acc.listeners.concat(routeListeners);
      return acc;
    },
    { events: [], listeners: [] },
  );

  return aggregation;
};

const generateStore = (routesOrAggregation, { writeFileWithData }, framework) => {
  const { events = [], listeners = [] } = Array.isArray(routesOrAggregation)
    ? aggregateFromRoutes(routesOrAggregation)
    : (routesOrAggregation || {});
  const sourceTemplateDir = `../${DIR_TEMPLATE_BY_FRAMEWORK[framework]}`;
  const storeTemplate = `${sourceTemplateDir}/store.hbs`;
  const sliceTemplate = `${sourceTemplateDir}/slices/eventing.slice.hbs`;

  const storeTargetRelative = getStorePathByFramework(framework);
  if (!storeTargetRelative) return;

  const storeTarget = resolve(__dirname, storeTargetRelative);

  // Ensure target directories exist
  makeDirectory(dirname(storeTarget));

  // Write store.ts
  writeFileWithData(
    storeTarget,
    { events, listeners },
    resolve(__dirname, storeTemplate),
  );

  // Write slices/eventing.slice.ts next to store for all frameworks
  const sliceTarget = join(dirname(storeTarget), 'slices', 'eventing.slice.ts');
  makeDirectory(dirname(sliceTarget));
  writeFileWithData(
    sliceTarget,
    { events, listeners },
    resolve(__dirname, sliceTemplate),
  );
};

module.exports = generateStore;


