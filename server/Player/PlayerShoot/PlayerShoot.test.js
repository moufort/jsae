import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import shoot from './PlayerShoot.js';

describe('PlayerShoot', () => {
	it('should change player shoot position', () => {
		const shootTest = new shoot(0, 0);
		shootTest.speed = 3;
		shootTest.move();
		assert.deepStrictEqual(shootTest.position, [3, 0]);
	});
});
