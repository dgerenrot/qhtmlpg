var assert = require('assert');
var checkNodeVersion = require('./src/utils/check_node_version');

['18.20.0', '20.19.0', '22.22.1', '24.14.0', '25.0.0'].forEach(function (version) {
	assert.throws(function () {
		checkNodeVersion(version);
	}, /requires Node.js .*You are running v/);
});

['22.22.2', '24.15.0', '26.0.0', '27.0.0'].forEach(function (version) {
	assert.doesNotThrow(function () {
		checkNodeVersion(version);
	});
});
