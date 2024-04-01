import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import hammer from './Hammer.js';

describe('Hammer', () => {
	it('should change hammer position', () => {
		const hammerTest = new hammer(100, 100);
		hammerTest.speed = 3;
		hammerTest.move();
		assert.deepStrictEqual(hammerTest.position, [97, 100]);
	});
});
