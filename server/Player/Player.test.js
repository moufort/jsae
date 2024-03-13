import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import player from './Player.js';

describe('player', () => {
	it('should player position change', () => {

        const playerTest = new player("player1", "");
        playerTest.move("ArrowDown");
        playerTest.move("ArrowRight");
		assert.deepStrictEqual(playerTest.position, [playerTest.speed,playerTest.speed]);
	});
});
