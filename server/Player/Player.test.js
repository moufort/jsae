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

	it(`shouldn player shoot`, () => {
		const playerTest = new player('player1', '', '');
		playerTest.heigth = 10;
		playerTest.width = 10;
		playerTest.shoot();
		assert.deepStrictEqual(playerTest.shootList.length, 1);
		assert.deepStrictEqual(playerTest.shootList[0].position, [10, 5]);
	});
});
