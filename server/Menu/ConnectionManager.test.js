import assert from 'node:assert/strict';
import { describe, it } from 'node:test';   
import ConnectionManager from './ConnectionManager.js'

describe('ConnectionManager', () => {
	it('new user in comming menu', () => {
		const con = new ConnectionManager();
        con.addUser("pseudo3", "mdp3");
        assert.deepStrictEqual(con.getUsersList().length, 3);
	});

    it('get user', () => {
        const con = new ConnectionManager();
        con.addUser("pseudo3", "mdp3");
        assert.deepStrictEqual(con.getUser("pseudo3").mdp, "mdp3");
    });
});