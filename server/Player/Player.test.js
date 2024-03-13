import assert from 'node:assert/strict';

describe('ChatRepository', () => {
	it('should player position change', () => {
        const player = new PLayer("player1", null);
        player.move("down");
        player.move("right");
		assert.deepStrictEqual(player.getPosition, [player.getSpeed,player.getSpeed]);
	});
});
