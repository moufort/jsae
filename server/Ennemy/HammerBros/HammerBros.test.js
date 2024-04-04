import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import hammerBros from './HammerBros.js'
import player from '../../Player/Player.js';
import hammer from './Hammer/Hammer.js'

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

	it('should move all hammer Shoot', () => {
		const ennemyTest = new hammerBros();
		const ennemyShoot1 = new hammer(500, 200);
		ennemyShoot1.speed = 3;
		const ennemyShoot2 = new hammer(400, 200);
		ennemyShoot2.speed = 3;
		playerTest.shootList = [ennemyShoot1, ennemyShoot2];
		playerTest.moveAllShoot();
		assert.deepStrictEqual(playerTest.shootList[0].position[0], 497);
		assert.deepStrictEqual(playerTest.shootList[1].position[0], 397);
	});
});