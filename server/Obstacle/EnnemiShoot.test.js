import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import player from './EnnemiShoot.js';

describe('EnnemiShoot', () => {
	it('should change ennemieShoot position', () => {
		const shoot = new Shoot(200);
		shoot.move();
		assert.deepStrictEqual(shoot.position, [500 - shoot.speed, 200]);
	});
});
