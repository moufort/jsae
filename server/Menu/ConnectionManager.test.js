import assert from 'node:assert/strict';
import { describe, it, before, after } from 'node:test';
import ConnectionManager from './ConnectionManager.js';
import fs from 'fs';

const TEST_USERS_FILE_PATH = './server/Menu/testUsersList.json';

describe('ConnectionManager', () => {
	let con;

	before(() => {
		con = new ConnectionManager(TEST_USERS_FILE_PATH);
	});

	after(() => {
		con.reset();
	});

	it('should register new user', () => {
		const nb = con.getUsersList().length;
		con.register('X' + nb, 'Y' + nb);
		assert.strictEqual(con.getUsersList().length, nb + 1);
	});

	it('should not register user with same pseudo', () => {
		con.register('pseudo', 'mdp');
		assert.strictEqual(con.register('pseudo', 'mdp'), false);
	});

	it('should set skin path for user', () => {
		con.register('pseudo', 'mdp');
		con.setSkinPath('pseudo', 'skin');
		assert.strictEqual(
			con.getUser('pseudo').skinPath,
			'../../client/public/image/skins/skin.png'
		);
	});

	it('should verify user credentials', () => {
		con.register('pseudo2', 'mdp2');
		assert.deepStrictEqual(con.verify('pseudo2', 'mdp2'), {
			pseudo: 'pseudo2',
			mdp: 'mdp2',
			skinPath: '../../client/public/image/skins/default.png',
			score: 0,
		});
	});

	it('should not verify incorrect credentials', () => {
		con.register('pseudo', 'mdp');
		assert.strictEqual(con.verify('pseudo', 'wrongpassword'), undefined);
	});

	it('should save data', () => {
		con.register('pseudo', 'mdp');
		assert.strictEqual(con.save(con.getUsersList()), true);
	});
});
