import { canvasHeigth } from '../index.js';
import { canvasWidth } from '../index.js';
export default class Life {
	constructor() {
		this.position = [Math.random() * canvasWidth, Math.random() * canvasHeigth]; // x et y
	}

	move() {
		this.position[0] = this.position[0] - this.speed;
	}
}
