const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// drizzle-orm ships ESM whose internal relative imports carry an explicit
// `.js` extension (e.g. `export * from "./utils.js"`). With package exports
// enabled, Metro looks `./utils.js` up in the exports map, where only `./utils`
// exists, and fails. Strip the extension for those imports only, so packages
// that genuinely need exports (such as @expo/log-box) keep working.
const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  const resolve = defaultResolveRequest || context.resolveRequest;
  if (
    typeof moduleName === 'string' &&
    /^\.\//.test(moduleName) &&
    moduleName.endsWith('.js') &&
    typeof context?.originModulePath === 'string' &&
    context.originModulePath.includes('drizzle-orm')
  ) {
    try {
      return resolve(context, moduleName.replace(/\.js$/, ''), platform);
    } catch {
      // fall through to default
    }
  }
  return resolve(context, moduleName, platform);
};

module.exports = config;
