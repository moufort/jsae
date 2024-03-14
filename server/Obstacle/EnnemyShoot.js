export default class Shoot {
	constructor(origineY) {
		this.avatarURL = '';
		this.position = [500, origineY]; // x et y
		this.speed = 3;
	}

	move() {
		this.position[0] = this.position[0] - this.speed;
	}
}
