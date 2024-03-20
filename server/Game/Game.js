// Classe qui devrait contenir toute les infos du jeu, comme les joueurs, obstacle, ennemie...ect
// Il faudra faire içi les fonctions le calcul des collision, qu'il faudra boucler dans le server, et envoyer en cas de collision au client

export default class Game{

    constructor(){
        this.playerList = []; // Liste des joueurs
        this.playerObstacle = []; // Liste des obstacle
    }
}