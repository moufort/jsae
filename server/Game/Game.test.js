import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import Game from './Game.js'
import Player from '../Player/Player.js'
import EnnemyShoot from '../Obstacle/EnnemyShoot.js'

describe('Game', () => {
	it('should had a colision between player and ennemie ', () => {
		const game = new Game();
        const player = new Player();
        player.position = [500, 50]
        const ennemie = new EnnemyShoot(50);
		assert.deepStrictEqual(game.colisionPlayerAndEnnemy(player, ennemie), true);
	});

    it('shouldn\'t had a colision between player and ennemie ', () => {
		const game = new Game();
        const player = new Player();
        player.position = [500, 30]
        const ennemie = new EnnemyShoot(50);
		assert.deepStrictEqual(game.colisionPlayerAndEnnemy(player, ennemie), false);
	});
});