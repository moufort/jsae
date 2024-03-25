import assert from 'node:assert/strict';
import { describe, it } from 'node:test';   
import ConnectionManager from './ConnectionManager.js'

describe('ConnectionManager', () => {
	it('new user in comming menu', () => {
		const con = new ConnectionManager();
        con.addUser("pseudo", "mdp");
        assert.deepStrictEqual(con.getUserList().isEmpty(), false);
	});
});