// Classe de Test pour les ennemies, ce sont pour l'instant juste des tirs qui vont tout droit,
// ils sont censé faire du dégàts quand on les touches
import genericEnnemy from "./genericEnnemy.js";

export default class BillBall extends genericEnnemy{
	constructor() {
		super();
		this.avatarURL =
			'client/public/image/BillBall.png';
		this.position = [1500, 400]; // x et y
		this.speed = 6;
		this.width = 15;
		this.heigth = 15;
		this.life = 1;
	}

	move() {
		this.position[0] = this.position[0] - this.speed;
	}
}
