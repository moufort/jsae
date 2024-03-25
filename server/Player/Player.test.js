import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import player from './Player.js';

describe('player', () => {
	it('should player position change', () => {
		const playerTest = new player('player1', '', '');
		playerTest.move(['ArrowRight', '', 'ArrowDown', '']);
		assert.deepStrictEqual(playerTest.position, [
			playerTest.speed,
			playerTest.speed,
		]);
	});

	it(`shouldn't player position change outside screen`, () => {
		const playerTest = new player('player1', '', '');
		playerTest.move(['', 'ArrowLeft', '', 'ArrowUp']);
		assert.deepStrictEqual(playerTest.position, [0, 0]);
	});
});
