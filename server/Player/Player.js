// Classe des joueurs, içi on retrouve toute les infos lié aux joueurs, comme le nom, l'id, la position
// c'est içi qu'il faudra gérer les fonctions comme le déplacement, les tirs, la vie du personnage...
import shoot from './PlayerShoot/PlayerShoot.js';

export default class Player {
	constructor(name, avatarURL, playerID, canvasWidth, canvasHeigth) {
		this.name = name;
		this.avatarURL = avatarURL;
		this.position = [0, 0]; // x et y
		this.speedX = 0;
		this.speedY = 0;
		this.speedMax = 5;
		this.playerID = playerID;
		this.width = 100;
		this.heigth = 45;
		this.shootList = [];
		this.canvasWidth = canvasWidth;
		this.canvasHeigth = canvasHeigth;
		this.life = 3;
		this.score = 0;
		this.accelerationRate = 0.02;
	}

	move(direction) {
		if (direction[3] == 'ArrowUp' || direction[2] == 'ArrowDown')
			this.acceleration(this.speedY);
		else this.deceleration(this.speedY);

		if (direction[1] == 'ArrowLeft' || direction[0] == 'ArrowRight')
			this.acceleration(this.speedX);
		else this.deceleration(this.speedX);

		console.log(this.speedX);
		console.log(this.speedY);

		if (direction[3] == 'ArrowUp')
			this.position[1] = this.position[1] - this.speedY;
		else if (direction[2] == 'ArrowDown')
			this.position[1] = this.position[1] + this.speedY;
		if (direction[1] == 'ArrowLeft')
			this.position[0] = this.position[0] - this.speedX;
		else if (direction[0] == 'ArrowRight')
			this.position[0] = this.position[0] + this.speedX;

		if (this.position[0] < 0) {
			this.position[0] += this.speed;
		} else if (this.position[0] + this.width > this.canvasWidth) {
			this.position[0] -= this.speed;
		}
		if (this.position[1] < 0) {
			this.position[1] += this.speed;
		} else if (this.position[1] + this.heigth > this.canvasHeigth) {
			this.position[1] -= this.speed;
		}
	}

	acceleration(axe) {
		if (axe == 0) axe = 0.5;
		else if (axe < this.speedMax) axe = axe * (this.accelerationRate + 1);
	}

	deceleration(axe) {
		if (axe <= 0.5) axe = 0;
		else if (axe > 0.5) axe = axe * (1 - this.accelerationRate);
	}

	setPlayerPlace(newPlayerPlace) {
		this.playerPlace = newPlayerPlace; // Place dans le tableau des joueurs dans le Game
	}

	setPosition(newPosition) {
		this.position = newPosition;
	}

	shoot() {
		this.shootList.push(
			new shoot(
				this.position[0] + this.width,
				this.position[1] + this.heigth / 2
			)
		);
	}

	destroyPlayerShootOutOfScreen() {
		for (let index = 0; index < this.shootList.length; index++) {
			if (this.shootList[index].position[0] > this.canvasWidth) {
				this.shootList.splice(index, index + 1);
			}
		}
	}

	moveAllShoot() {
		this.shootList.forEach(shoot => {
			shoot.move();
		});
	}
}
