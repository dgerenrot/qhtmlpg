var SUPPORTED_NODE_RANGE = '^22.22.2 || ^24.15.0 || >=26.0.0';

function isAtLeast(version, minimum) {
	for (var i = 0; i < minimum.length; i++) {
		if (version[i] > minimum[i]) {
			return true;
		}
		if (version[i] < minimum[i]) {
			return false;
		}
	}

	return true;
}

module.exports = function checkNodeVersion(version) {
	var match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version || '');
	var supported = false;

	if (match) {
		var parsedVersion = [
			Number(match[1]),
			Number(match[2]),
			Number(match[3])
		];

		supported = (parsedVersion[0] === 22 && isAtLeast(parsedVersion, [22, 22, 2]))
			|| (parsedVersion[0] === 24 && isAtLeast(parsedVersion, [24, 15, 0]))
			|| parsedVersion[0] >= 26;
	}

	if (!supported) {
		throw new Error(
			'qhtmlpg requires Node.js ' + SUPPORTED_NODE_RANGE
			+ '. You are running ' + (version ? 'v' + version : 'an unknown version')
			+ '. Please upgrade to a supported Node.js release.'
		);
	}
};
