const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const path = require('path');

const { version: ZENBOARDS_VERSION } = require( './package.json' );

const config = {
    ...defaultConfig,
    entry: {
        app: path.resolve(__dirname, 'dev_zenboards/app.js'),
    },
    output: {
        filename: `[name].${ZENBOARDS_VERSION}.js`,
        path: path.resolve(__dirname, 'assets/build'),
    },
    plugins: [...defaultConfig.plugins, new CleanWebpackPlugin()],
    resolve: {
		alias: {
			...defaultConfig.resolve.alias,
			'@ZComponents': path.resolve(
				__dirname,
				'dev_zenboards/components/'
			),
			'@ZContainers': path.resolve(
				__dirname,
				'dev_zenboards/containers/'
			),
			'@ZRedux': path.resolve( __dirname, 'dev_zenboards/redux/' ),
			'@ZUtils': path.resolve( __dirname, 'dev_zenboards/utils/' ),
			'@ZHooks': path.resolve( __dirname, 'dev_zenboards/hooks/' ),
		},
	},
};

module.exports = config;
