// D3 is imported as a module
import * as d3 from 'd3';

function resize() {
	console.log('Resize handler');
}

function init() {
	console.log('Make something awesome!');
}

export default { init, resize };
