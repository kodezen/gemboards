const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const path = require('path');

const ZENBOARDS_VERSION = '0.0.1';

const config = {
    ...defaultConfig,
    entry: {
        app: path.resolve(__dirname, 'dev_zenboards/app.js'),
    },
    output: {
        filename: `[name].${ZENBOARDS_VERSION}.js`,
        path: path.resolve(__dirname, 'assets/build'),
    },
    plugins: [...defaultConfig.plugins, new CleanWebpackPlugin()]
};

module.exports = config;
