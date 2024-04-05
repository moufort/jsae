import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import Game from './Game.js';
import Player from '../Player/Player.js';
import billball from '../Ennemy/BillBall/BillBall.js';
import hammer from '../Ennemy/HammerBros/Hammer/Hammer.js';
import HammerBros from '../Ennemy/HammerBros/HammerBros.js';

describe('Game', () => {
	it('should had a colision between player and ennemie ', () => {
		const game = new Game();
		const player = new Player();
		player.position = [500, 50];
		player.heigth = 15;
		const ennemie = new billball();
		ennemie.position = [500, 50];
		assert.deepStrictEqual(game.colisionBetweenEntity(player, ennemie), true);
	});

	it("shouldn't had a colision between player and ennemie ", () => {
		const game = new Game();
		const player = new Player();
		player.position = [500, 30];
		player.heigth = 15;
		const ennemie = new billball(50);
		ennemie.position = [500, 50];
		assert.deepStrictEqual(game.colisionBetweenEntity(player, ennemie), false);
	});

	it('should destroy ennemie when they are out of screen', () => {
		const game = new Game();
		const billball1 = new billball();
		billball1.position = [100, 200];
		const billball2 = new billball();
		billball2.position = [-100, 200];
		game.EnnemyList = [billball1, billball2];
		game.destroyEnnemyOutScreen();
		assert.deepStrictEqual(game.EnnemyList, [billball1]);
	});

	it('should move all ennemie', () => {
		const game = new Game();
		const billball1 = new billball();
		billball1.position = [100, 200];
		const billball2 = new billball();
		billball2.position = [200, 200];
		billball1.speed = 3;
		billball2.speed = 3;
		game.EnnemyList = [billball1, billball2];
		game.moveAllEnnemie();
		assert.deepStrictEqual(game.EnnemyList[0].position[0], 97);
		assert.deepStrictEqual(game.EnnemyList[1].position[0], 197);
	});

	it('should had colision between player Shoot and ennemy', () => {
		const game = new Game();
		const billball1 = new billball();
		billball1.position = [100, 200];
		const billball2 = new billball();
		billball2.position = [200, 200];
		game.EnnemyList = [billball1, billball2];

		const playerTest = new Player('test');
		playerTest.shoot();
		playerTest.shootList[0].position = [100, 200];

		game.playerList = [playerTest];

		game.colisionBetweenPlayerShootAndEnnemy();

		assert.deepStrictEqual(game.EnnemyList, [billball2]);
		assert.deepStrictEqual(playerTest.shootList, []);
	});

	it('should had colision between player and ennemy', () => {
		const game = new Game();
		const billball1 = new billball();
		billball1.position = [100, 200];
		const billball2 = new billball();
		billball2.position = [200, 200];
		game.EnnemyList = [billball1, billball2];

		const playerTest = new Player('test');
		playerTest.position = [100, 200];
		playerTest.life = 3;
		game.playerList = [playerTest];

		game.colisionBetweenPlayerAndEnnemy();

		assert.deepStrictEqual(game.EnnemyList, [billball2]);
		assert.deepStrictEqual(playerTest.life, 2);
	});

	it('should had colision between two list of entity', () => {
		const game = new Game();
		const billball1 = new billball();
		billball1.position = [100, 200];
		const billball2 = new billball();
		billball2.position = [200, 200];
		game.EnnemyList = [billball1, billball2];

		const playerTest = new Player('test');
		playerTest.position = [100, 200];
		playerTest.life = 3;
		game.playerList = [playerTest];

		game.colisionBetweenTwoList(game.playerList, game.EnnemyList);

		assert.deepStrictEqual(game.EnnemyList, [billball2]);
		assert.deepStrictEqual(playerTest.life, 2);
	});

	it('should add ennemy until ennemy max', () => {
		const game = new Game();
		game.ennemyMax = 15;
		game.ennemySpawn();
		assert.deepStrictEqual(game.EnnemyList.length, 15);
	});

	it('should move all ennemie shoot', () => {
		const game = new Game();
		const hammerBros1 = new billball();
		hammerBros1.position = [100, 200];
		hammerBros1.speed = 3;
		game.EnnemyList = [hammerBros1];
		game.EnnemyList[0].shootList[0] = new hammer(100, 200);
		game.EnnemyList[0].shootList[0].speed = 3;
		game.moveAllbillball();
		assert.deepStrictEqual(game.EnnemyList[0].shootList[0].position, [97, 200]);
	});

	it('should had colision between player and ennemy shoot', () => {
		const game = new Game();
		const hammerBros1 = new billball();
		hammerBros1.position = [100, 200];
		game.EnnemyList = [hammerBros1];

		game.EnnemyList[0].shootList[0] = new hammer(100, 200);
		game.EnnemyList[0].shootList[1] = new hammer(200, 200);

		game.EnnemyList[0].shootList[0].speed = 3;
		game.EnnemyList[0].shootList[1].speed = 3;

		const playerTest = new Player('test');
		playerTest.position = [100, 200];
		playerTest.life = 3;
		game.playerList = [playerTest];

		game.colisionBetweenPlayerAndEnnemy();

		assert.deepStrictEqual(game.EnnemyList.length, 1);
		assert.deepStrictEqual(playerTest.life, 2);
	});
});
