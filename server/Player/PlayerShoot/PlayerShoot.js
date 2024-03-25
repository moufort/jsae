// Classe de tir de joueurs
// Censé détruire les ennemies à leur contact

export default class PlayerShoot {
	constructor(origineX, origineY) {
		this.avatarURL = '';
		this.position = [origineX, origineY]; // x et y
		this.speed = 3;
		this.width = 15;
		this.heigth = 15;
	}

	move() {
		this.position[0] = this.position[0] + this.speed;
	}
}
