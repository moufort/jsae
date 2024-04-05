import genericEnnemy from '../genericEnnemy.js';
import hammer from './Hammer/Hammer.js';
import { canvasHeigth } from '../../index.js';
import { canvasWidth } from '../../index.js';

export default class HammerBros extends genericEnnemy {
	constructor() {
		super();
		this.avatarURL = 'hammerBros';
		this.position = [canvasWidth, Math.random() * canvasHeigth]; // x et y
		this.speed = 6;
		this.width = 30;
		this.heigth = 30;
		this.life = 1;
		this.shootList = [];
		setInterval(this.shoot.bind(this), 1000);
	}

	move(player) {
		if (this.position[0] > canvasWidth * 0.9)
			this.position[0] = this.position[0] - this.speed;
		else if (player == undefined) return;
		else if (player.position[1] > this.position[1])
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

	destroyShootOutOfScreen() {
		for (let index = 0; index < this.shootList.length; index++) {
			if (this.shootList[index].position[0] < 0) {
				this.shootList.splice(index, index + 1);
			}
		}
	}
}
