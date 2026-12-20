const path = require('path');
/** @type {import('next').NextConfig} */
module.exports = {
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: '20mb' } },
  webpack(config) { config.resolve.alias['@'] = path.resolve(__dirname); return config; },
};
