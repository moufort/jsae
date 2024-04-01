import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import hammerBros from './HammerBros.js'
import player from '../../Player/Player.js';

describe('Hammer Bros', () => {
	it('should change Hammer Bros position', () => {
		const ennemyTest = new hammerBros();
		ennemyTest.speed = 3;
		ennemyTest.position = [500,200];

        const playerTest = new player('player1', '', '');
        playerTest.position = [200,300];
		ennemyTest.move(playerTest);
		assert.deepStrictEqual(ennemyTest.position, [500, 203]);
	});

    it('should Hammer Bros shoot', () => {
		const ennemyTest = new hammerBros();
		ennemyTest.speed = 3;
		ennemyTest.position = [500,200];
		ennemyTest.heigth = 10;
		ennemyTest.width = 10;
		ennemyTest.shoot();
		assert.deepStrictEqual(ennemyTest.shootList.length, 1);
		assert.deepStrictEqual(ennemyTest.shootList[0].position, [500, 205]);
	});
});