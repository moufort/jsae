// Classe des joueurs, içi on retrouve toute les infos lié aux joueurs, comme le nom, l'id, la position
// c'est içi qu'il faudra gérer les fonctions comme le déplacement, les tirs, la vie du personnage...
import shoot from './PlayerShoot/PlayerShoot.js';
// import { canvasHeigth } from '../index.js';
// import { canvasWidth } from '../index.js';

export default class Player {
	constructor(name, avatarURL, playerID) {
		this.name = name;
		this.avatarURL = avatarURL;
		this.playerID = playerID;

		this.width = 75;
		this.heigth = 100;

		this.speedMax = 5;
		this.accelerationRate = 0.08;

		this.canvasWidth;
		this.canvasHeigth;

		this.init();
		this.nb = 0;
	}

	init(){
		this.life = 3;
		this.score = 0;
		this.shootList = [];
		this.speedX = 0;
		this.speedY = 0;
		this.position = [0, 0]; // x et y
		
	}

	move(direction) {

		console.log("PLAYER NB == " + this.nb++);

		// console.log("X == " + this.speedX + " Y == " + this.speedY)
		// ACCÉLERE OU DÉCELERE LE JOUEUR SUR L'AXE Y
		if (direction[3] == 'ArrowUp' || direction[2] == 'ArrowDown') {
			if (this.speedY == 0) this.speedY = 0.5;
			else if (this.speedY < this.speedMax)
				this.speedY = this.speedY * (this.accelerationRate + 1);
		} else {
			if (this.speedY <= 0.5) this.speedY = 0;
			else if (this.speedY > 0.5)
				this.speedY = this.speedY * (1 - this.accelerationRate);
		}

		// ACCÉLERE OU DÉCELERE LE JOUEUR SUR L'AXE X
		if (direction[1] == 'ArrowLeft' || direction[0] == 'ArrowRight') {
			if (this.speedX == 0) this.speedX = 0.5;
			else if (this.speedX < this.speedMax)
				this.speedX = this.speedX * (this.accelerationRate + 1);
		} else {
			if (this.speedX <= 0.5) this.speedX = 0;
			else if (this.speedX > 0.5)
				this.speedX = this.speedX * (1 - this.accelerationRate);
		}

		// DÉPLACE LE JOUEUR

		if (direction[3] == 'ArrowUp')
			this.position[1] = this.position[1] - this.speedY;
		else if (direction[2] == 'ArrowDown')
			this.position[1] = this.position[1] + this.speedY;
		if (direction[1] == 'ArrowLeft')
			this.position[0] = this.position[0] - this.speedX;
		else if (direction[0] == 'ArrowRight')
			this.position[0] = this.position[0] + this.speedX;

		// VERIFIE QU'IL NE DÉPASSE PAS LES BORDS DU CANVAS

		if (this.position[0] < 0) {
			this.position[0] += this.speedX;
		} else if (this.position[0] + this.width > this.canvasWidth) {
			this.position[0] -= this.speedX;
		}
		if (this.position[1] < 0) {
			this.position[1] += this.speedY;
		} else if (this.position[1] + this.heigth > this.canvasHeigth) {
			this.position[1] -= this.speedY;
		}
	}

	setPlayerPlace(newPlayerPlace) {
		this.playerPlace = newPlayerPlace; // Place dans le tableau des joueurs dans le Game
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
