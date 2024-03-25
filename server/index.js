import { argv } from 'node:process';
import http from 'http';
import { env } from 'node:process';
import express from 'express';
import { Server as IOServer } from 'socket.io';
import Player from './Player/Player.js';
import Shoot from './Obstacle/EnnemyShoot.js';
import Game from './Game/Game.js';
import expressStatusMonitor from 'express-status-monitor';
// permet d'avoir une page http://localhost/status pour suivre la consommation mémoire/cpu/etc.

const firstName = argv[2];
const fileOptions = { root: process.cwd() };

const port = env.PORT || 8080;

const app = express();

//Crée le serveur HTTP
const httpServer = http.createServer(app);

const io = new IOServer(httpServer, {
	// pour permettre à express-status-monitor de fonctionner
	// cf. https://github.com/RafalWilinski/express-status-monitor/issues/181#issuecomment-1086649762
	allowEIO3: true,
});

// SERT pour afficher le status du site web
app.use(expressStatusMonitor({ websocket: io }));

// Crée une liste de joueur
const game = new Game();

//Se lance quand un joueur se connecte
io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);
	

	let player;

	// Crée un avatar quand un joueur se connect avec ses info
<<<<<<< HEAD
	socket.on('userName', (userName, canvasWidth, canvasHeigth) => {
		player = new Player(
			userName,
			'./image/joueur.webp',
			socket.id,
			canvasWidth,
			canvasHeigth
		); // Création du joueur
		player.playerPlace = game.playerList.length;
		game.playerList.push(player);
		// On le met et on lui donne sa place dans le tableau de joueur
=======
>>>>>>> 3da32bcf3ed112840949d8dd0211d28dcb47c14b

	socket.on('inscription', data => {
		console.log(`Inscription de ${data.pseudo} avec le mot de passe ${data.mdp}`);
	});

	socket.on('userName', userName => {
		player = new Player(userName, './image/joueur.webp', socket.id, null); // Création du joueur
		player.setPlayerPlace(game.playerList.push(player)-1); // On le met et on lui donne sa place dans le tableau de joueur
		
		//Envoie au joueur les informations de son propres avatars
		socket.emit('init', game.playerList[game.playerList.length - 1]);

		// Quand un joueur se déplace
		socket.on('directionPlayerMove', direction => {
			// console.log(
			// 	'old position x:' +
			// 		playerList[i].position[0] +
			// 		' && y:' +
			// 		playerList[i].position[1]
			// );
			game.playerList[player.playerPlace].move(direction);
			// console.log(
			// 	'old position x:' +
			// 		playerList[i].position[0] +
			// 		' && y:' +
			// 		playerList[i].position[1]
			// );
		});
	});

	//Se lance quand un joueur se deconnecte
	socket.on('disconnect', () => {
		console.log(`Déconnexion du client ${socket.id}`);
		game.playerList.splice(player.playerPlace);
		for (let i = player.playerPlace; i < game.playerList.length; i++) {
			game.playerList[i].setPlayerPlace(game.playerList[i].playerPlace - 1);
		}
	});
});

setInterval(sendInfo, 1000 / 60);

// Sert à envoyer toutes les info à tous les joueurs
function sendInfo() {
	game.EnnemyList.forEach(ennemy => {
		game.playerList.forEach(player => {
			if (game.colisionPlayerAndEnnemy(player, ennemy)) {
				console.log(
					`touché entre ${player} et ${ennemy} a ${player.position[0]}, ${player.position[1]}`
				);
			}
		});
		ennemy.move();
		//console.log(`ennemy : ${ennemy.position[0]}`);
		if (ennemy.position[0] < 0) {
			game.EnnemyList = [];
		}
	});
	while (game.EnnemyList.length <= 10) {
		game.EnnemyList.push(new Shoot(Math.random() * 500));
	}
	//console.log(`Liste des joueurs : ${game.playerList}`);
	//console.log(`Liste des ennemy : ${game.EnnemyList}`);
	io.emit('Joueurs', game);
}

app.use(express.static('./client/public/'));

// app.use((req, res, next) => {
// 	res.statusCode = 200;
// 	res.setHeader('Content-Type', 'text/plain');
// 	next(); // passe au middleware suivant
// });

// port d'écoute"
httpServer.listen(port, () => {
	console.log(`Think ${firstName}, Think !`);
	console.log(`HOME ${port}`);
});
