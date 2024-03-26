// Classe qui devrait contenir toute les infos du jeu, comme les joueurs, obstacle, ennemie...ect
// Il faudra faire içi les fonctions le calcul des collision, qu'il faudra boucler dans le server, et envoyer en cas de collision au client
import Shoot from '../Obstacle/EnnemyShoot.js';
export default class Game {
	constructor() {
		this.playerList = []; // Liste des joueurs
		this.EnnemyList = []; // Liste des obstacle
	}

	colisionPlayerAndEnnemy(player, ennemy) {
		let YColision = false;
		let XColision = false;
		if (
			player.position[0] <= ennemy.position[0] &&
			player.position[0] + player.width >= ennemy.position[0]
		) {
			XColision = true;
		} else if (
			player.position[0] <= ennemy.position[0] + ennemy.width &&
			player.position[0] + player.width >= ennemy.position[0] + ennemy.width
		) {
			XColision = true;
		}
		if (
			player.position[1] <= ennemy.position[1] &&
			player.position[1] + player.heigth >= ennemy.position[1]
		) {
			YColision = true;
		} else if (
			player.position[1] <= ennemy.position[1] + ennemy.heigth &&
			player.position[1] + player.heigth >= ennemy.position[1] + ennemy.heigth
		) {
			YColision = true;
		}
		return YColision && XColision;
	}

	gameLoop() {
		for (let index = 0; index < this.EnnemyList.length; index++) {
			this.EnnemyList[index].move();
			let touched = false;
			if (this.EnnemyList[index].position[0] < 0) {
				touched = true;
			}
			this.playerList.forEach(player => {
				if (this.colisionPlayerAndEnnemy(player, this.EnnemyList[index])) {
					console.log(
						`touché entre ${player} et ${this.EnnemyList[index]} a ${player.position[0]}, ${player.position[1]}`
					);
					touched = true;

					player.life = player.life - 1;
				}

				for (let index2 = 0; index2 < player.shootList.length; index2++) {
					player.shootList[index2].move();
					if (player.shootList[index2].position[0] > 2000) {
						player.shootList.splice(index2, 1);
					}
				}
			});
			if (touched) {
				this.EnnemyList.splice(index, 1);
			}
		}
		this.playerList.forEach(player => {
			player.score = player.score + 1;
		});
		while (this.EnnemyList.length <= 10) {
			this.EnnemyList.push(new Shoot(Math.random() * 500));
		}
	}

	destroyEnnemyOutScreen() {
		for (let index = 0; index < this.EnnemyList.length; index++) {
			if (this.EnnemyList[index].position[0] < 0) {
				this.EnnemyList.splice(index, 1);
			}
		}
	}
}
