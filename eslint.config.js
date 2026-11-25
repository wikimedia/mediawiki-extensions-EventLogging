'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

// Directories with their own config, which other configs don't apply to.
// These were directories with `"root": true` in .eslintrc.json.
const rootDirs = {
	modules: [ 'modules/**' ],
	tests: [ 'tests/qunit/**' ]
};

const modulesRules = {
	'no-redeclare': 'warn',
	'compat/compat': 'warn'
};

module.exports = defineConfig( [
	globalIgnores( [
		// Upstream code
		'modules/lib/metrics-platform/',

		// Build
		'docs/',
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// Gruntfile.js, etc.
	{
		ignores: Object.values( rootDirs ).flat(),
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: rootDirs.modules,
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		rules: modulesRules
	},
	{
		files: [ 'modules/**/*.yaml', 'modules/**/*.yml' ],
		rules: {
			'yml/no-empty-mapping-value': 'warn'
		}
	},

	// QUnit tests
	{
		files: rootDirs.tests,
		extends: [ wikimedia( 'qunit', 'client', 'jquery', 'mediawiki' ) ],
		rules: modulesRules
	}
] );
