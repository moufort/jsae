// Classe de Test pour les ennemies, ce sont pour l'instant juste des tirs qui vont tout droit,
// ils sont censé faire du dégàts quand on les touches

export default class Shoot {
	constructor(origineY) {
		this.avatarURL =
			'client/public/image/png-clipart-mario-fire-fireball-heroes-orange.png';
		this.position = [500, origineY]; // x et y
		this.speed = 3;
		this.width = 15;
		this.heigth = 15;
		this.life = 1;
	}

	move() {
		this.position[0] = this.position[0] - this.speed;
	}
}
