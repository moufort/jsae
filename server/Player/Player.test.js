import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import player from './Player.js';
import Shoot from './PlayerShoot/PlayerShoot.js';

describe('player', () => {
	it('should player position change', () => {
		const playerTest = new player('player1', '', '');
		playerTest.move(['ArrowRight', '', 'ArrowDown', '']);
		playerTest.speed = 3;
		assert.deepStrictEqual(playerTest.position, [3, 3]);
	});

	it(`shouldn't player position change outside screen`, () => {
		const playerTest = new player('player1', '', '');
		playerTest.move(['', 'ArrowLeft', '', 'ArrowUp']);
		playerTest.speed = 3;
		assert.deepStrictEqual(playerTest.position, [0, 0]);
	});

	it(`should player shoot`, () => {
		const playerTest = new player('player1', '', '');
		playerTest.heigth = 10;
		playerTest.width = 10;
		playerTest.shoot();
		assert.deepStrictEqual(playerTest.shootList.length, 1);
		assert.deepStrictEqual(playerTest.shootList[0].position, [10, 5]);
	});

	it('should destroy player Shoot when they are out of screen', () => {
		const playerTest = new player('test');
		playerTest.canvasHeigth = 2000;
		playerTest.canvasHeigth = 1000;
		const playerShoot1 = new Shoot(2500, 200);
		const playerShoot2 = new Shoot(400, 200);
		playerTest.shootList.push(playerShoot1);
		playerTest.shootList.push(playerShoot2);
		playerTest.destroyPlayerShootOutOfScreen();
		assert.deepStrictEqual(playerTest.shootList, [playerShoot2]);
	});
});
