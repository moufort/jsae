import { argv } from 'node:process';
import http from 'http';
import { env } from 'node:process';
import express from 'express';
import { Server as IOServer } from 'socket.io';
import Player from './Player/Player.js';
import Game from './Game/Game.js';
import expressStatusMonitor from 'express-status-monitor';
import ConnectionManager from './Menu/ConnectionManager.js';
import fs from 'fs';
// permet d'avoir une page http://localhost/status pour suivre la consommation mémoire/cpu/etc.

//////////////////////////////// VAIRABLE ET CONSTANTES //////////////////////////////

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

const game = new Game();
let conManager = new ConnectionManager();

export let canvasWidth;
export let canvasHeigth;

//////////////////////////////// STATUS //////////////////////////////

// SERT pour afficher le status du site web
app.use(expressStatusMonitor({ websocket: io }));

app.get('/serverData', (req, res) => {
    fs.readFile('./server/serverData.json', (err, data) => {
        if (err) {
            res.status(500).send('Erreur lors de la lecture du fichier');
            return;
        }
        res.setHeader('Content-Type', 'application/json');
        res.send(data);
    });
});

//////////////////////////////// LANCEMENT SERVER //////////////////////////////

app.use(express.static('./client/public/'));

// port d'écoute
httpServer.listen(port, () => {
	console.log(`Think ${firstName}, Think !`);
	console.log(`HOME ${port}`);
});

//////////////////////////////// CONNECTION D'UN JOUEUR //////////////////////////////

//Se lance quand un joueur se connecte
io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);

	//////////////////////////////// INSCRIPTION ET CONNECTION  //////////////////////////////

	socket.on('register', data => {
		console.log(
			`Inscription de ${data.pseudo} avec le mot de passe ${data.mdp}`
		);
		socket.emit('registerResponse', conManager.register(data.pseudo, data.mdp));
	});

	socket.on('login', data => {
		console.log(`Connexion de ${data.pseudo} avec le mot de passe ${data.mdp}`);
		socket.emit('loginResponse', conManager.verify(data.pseudo, data.mdp));
	});

	//////////////////////////////// SKIN DU JOUEUR //////////////////////////////

	socket.on('editPlayerSkin', data => {
		console.log(`Changement de skin de ${data.pseudo} pour ${data.skin}`);
		conManager.setSkinPath(data.pseudo, data.skin);
	});

	//////////////////////////////// DÉMARRER LA PARTIE //////////////////////////////

	socket.on('startGame', () => {
		console.log('hello');
		const player = new Player('', './image/joueur.webp', socket.id); // Création du joueur
		player.playerPlace = game.playerList.length;
		// On le met et on lui donne sa place dans le tableau de joueur
		game.playerList.push(player);

		//////////////////////////////// REÇOIT INFO JOUEUR //////////////////////////////

		// Crée un avatar quand un joueur se connect avec ses info
		socket.on('userName', (userName, Width, Heigth) => {
			if (canvasWidth == null || canvasHeigth == null) {
				canvasWidth = Width;
				canvasHeigth = Heigth;
				player.canvasWidth = canvasWidth;
				player.canvasHeigth = canvasHeigth;
			}
			player.name = userName;
			console.log("NAME == " + userName);
			console.log(conManager.getUserSkinPath(player.name));
			player.avatarURL = conManager.getUserSkinPath(player.name);
			console.log(`Le joueur ${player.name} s'est connecté avec l'avatar ${player.avatarURL}`);

			socket.on('inscription', data => {
				console.log(
					`Inscription de ${data.pseudo} avec le mot de passe ${data.mdp}`
				);
			});

			//////////////////////////////// ENVOIE LE PLAYER DU JOUEUR //////////////////////////////

			//Envoie au joueur les informations de son propres avatars
			socket.emit('init', player);

			//////////////////////////////// ÉCOUTE DÉPLACEMENT ET TIRE //////////////////////////////

			// Quand un joueur se déplace
			socket.on('directionPlayerMove', direction => {
				// console.log(player.playerPlace);
				if (game.playerList[player.playerPlace] != undefined) {
					player.move(direction);
				} else {
					// console.log('TTTTRRRE ' + player.playerPlace);
					conManager.setbestScore(player.name, player.score)
					socket.emit('finish', player);
				}
			});

			socket.on(`PlayerHasShoot`, test => {
				if (game.playerList[player.playerPlace] != undefined) player.shoot();
			});
		});

		socket.on('restart', () => {
			game.reinit();
			player.playerPlace = game.playerList.length;
			// On le met et on lui donne sa place dans le tableau de joueur
			game.playerList.push(player);
			player.init();
			// socket.emit('reinit');
			// socket.emit('init', player);
			start = true;
		});

		//////////////////////////////// MORT DU JOUEUR //////////////////////////////

		socket.on('playerDeath', () => {
			socket.emit('dead');
		});

		//////////////////////////////// DÉCONNECTION DU JOUEUR //////////////////////////////

		//Se lance quand un joueur se deconnecte
		socket.on('disconnect', () => {
			console.log(`Déconnexion du client ${socket.id}`);
			game.playerList.splice(player.playerPlace);
			for (let i = player.playerPlace; i < game.playerList.length; i++) {
				game.playerList[i].setPlayerPlace(game.playerList[i].playerPlace - 1);
			}
		});
		start = true;
	});
});

//////////////////////////////// ENVOIE INFO JEU //////////////////////////////

let start = false;
const sendIfnoIntervalID = setInterval(sendInfo, 1000 / 60);

// Sert à envoyer toutes les info à tous les joueurs
function sendInfo() {
	if (start) {
		game.gameLoop();
		// console.log('GAME LENGTH PLAYER == ' + game.playerList.length);
		if (game.playerList.length == 0) {
			start = false;
			//clearInterval(sendIfnoIntervalID);
			// io.emit('finish');
		} else io.emit('Jeu', game);
		// io.emit('Jeu', game);
	}
}
