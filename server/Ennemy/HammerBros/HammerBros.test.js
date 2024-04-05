import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import hammerBros from './HammerBros.js';
import player from '../../Player/Player.js';
import hammer from './Hammer/Hammer.js';

describe('Hammer Bros', () => {
	it('should change Hammer Bros position', () => {
		const ennemyTest = new hammerBros();
		ennemyTest.speed = 3;
		ennemyTest.position = [500, 200];

		const playerTest = new player('player1', '', '');
		playerTest.position = [200, 300];
		ennemyTest.move(playerTest);
		assert.deepStrictEqual(ennemyTest.position, [500, 203]);
	});

	it('should Hammer Bros shoot', () => {
		const ennemyTest = new hammerBros();
		ennemyTest.speed = 3;
		ennemyTest.position = [500, 200];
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
		ennemyTest.shootList = [ennemyShoot1, ennemyShoot2];
		ennemyTest.moveAllShoot();
		assert.deepStrictEqual(ennemyTest.shootList[0].position[0], 497);
		assert.deepStrictEqual(ennemyTest.shootList[1].position[0], 397);
	});

	it('should destroy hammer bros Shoot when they are out of screen', () => {
		const ennemyTest = new hammerBros();
		const ennemyShoot1 = new hammer(-100, 200);
		const ennemyShoot2 = new hammer(500, 200);
		ennemyTest.shootList.push(ennemyShoot1);
		ennemyTest.shootList.push(ennemyShoot2);
		ennemyTest.destroyShootOutOfScreen();
		assert.deepStrictEqual(ennemyTest.shootList, [ennemyShoot2]);
	});
});
