const versions = require('./versions.json');
// What the pinned @genesislcap/ai-assistant reads: the kinds and resource fields the chat writer passes
// on. CI proves it against that assistant's GENESIS_AI_CONSUMES (C-15A.6 S-6).
const aiConsumer = require('./ai-consumer.json');
// The models the AI chat proxy lets a request ask for, per vendor and tier. The ONE copy in the seed:
// .genx/scripts/check-ai-tiers.mjs fails CI when it is not foundation-ui's DEFAULT_AI_TIERS at the
// pinned UI version, and check-ai-emission.sh reads it too.
const aiModels = require('./ai-models.json');
const fs = require('fs');
const path = require('path');
const {
  DIRS_MAP,
  DIR_CLIENT_MAIN_ALIAS,
  DIR_CLIENT_TEMP_ALIAS,
  FRAMEWORKS_DIR_MAP,
} = require('./static');
const {
  excludeFrameworks,
  formatRouteData,
  generateRoute,
  generateCsv,
  getCombinedCsvData,
  registerPartials,
  validateRoute,
  deleteGradleWrappers,
  generateStore,
  fontUtils,
  mcpConfig,
  mcpServerTemplate,
  toModalThemeFormat,
  enumDisplayJs,
  enumPaletteJs,
} = require('./utils');

/**
 * Signature is `async (data: inquirer.Answers, utils: SeedConfigurationUtils)`
 */
