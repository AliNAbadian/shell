const path = require('path');
const { rspack } = require('@rspack/core');
const ReactRefreshPlugin = require('@rspack/plugin-react-refresh');

const isProduction = process.env.NODE_ENV === 'production';

// Remote URLs – use env vars when each app is in its own repo/deployment
const REMOTE_INVENTORY_URL = process.env.REMOTE_INVENTORY_URL || 'http://localhost:3001';
const REMOTE_FINANCE_URL = process.env.REMOTE_FINANCE_URL || 'http://localhost:3002';

/** @type {import('@rspack/core').Configuration} */
module.exports = {
  entry: './src/index.tsx',
  context: __dirname,
  output: {
    uniqueName: 'erp-shell',
    publicPath: 'auto',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.(tsx?|jsx?)$/,
        include: path.resolve(__dirname, 'src'),
        use: {
          loader: 'builtin:swc-loader',
          options: {
            jsc: {
              parser: {
                syntax: 'typescript',
                tsx: true,
              },
              transform: {
                react: {
                  runtime: 'automatic',
                  refresh: !isProduction,
                },
              },
            },
          },
        },
      },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({
      template: './public/index.html',
    }),
    new rspack.container.ModuleFederationPlugin({
      name: 'shell',
      remotes: {
        remote_inventory: `remote_inventory@${REMOTE_INVENTORY_URL}/remoteEntry.js`,
        remote_finance: `remote_finance@${REMOTE_FINANCE_URL}/remoteEntry.js`,
      },
      shared: {
        react: { singleton: true, requiredVersion: false, eager:true },
        'react-dom': { singleton: true, requiredVersion: false, eager:true },
        'react-router-dom': { singleton: true, requiredVersion: false, eager:true },
      },
    }),
    !isProduction && new ReactRefreshPlugin(),
  ].filter(Boolean),
  devServer: {
    port: 3000,
    hot: true,
    historyApiFallback: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
};
