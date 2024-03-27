// Classe qui devrait contenir toute les infos du jeu, comme les joueurs, obstacle, ennemie...ect
// Il faudra faire içi les fonctions le calcul des collision, qu'il faudra boucler dans le server, et envoyer en cas de collision au client
import Shoot from '../Obstacle/EnnemyShoot.js';
export default class Game {
	constructor() {
		this.playerList = []; // Liste des joueurs
		this.EnnemyList = []; // Liste des obstacle
	}

	colisionBetweenEntity(entity, ennemy) {
		let YColision = false;
		let XColision = false;
		if (
			entity.position[0] <= ennemy.position[0] &&
			entity.position[0] + entity.width >= ennemy.position[0]
		) {
			XColision = true;
		} else if (
			entity.position[0] <= ennemy.position[0] + ennemy.width &&
			entity.position[0] + entity.width >= ennemy.position[0] + ennemy.width
		) {
			XColision = true;
		}
		if (
			entity.position[1] <= ennemy.position[1] &&
			entity.position[1] + entity.heigth >= ennemy.position[1]
		) {
			YColision = true;
		} else if (
			entity.position[1] <= ennemy.position[1] + ennemy.heigth &&
			entity.position[1] + entity.heigth >= ennemy.position[1] + ennemy.heigth
		) {
			YColision = true;
		}
		return YColision && XColision;
	}

	gameLoop() {
		this.moveAllEnnemie();
		this.destroyEnnemyOutScreen();
		for (let index = 0; index < this.EnnemyList.length; index++) {
			this.EnnemyList[index].move();
			this.playerList.forEach(player => {
				if (this.colisionBetweenEntity(player, this.EnnemyList[index])) {
					this.EnnemyList.splice(index, 1);
					player.life = player.life - 1;
				}
				player.moveAllShoot();
				player.destroyPlayerShootOutOfScreen();
			});
		}

		this.colisionBetweenPlayerShootAndEnnemy();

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

	moveAllEnnemie() {
		this.EnnemyList.forEach(ennemy => {
			ennemy.move();
		});
	}

	colisionBetweenPlayerShootAndEnnemy() {
		this.playerList.forEach(player => {
			for (
				let shootIndex = 0;
				shootIndex < player.shootList.length;
				shootIndex++
			) {
				for (
					let ennemyIndex = 0;
					ennemyIndex < this.EnnemyList.length;
					ennemyIndex++
				) {
					if (
						this.colisionBetweenEntity(
							player.shootList[shootIndex],
							this.EnnemyList[ennemyIndex]
						)
					) {
						this.EnnemyList.splice(ennemyIndex, 1);
						player.shootList.splice(shootIndex, 1);
					}
				}
			}
		});
	}

	colisionBetweenPlayerAndEnnemy() {
		this.playerList.forEach(player => {
			for (
				let ennemyIndex = 0;
				ennemyIndex < this.EnnemyList.length;
				ennemyIndex++
			) {
				if (this.colisionBetweenEntity(player, this.EnnemyList[ennemyIndex])) {
					this.EnnemyList.splice(ennemyIndex, 1);
					player.life--;
				}
			}
		});
	}

	colisionBetweenTwoList(firstList, secondList) {
		for (
			let firstListIndex = 0;
			firstListIndex < firstList.length;
			firstListIndex++
		) {
			for (
				let secondListIndex = 0;
				secondListIndex < secondList.length;
				secondListIndex++
			) {
				if (
					this.colisionBetweenEntity(
						firstList[firstListIndex],
						secondList[secondListIndex]
					)
				) {
					firstList[firstListIndex].life--;
					secondList[secondListIndex].life--;
				}
				if (secondList[secondListIndex].life == 0)
					secondList.splice(secondListIndex, 1);
			}
			if (firstList[firstListIndex].life == 0)
				firstList.splice(firstListIndex, 1);
		}
	}
}
