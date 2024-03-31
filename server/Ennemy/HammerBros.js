import genericEnnemy from "./genericEnnemy.js";

export default class BillBall extends genericEnnemy{
	constructor() {
		super();
		this.avatarURL =
			'client/public/image/BillBall.png';
		this.position = [1500, Math.random() * 600]; // x et y
		this.speed = 6;
		this.width = 15;
		this.heigth = 15;
		this.life = 1;
	}

	move(player) {
        if(player.position[1] > this.position[1]) this.position[1] = this.position[1] + this.speed;
        else if(player.position[1] < this.position[1]) this.position[1] = this.position[1] - this.speed;
	}
}