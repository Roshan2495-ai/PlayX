const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Workaround for Windows node:sea error
// This prevents Metro from trying to resolve 'node:sea' as a file path
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
