import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import hammerBros from './HammerBros.js'
import player from '../Player/Player.js';

describe('Hammer Bros', () => {
	it('should change Hammer Bros position', () => {
		const shootTest = new hammerBros();
		shootTest.speed = 3;
		shootTest.position = [500,200];

        const playerTest = new player('player1', '', '');
        playerTest.position = [200,300];
		shootTest.move(playerTest);
		assert.deepStrictEqual(shootTest.position, [500, 203]);
	});
});