export default class Hammer {
	constructor(origineX, origineY) {
		this.avatarURL = 'hammer';
		this.position = [origineX, origineY]; // x et y
		this.speed = 8;
		this.width = 20;
		this.heigth = 20;
		this.life = 1;
	}

	move() {
		this.position[0] = this.position[0] - this.speed;
	}
}
