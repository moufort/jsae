import genericEnnemy from '../genericEnnemy.js';
import hammer from './Hammer/Hammer.js';

export default class HammerBros extends genericEnnemy {
	constructor() {
		super();
		this.avatarURL = 'hammerBros';
		this.position = [1500, Math.random() * 600]; // x et y
		this.speed = 6;
		this.width = 30;
		this.heigth = 30;
		this.life = 1;
		this.shootList = [];
	}

	move(player) {
		if (player.position[1] > this.position[1])
			this.position[1] = this.position[1] + this.speed;
		else if (player.position[1] < this.position[1])
			this.position[1] = this.position[1] - this.speed;
	}

	shoot() {
		this.shootList.push(
			new hammer(this.position[0], this.position[1] + this.heigth / 2)
		);
	}

	moveAllShoot() {
		this.shootList.forEach(hammer => {
			hammer.move();
		});
	}
}
