const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

config.resolver.sourceExts.push('sql');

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
