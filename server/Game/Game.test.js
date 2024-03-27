import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import Game from './Game.js';
import Player from '../Player/Player.js';
import EnnemyShoot from '../Obstacle/EnnemyShoot.js';

describe('Game', () => {
	it('should had a colision between player and ennemie ', () => {
		const game = new Game();
		const player = new Player();
		player.position = [500, 50];
		player.heigth = 15;
		const ennemie = new EnnemyShoot(50);
		assert.deepStrictEqual(game.colisionPlayerAndEnnemy(player, ennemie), true);
	});

	it("shouldn't had a colision between player and ennemie ", () => {
		const game = new Game();
		const player = new Player();
		player.position = [500, 30];
		player.heigth = 15;
		const ennemie = new EnnemyShoot(50);
		assert.deepStrictEqual(
			game.colisionPlayerAndEnnemy(player, ennemie),
			false
		);
	});

	it('should destroy ennemie when they are out of screen', () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot(200);
		ennemyShoot1.position[0] = 100;
		const ennemyShoot2 = new EnnemyShoot(200);
		ennemyShoot2.position[0] = -100;
		game.EnnemyList = [ennemyShoot1, ennemyShoot2];
		game.destroyEnnemyOutScreen();
		assert.deepStrictEqual(game.EnnemyList, [ennemyShoot1]);
	});

	it('should move all ennemie', () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot(200);
		ennemyShoot1.position[0] = 100;
		const ennemyShoot2 = new EnnemyShoot(200);
		ennemyShoot2.position[0] = 200;
		ennemyShoot1.speed = 3;
		ennemyShoot2.speed = 3;
		game.EnnemyList = [ennemyShoot1, ennemyShoot2];
		game.moveAllEnnemie();
		assert.deepStrictEqual(game.EnnemyList[0].position[0], 97);
		assert.deepStrictEqual(game.EnnemyList[1].position[0], 197);
	});
});
