// Classe qui devrait contenir toute les infos du jeu, comme les joueurs, obstacle, ennemie...ect
// Il faudra faire içi les fonctions le calcul des collision, qu'il faudra boucler dans le server, et envoyer en cas de collision au client
import Life from '../Bonus/Life.js';
import BillBall from '../Ennemy/BillBall/BillBall.js';
import hammerBros from '../Ennemy/HammerBros/HammerBros.js';
import { canvasHeigth } from '../index.js';
import { canvasWidth } from '../index.js';
export default class Game {
	constructor() {
		this.playerList = []; // Liste des joueurs
		this.EnnemyList = []; // Liste des obstacles
		this.BonusList = []; // Liste des bonus
		this.ennemyMax = 20;
		this.time = 0;
		this.nextBonus = 100;
	}

	reinit() {
		this.EnnemyList = [];
	}

	//////////////////////////////// GAME LOOP //////////////////////////////

	// correspond à un tour de jeu
	gameLoop() {
		// on fait se déplacer tout les ennemie et on détruit ceux en dehors de l'écran
		this.moveAllEnnemie();
		this.moveAllEnnemyShoot();
		this.destroyEnnemyOutScreen();

		// on fait se déplacer tout les tir des joueurs et on détruit ceux en dehors de l'écran et augmente le score avec le temps
		this.playerList.forEach(player => {
			player.moveAllShoot();
			player.destroyPlayerShootOutOfScreen();
			player.score = player.score + 1;
			player.invincibility--;
		});

		// On vérifie si les joueurs et les ennemies rentre en colision
		this.colisionBetweenPlayerAndEnnemy();

		this.colisionBetweenPlayerAndEnnemyShoot();

		this.colisionBetweenPlayerAndBonus();

		// On vérifie si les tirs des joueurs et les ennemies rentre en colision
		this.colisionBetweenPlayerShootAndEnnemy();

		// Fais apparaître des ennemies tant qu'il y en as moins de 10
		this.ennemySpawn();
		this.time++;
		if (this.nextBonus == this.time) {
			this.BonusList.push(new Life());
			this.nextBonus = this.time + Math.floor(500 + Math.random() * 1000);
		}
		console.log(this.BonusList.length);
	}

	//////////////////////////////// MOVE ENNEMY AND THEIR SHOOT //////////////////////////////

	// sert à déplacer tout les ennemies de la liste des ennemies
	moveAllEnnemie() {
		this.EnnemyList.forEach(ennemy => {
			ennemy.move(this.playerList[0]);
		});
	}

	moveAllEnnemyShoot() {
		this.EnnemyList.forEach(ennemy => {
			ennemy.shootList.forEach(shoot => {
				shoot.move();
			});
			ennemy.destroyShootOutOfScreen();
		});
	}

	//////////////////////////////// DESTROY ENNEMI //////////////////////////////

	// Sert à détruire les ennemis en dehors de l'écran
	destroyEnnemyOutScreen() {
		for (let index = 0; index < this.EnnemyList.length; index++) {
			if (this.EnnemyList[index].position[0] < 0) {
				this.EnnemyList.splice(index, 1);
			}
		}
	}

	//////////////////////////////// ENNEMY SPAWN //////////////////////////////

	ennemySpawn() {
		let proba;
		while (this.EnnemyList.length < this.ennemyMax) {
			proba = Math.random() * 100;
			if (proba >= 90) this.EnnemyList.push(new hammerBros());
			else this.EnnemyList.push(new BillBall());
		}
	}

	//////////////////////////////// COLISION //////////////////////////////

	// Sert à vérifier si il y a colision entre 2 list d'entité, et retire la vie des entité qui sont rentré en colision
	colisionBetweenTwoList(firstList, secondList) {
		let nb = 0;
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
					// on retire la vie des entité en contact
					if (firstList[firstListIndex].invincibility < 1) {
						firstList[firstListIndex].life--;
						firstList[firstListIndex].invincibility = 200;
					}
					secondList[secondListIndex].life--;
				}
				// on retire les entité de la seconde liste qui n'ont plus de vie
				if (secondList[secondListIndex].life <= 0) {
					secondList.splice(secondListIndex, 1);
					nb += 1;
				}
			}
			// on retire les entité de la premiére liste qui n'ont plus de vie
			if (firstList[firstListIndex].life <= 0)
				firstList.splice(firstListIndex, 1);
		}
		return nb;
	}

	// Verifiy si une entité et son ennemie sont en colision
	colisionBetweenEntity(entity, ennemy) {
		let YColision = false;
		let XColision = false;

		//Verifie si ils se chevauche dans l'axe X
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

		//Verifie si ils se chevauche dans l'axe Y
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

	// Sert à vérifier si il y a colision entre les ennemies et les tirs des joueurs
	colisionBetweenPlayerShootAndEnnemy() {
		this.playerList.forEach(player => {
			const kill = this.colisionBetweenTwoList(
				player.shootList,
				this.EnnemyList
			);
			player.score = player.score + 1000 * kill;
			player.nbKill += kill;
		});
	}

	// Sert à vérifier si il y a colision entre les ennemies et les joueurs
	colisionBetweenPlayerAndEnnemy() {
		this.colisionBetweenTwoList(this.playerList, this.EnnemyList);
	}

	colisionBetweenPlayerAndBonus() {
		for (
			let playerIndex = 0;
			playerIndex < this.playerList.length;
			playerIndex++
		) {
			for (
				let BonusIndex = 0;
				BonusIndex < this.BonusList.length;
				BonusIndex++
			) {
				if (
					this.colisionBetweenEntity(
						this.playerList[playerIndex],
						this.BonusList[BonusIndex]
					)
				) {
					this.playerList[playerIndex].life++;
					this.BonusList.splice(BonusIndex, 1);
				}
			}
		}
	}

	colisionBetweenPlayerAndEnnemyShoot() {
		this.EnnemyList.forEach(ennemy => {
			this.colisionBetweenTwoList(this.playerList, ennemy.shootList);
		});
	}
}
