import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import Game from './Game.js';
import Player from '../Player/Player.js';
import EnnemyShoot from '../Ennemy/BillBall/BillBall.js';

describe('Game', () => {
	it('should had a colision between player and ennemie ', () => {
		const game = new Game();
		const player = new Player();
		player.position = [500, 50];
		player.heigth = 15;
		const ennemie = new EnnemyShoot();
		ennemie.position = [500, 50];
		assert.deepStrictEqual(game.colisionBetweenEntity(player, ennemie), true);
	});

	it("shouldn't had a colision between player and ennemie ", () => {
		const game = new Game();
		const player = new Player();
		player.position = [500, 30];
		player.heigth = 15;
		const ennemie = new EnnemyShoot(50);
		ennemie.position = [500, 50];
		assert.deepStrictEqual(game.colisionBetweenEntity(player, ennemie), false);
	});

	it('should destroy ennemie when they are out of screen', () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot();
		ennemyShoot1.position = [100, 200];
		const ennemyShoot2 = new EnnemyShoot();
		ennemyShoot2.position = [-100, 200];
		game.EnnemyList = [ennemyShoot1, ennemyShoot2];
		game.destroyEnnemyOutScreen();
		assert.deepStrictEqual(game.EnnemyList, [ennemyShoot1]);
	});

	it('should move all ennemie', () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot();
		ennemyShoot1.position = [100, 200];
		const ennemyShoot2 = new EnnemyShoot();
		ennemyShoot2.position = [200, 200];
		ennemyShoot1.speed = 3;
		ennemyShoot2.speed = 3;
		game.EnnemyList = [ennemyShoot1, ennemyShoot2];
		game.moveAllEnnemie();
		assert.deepStrictEqual(game.EnnemyList[0].position[0], 97);
		assert.deepStrictEqual(game.EnnemyList[1].position[0], 197);
	});

	it('should had colision between player Shoot and ennemy', () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot();
		ennemyShoot1.position = [100, 200];
		const ennemyShoot2 = new EnnemyShoot();
		ennemyShoot2.position = [200, 200];
		game.EnnemyList = [ennemyShoot1, ennemyShoot2];

		const playerTest = new Player('test');
		playerTest.shoot();
		playerTest.shootList[0].position = [100, 200];

		game.playerList = [playerTest];

		game.colisionBetweenPlayerShootAndEnnemy();

		assert.deepStrictEqual(game.EnnemyList, [ennemyShoot2]);
		assert.deepStrictEqual(playerTest.shootList, []);
	});

	it('should had colision between player and ennemy', () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot();
		ennemyShoot1.position = [100, 200];
		const ennemyShoot2 = new EnnemyShoot();
		ennemyShoot2.position = [200, 200];
		game.EnnemyList = [ennemyShoot1, ennemyShoot2];

		const playerTest = new Player('test');
		playerTest.position = [100, 200];
		playerTest.life = 3;
		game.playerList = [playerTest];

		game.colisionBetweenPlayerAndEnnemy();

		assert.deepStrictEqual(game.EnnemyList, [ennemyShoot2]);
		assert.deepStrictEqual(playerTest.life, 2);
	});

	it('should had colision between two list of entity', () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot();
		ennemyShoot1.position = [100, 200];
		const ennemyShoot2 = new EnnemyShoot();
		ennemyShoot2.position = [200, 200];
		game.EnnemyList = [ennemyShoot1, ennemyShoot2];

		const playerTest = new Player('test');
		playerTest.position = [100, 200];
		playerTest.life = 3;
		game.playerList = [playerTest];

		game.colisionBetweenTwoList(game.playerList, game.EnnemyList);

		assert.deepStrictEqual(game.EnnemyList, [ennemyShoot2]);
		assert.deepStrictEqual(playerTest.life, 2);
	});

	it("should add ennemy until ennemy max", () => {
		const game = new Game();
		game.ennemyMax = 15;
		game.ennemySpawn();
		assert.deepStrictEqual(game.EnnemyList.length, 15);
	});

	it("should shoot all ennemy", () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot();
		ennemyShoot1.position = [100, 200];
		game.EnnemyList = [ennemyShoot1];
		game.shootAllEnnemie();
		assert.deepStrictEqual(game.EnnemyList[0].shootList.length, 1);
	});

	it('should move all ennemie shoot', () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot();
		ennemyShoot1.position = [100, 200];
		ennemyShoot1.speed = 3;
		game.EnnemyList = [ennemyShoot1];
		game.shootAllEnnemie();
		game.EnnemyList[0].shootList[0].speed = 3;
		game.EnnemyList[0].shootList[0].position = [100,200];
		game.moveAllEnnemyShoot();
		assert.deepStrictEqual(game.EnnemyList[0].shootList[0].position, [97,200]);
	});	

	it('should had colision between player and ennemy shoot', () => {
		const game = new Game();
		const ennemyShoot1 = new EnnemyShoot();
		ennemyShoot1.position = [100, 200];
		const ennemyShoot2 = new EnnemyShoot();
		ennemyShoot2.position = [200, 200];
		game.EnnemyList = [ennemyShoot1];

		game.shootAllEnnemie();
		game.shootAllEnnemie();
		game.EnnemyList[0].shootList[0].speed = 3;
		game.EnnemyList[0].shootList[0].position = [100,200];
		game.EnnemyList[0].shootList[1].speed = 3;
		game.EnnemyList[0].shootList[1].position = [200,200];

		const playerTest = new Player('test');
		playerTest.position = [100, 200];
		playerTest.life = 3;
		game.playerList = [playerTest];

		game.colisionBetweenPlayerAndEnnemyShoot();

		assert.deepStrictEqual(game.EnnemyList.length, 1);
		assert.deepStrictEqual(playerTest.life, 2);
	});
});
