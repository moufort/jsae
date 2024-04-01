export default class Hammer {
	constructor(origineX, origineY) {
		this.avatarURL =
			'client/public/image/png-clipart-mario-fire-fireball-heroes-orange.png';
		this.position = [origineX, origineY]; // x et y
		this.speed = 3;
		this.width = 15;
		this.heigth = 15;
		this.life = 1;
	}

	move() {
		this.position[0] = this.position[0] - this.speed;
	}
}