module.exports = async (data, utils) => {
  // populate additional data fields
  data.pkgName = data.appName.replace(/[\W_]/g, '').toLowerCase();
  data.rootElement = `${data.pkgName}-root`;
  data.localGenId = data.appName.toUpperCase().replace(/-/g, '_');
  data.applicationVersionWeb = data.applicationVersion.split('-').shift();
  data.versions = versions;

  registerPartials(utils, data.framework);
  const formatRouteDataForFramework = formatRouteData.bind(
    this,
    data.framework,
  );
  data.routes = data.routes
    .filter(validateRoute)
    .map(formatRouteDataForFramework);
  // Whether any route checks a view right: the web-components router injects Auth only then, since
  // an injected member nothing reads fails the generated app's lint (oxlint 1.98,
  // no-unused-private-class-members).
  data.routesCheckPermissions = data.routes.some((route) => !!route?.permissions?.viewRight);

  // AI chat — ONE gate for everything the feature emits, server and client alike.
  //
  // `data.ui` here IS the project's ui.config (the generator passes it as the `ui` argument), so the
  // block is `data.ui.ai`, not `data.ui.config.ai`: gated on the latter it would silently never
  // fire. React only, because the panel is React only, and the server endpoint follows the same
  // gate — an endpoint with no panel to call it would be a router compile risk with no user.
  //
  // The vendor is looked up by name, never by elimination: a vendor this seed has no models for fails
  // generation rather than starting the panel on a vendor the proxy cannot serve. The schema's default
  // vendor is anthropic (R-7), Create's own default since GENC-2049.
  const aiEnabled = !!data.ui?.ai?.enabled && data.framework === 'react';
  const aiVendor = data.ui?.ai?.vendor ?? 'anthropic';
  const aiVendorModels = Object.hasOwn(aiModels, aiVendor) ? aiModels[aiVendor] : undefined;
  if (aiEnabled && !aiVendorModels) {
    throw new Error(
      `AI chat: vendor '${aiVendor}' has no models in .genx/ai-models.json (it has: ${Object.keys(aiModels).join(', ')})`,
    );
  }
  data.AI = {
    enabled: aiEnabled,
    // The vendor the panel starts on when its key is set; the proxy serves every vendor, and the panel
    // may use any whose key is set on the server (GET /gwf/ai-service/vendor).
    vendor: aiVendor,
    // Its key's environment variable, for the README.
    keyName: `AI_${aiVendor.toUpperCase()}_API_KEY`,
    vendorUpper: aiVendor.toUpperCase(),
    // Every vendor's models, one per tier (low, high, reasoning), from .genx/ai-models.json, which CI
    // holds to foundation-ui's DEFAULT_AI_TIERS: the proxy allows each vendor's own list on its own
    // endpoint.
    models: Object.fromEntries(
      Object.entries(aiModels).map(([vendor, tiers]) => [vendor, Object.values(tiers).join(',')]),
    ),
    maxOutputTokens: 16000,
  };

  // MCP server — ONE gate for everything it emits: its two scripts, the two system-definition items
  // that start it, and the README section. The block is `data.ui.mcp`, for the same reason as the AI
  // chat's above. It is server only, so no framework gates it.
  data.MCP = mcpConfig(data.ui?.mcp, versions.GSF);

  // FDC3 — every app ships the helper (src/utils/fdc3.ts, re-exported from utils/index.ts) and
  // @genesislcap/foundation-fdc3, like the AI chat's package: a page can broadcast without the project
  // turning listening on first, turning it off never breaks a page's import, and package.json never
  // changes with the setting. Only the channel listeners follow `ui.fdc3.channels`.
  data.FDC3 = {
    channels: data.ui?.fdc3?.channels || [],
  };

  if (data.designTokens && Object.keys(data.designTokens).length > 0) {
    try {
      const frameworkDir = FRAMEWORKS_DIR_MAP.get(data.framework);
      const templateFile = path.join(__dirname, '..', DIR_CLIENT_TEMP_ALIAS, frameworkDir, 'src/styles/default.theme.json');
      // Legacy designTokens payloads are converted to the modal theme format; modal payloads pass through verbatim
      const jsonContent = JSON.stringify(toModalThemeFormat(data.designTokens), null, 2);
      const templateDir = path.dirname(templateFile);
      if (!fs.existsSync(templateDir)) {
        fs.mkdirSync(templateDir, { recursive: true });
      }
      fs.writeFileSync(templateFile, `${jsonContent}\n`);
    } catch (err) {
      console.warn('Failed to write designTokens to template:', err?.message || err);
    }
  }

  // Handle header logo copy
  if (data.headerLogo && data.headerLogo.trim() !== '') {
    try {
      const sourcePath = path.resolve(data.headerLogo);
      if (!fs.existsSync(sourcePath)) {
        console.warn(`Header logo file not found: ${sourcePath}`);
      } else {
        const ext = path.extname(sourcePath);
        const frameworkDir = FRAMEWORKS_DIR_MAP.get(data.framework);
        let targetDir;

        // Angular uses src/assets, others use public
        if (data.framework === 'angular') {
          targetDir = path.join(__dirname, '..', DIR_CLIENT_TEMP_ALIAS, frameworkDir, 'src/assets');
        } else {
          targetDir = path.join(__dirname, '..', DIR_CLIENT_TEMP_ALIAS, frameworkDir, 'public');
        }

        // Ensure target directory exists
        if (!fs.existsSync(targetDir)) {
          fs.mkdirSync(targetDir, { recursive: true });
        }

        const targetPath = path.join(targetDir, `header-logo${ext}`);
        fs.copyFileSync(sourcePath, targetPath);

        // Store the logo source path for templates
        data.headerLogoSrc = `./header-logo${ext}`;

        console.log(`Header logo copied to: ${targetPath}`);
      }
    } catch (err) {
      console.warn('Failed to copy header logo:', err?.message || err);
    }
  }

  // Handle custom fonts
  if (data.customFonts && data.customFonts.trim() !== '') {
    try {
      const customFontsObj = typeof data.customFonts === 'string'
        ? JSON.parse(data.customFonts)
        : data.customFonts;

      const processedFonts = fontUtils.processFontFiles(customFontsObj);

      if (processedFonts) {
        const { fontFamily, fontData } = processedFonts;
        const frameworkDir = FRAMEWORKS_DIR_MAP.get(data.framework);

        // Set data immediately so templates can use it even if file copy fails
        data.fontFamily = fontFamily;
        data.fontData = fontData;

        // Determine target directory
        let targetDir;
        if (data.framework === 'angular') {
          targetDir = path.join(__dirname, '..', DIR_CLIENT_TEMP_ALIAS, frameworkDir, 'src/assets/fonts');
        } else {
          targetDir = path.join(__dirname, '..', DIR_CLIENT_TEMP_ALIAS, frameworkDir, 'public/fonts');
        }

        // Create directory
        if (!fs.existsSync(targetDir)) {
          fs.mkdirSync(targetDir, { recursive: true });
        }

        // Copy font files
        customFontsObj.files.forEach((fontPath, index) => {
          const sourcePath = path.resolve(fontPath.trim());

          if (fs.existsSync(sourcePath)) {
            const fileName = path.basename(sourcePath);
            const targetPath = path.join(targetDir, fileName);
            fs.copyFileSync(sourcePath, targetPath);
            console.log(`Font copied: ${fileName}`);
          } else {
            console.warn(`Font file not found: ${sourcePath}`);
          }
        });
      }
    } catch (err) {
      console.warn('Failed to process custom fonts:', err?.message || err);
    }
  }

  excludeFrameworks(data.framework);

  const frameworkDir = FRAMEWORKS_DIR_MAP.get(data.framework);
  const utilsDir = frameworkDir === 'angular' ? 'src/app/utils' : 'src/utils';
  utils.writeFileWithData(
    path.resolve(__dirname, `../client/${utilsDir}/fdc3.ts`),
    data,
    path.resolve(__dirname, `templates/${frameworkDir}/fdc3.ts.hbs`),
  );

  // Enum display — the label and tone of every enum value, keyed `ENTITY.FIELD`, which grids, charts
  // and custom screens read through src/utils/display.ts. React only, like the helpers that read it.
  // Always written, so the helpers' import holds for a project with no enums.
  if (data.framework === 'react') {
    utils.writeFileWithData(
      path.resolve(__dirname, '../client/src/utils/enum-display.ts'),
      {
        enumDisplayJs: enumDisplayJs(data.ui?.display?.enums, data.ui?.display?.palette),
        enumPaletteJs: enumPaletteJs(data.ui?.display?.palette),
      },
      path.resolve(__dirname, 'templates/react/enum-display.ts.hbs'),
    );
  }

  generateStore(data.routes, utils, data.framework);

  data.routes.forEach((route) => {
    generateRoute(route, utils, data.framework);
  });

  data.csv
    .map((entity) => getCombinedCsvData(entity))
    .forEach((entity) => {
      generateCsv(entity, utils);
    });


  // The chat proxy. It declares the AI_CHAT right but does not seed it: the project's rights files
  // belong to the generator that sends them, and a second writer here would be overwritten by the
  // csv loop above anyway (RIGHT, PROFILE and PROFILE_RIGHT arrive with no mode, so they replace).
  if (data.AI.enabled) {
    const appModule = path.resolve(__dirname, '../server/{{appName}}-app/src/main/genesis');
    utils.writeFileWithData(
      path.join(appModule, 'scripts/ai-service-web-handler.kts'),
      data,
      path.resolve(__dirname, 'templates/server/ai-service-web-handler.kts.hbs'),
    );
  }

  // The MCP server's two scripts: what it exposes, and the server itself from this GSF line's
  // template. Its process is started by two items in cfg/genesis-system-definition.kts, under the same
  // gate, because that is the one system definition no generator rewrites.
  if (data.MCP.enabled) {
    const scripts = path.resolve(__dirname, '../server/{{appName}}-app/src/main/genesis/scripts');
    utils.writeFileWithData(
      path.join(scripts, '{{appName}}-mcp.kts'),
      data,
      path.resolve(__dirname, 'templates/server/mcp/mcp.kts.hbs'),
    );
    utils.writeFileWithData(
      path.join(scripts, '{{appName}}-mcp-server.kts'),
      data,
      mcpServerTemplate(data.MCP.line),
    );
  }

  // The chat panel's configuration as Create resolved it (C-8). Only what the pinned assistant reads is
  // copied, as .genx/ai-consumer.json declares it (C-15A.6 S-1): a resource of any other kind, and any
  // other key on a resource, is dropped and said. A customCode is rebuilt from the two values the
  // assistant reads, and only an insert, modify or delete keeps it (C-18.D.5); references are rebuilt
  // the same way, and only an insert or a modify keeps them (C-17.5); and a row action's key, inputs
  // and effects are rebuilt from theirs (C-18.8.3). So nothing else in the payload can reach a file in
  // the customer's app. Genx runs every .json file through Handlebars after
  // this, so each `{{` is written as the JSON escape `\u007b\u007b`: it parses back to `{{`, and leaves
  // Handlebars nothing to expand.
  if (data.AI.enabled) {
    const { enabled, vendor, tier, systemPrompt, resources } = data.ui.ai;
    const passed = `passed to @genesislcap/ai-assistant ${versions.UI}`;
    const projectedCode = ({ op, customCode: code }) => {
      if (!code || !['insert', 'modify', 'delete'].includes(op)) return undefined;
      const names = Array.isArray(code.alsoWrites) ? code.alsoWrites : [];
      const alsoWrites = names.filter((name) => typeof name === 'string');
      // A list that had to be cut is not complete, whatever it says.
      const whole = Array.isArray(code.alsoWrites) && alsoWrites.length === names.length;
      return { alsoWrites, listComplete: whole && code.listComplete === true };
    };
    // A list rebuilt item by item. Absent stays absent; a value that is not a list, or an item that is
    // not an object, becomes null, which the assistant refuses rather than reads.
    const isObject = (value) => !!value && typeof value === 'object' && !Array.isArray(value);
    const listOf = (value, each) => {
      if (value === undefined) return undefined;
      if (!Array.isArray(value)) return null;
      return value.map((item) => (isObject(item) ? each(item) : null));
    };
    const projectedReferences = ({ op, references }) =>
      op === 'insert' || op === 'modify'
        ? listOf(references, ({ resource, fields }) => ({
            resource,
            fields: fields == null ? [] : listOf(fields, ({ field, targetField }) => ({ field, targetField })),
          }))
        : undefined;
    // A row action's fields: shape and entity as given, and each list rebuilt (C-18.8.3). A key is
    // kept only where it names a row, on a custom event, a modify or a delete (C-19); anywhere else
    // the assistant would leave the whole resource out over it, so it is not written.
    const rowFields = {
      key: (key, { op }) => {
        if (key === undefined || !['custom', 'modify', 'delete'].includes(op)) return undefined;
        return Array.isArray(key) ? key.filter((name) => typeof name === 'string') : null;
      },
      inputs: (inputs) => listOf(inputs, ({ field, required }) => ({ field, required })),
      effects: (effects) => listOf(effects, ({ op, table }) => ({ op, table })),
    };
    const kept = [];
    for (const resource of resources || []) {
      if (!aiConsumer.kinds.includes(resource.kind)) {
        console.warn(`ai: dropped resource ${resource.name} — kind ${resource.kind} is not ${passed}`);
        continue;
      }
      for (const key of Object.keys(resource).filter((key) => !aiConsumer.resourceFields.includes(key))) {
        console.warn(`ai: dropped ${key} on ${resource.name} — not ${passed}`);
      }
      const copy = Object.fromEntries(
        aiConsumer.resourceFields.filter((key) => key in resource).map((key) => [key, resource[key]]),
      );
      // Left undefined, it is not written at all.
      if ('customCode' in copy) copy.customCode = projectedCode(resource);
      if ('references' in copy) copy.references = projectedReferences(resource);
      for (const [field, rebuilt] of Object.entries(rowFields)) {
        if (field in copy) copy[field] = rebuilt(resource[field], resource);
      }
      kept.push(copy);
    }
    const config = { enabled, vendor, tier, systemPrompt, resources: kept };
    const file = path.resolve(__dirname, '../client/src/ai/generated/ai-config.json');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const json = JSON.stringify(config, null, 2).replace(/\{\{/g, '\\u007b\\u007b');
    fs.writeFileSync(file, `${json}\n`);

    // The panel's code, copied as written. Genx renders these once more like any other file, so they
    // hold no Handlebars and come out unchanged.
    const templates = path.resolve(__dirname, 'templates/react/ai');
    const clientSrc = path.resolve(__dirname, '../client/src');
    [
      ['pbc-elements.ts.hbs', 'pbc/ai-assistant/elements.ts'],
      ['assistant-host.ts.hbs', 'ai/generated/assistant-host.ts'],
      ['assistant.ts.hbs', 'ai/generated/assistant.ts'],
      ['extensions.ts.hbs', 'ai/extensions/index.ts'],
    ].forEach(([template, target]) => {
      fs.mkdirSync(path.dirname(path.join(clientSrc, target)), { recursive: true });
      fs.copyFileSync(path.join(templates, template), path.join(clientSrc, target));
    });
  }

  if (data.excludeGradleWrapper) {
    deleteGradleWrappers();
  }
};
