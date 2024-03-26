import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import shoot from './EnnemyShoot.js';

describe('EnnemyShoot', () => {
	it('should change ennemy shoot position', () => {
		const shootTest = new shoot(200);
		shootTest.speed = 3;
		shootTest.move();
		assert.deepStrictEqual(shootTest.position, [3, 200]);
	});
});
