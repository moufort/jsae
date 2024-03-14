export default class Player {
	constructor(name, avatarURL) {
		this.name = name;
		this.avatarURL = avatarURL;
		this.position = [0, 0]; // x et y
		this.speed = 3;
	}

	move(directionX, directionY) {
		if (directionY == 'ArrowUp')
			this.position[1] = this.position[1] - this.speed;
		else if (directionY == 'ArrowDown')
			this.position[1] = this.position[1] + this.speed;
		else if (directionX == 'ArrowLeft')
			this.position[0] = this.position[0] - this.speed;
		else if (directionX == 'ArrowRight')
			this.position[0] = this.position[0] + this.speed;
	}
}
