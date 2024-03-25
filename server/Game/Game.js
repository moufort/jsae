// Classe qui devrait contenir toute les infos du jeu, comme les joueurs, obstacle, ennemie...ect
// Il faudra faire içi les fonctions le calcul des collision, qu'il faudra boucler dans le server, et envoyer en cas de collision au client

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
			XColisionn = true;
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
}
