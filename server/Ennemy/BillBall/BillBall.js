import genericEnnemy from '../genericEnnemy.js';
import { canvasHeigth } from '../../index.js';
import { canvasWidth } from '../../index.js';
export default class BillBall extends genericEnnemy {
	constructor() {
		super();
		this.avatarURL = 'client/public/image/BillBall.png';
		this.position = [canvasWidth, Math.random() * canvasHeigth]; // x et y
		this.speed = 6;
		this.width = 15;
		this.heigth = 15;
		this.life = 1;
	}

	move() {
		this.position[0] = this.position[0] - this.speed;
	}
}
