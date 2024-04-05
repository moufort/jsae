export default class genericEnnemy {
	constructor() {
		this.avatarURL;
		this.position; // x et y
		this.direction;
		this.speed;
		this.width;
		this.heigth;
		this.life;
		this.shootList = [];
	}

	move() {}

	shoot() {}

	moveAllShoot() {}

	destroyShootOutOfScreen() {}
}
