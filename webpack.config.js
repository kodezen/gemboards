const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const path = require('path');

const { version: GEMBOARDS_VERSION } = require('./package.json');

const config = {
	...defaultConfig,
	cache: {
		type: 'filesystem',
		allowCollectingMemory: true,
		compression: 'gzip',
		buildDependencies: {
			config: [__filename], // invalidate cache when config changes
		},
		//cacheDirectory: path.resolve(__dirname, 'node_modules/.cache'),
	},
	entry: {
		app: path.resolve(__dirname, 'dev_gemboards/app.js'),
		admin: path.resolve(__dirname, 'dev_gemboards/admin.js'),
	},
	output: {
		filename: `[name].${GEMBOARDS_VERSION}.js`,
		path: path.resolve(__dirname, 'assets/build'),
	},
	plugins: [...defaultConfig.plugins, new CleanWebpackPlugin()],
	module: {
    ...defaultConfig.module,
    rules: [
      // 1. Clone existing rules from WP Scripts, but exclude react-datepicker
      ...defaultConfig.module.rules.map(rule => {
        if (rule.test && rule.test.toString().includes('css')) {
          return {
            ...rule,
            exclude: /node_modules\/react-datepicker/,
          };
        }
        return rule;
      }),

      // 2. Add a dedicated loader for react-datepicker.css
      {
        test: /react-datepicker\.css$/,
        use: ['style-loader', 'css-loader'],
      }
    ]
  },
	resolve: {
		alias: {
			...defaultConfig.resolve.alias,
			'@ZBComponents': path.resolve(
				__dirname,
				'dev_gemboards/components/'
			),
			'@ZBContainers': path.resolve(
				__dirname,
				'dev_gemboards/containers/'
			),
			'@ZBRedux': path.resolve(__dirname, 'dev_gemboards/redux/'),
			'@ZBUtils': path.resolve(__dirname, 'dev_gemboards/utils/'),
			'@ZBHooks': path.resolve(__dirname, 'dev_gemboards/hooks/'),
		},
	},
};

module.exports = config;
