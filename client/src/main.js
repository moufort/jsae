import { io } from 'socket.io-client';
import Player from '../../server/Player/Player.js';
import Shoot from '../../server/Obstacle/EnnemyShoot.js';
import ConnectionManager from '../../server/Menu/ConnectionManager.js';

const socket = io();

const canvas = document.querySelector('.gameCanvas'),
	context = canvas.getContext('2d');

canvas.width = document.documentElement.clientWidth;
canvas.height = document.documentElement.clientHeight;

const userName = // récupère le nom de l'utilisateur
	// soit en sessionStorage
	sessionStorage.getItem('userName') ||
	// soit depuis la popup de prompt
	window.prompt('veuillez entrer votre nom', '');

// sauvegarde du userName en sessionStorage pour ne pas le redemander en cas de refresh
sessionStorage.setItem('userName', userName);
socket.emit('userName', userName, canvas.width, canvas.height);

const startButton = document.querySelector('.startButton');
const startButtonDebug = document.querySelector('.startButtonDebug');
startButtonDebug.addEventListener('click', () => {
	canvas.style.display = 'block';
	render();
});

startButton.addEventListener('click', () => {
	canvas.style.display = 'block';
	render();
});

const fond = new Image();
fond.src = './image/fond.jpg';

fond.addEventListener('load', () => {
	context.drawImage(fond, 0, 0, canvas.width, canvas.height);
});

const direction = [4];
let isShooting = false;

document.addEventListener('keydown', e => {
	console.log(e.key);
	switch (e.key) {
		case 'ArrowRight':
			direction[0] = e.key;
			break;
		case 'ArrowLeft':
			direction[1] = e.key;
			break;
		case 'ArrowDown':
			direction[2] = e.key;
			break;
		case 'ArrowUp':
			direction[3] = e.key;
			break;
		case ' ':
			isShooting = true;
			break;
		default:
			break;
	}
});

document.addEventListener('keyup', e => {
	switch (e.key) {
		case 'ArrowRight':
			direction[0] = '';
			break;
		case 'ArrowLeft':
			direction[1] = '';
			break;
		case 'ArrowDown':
			direction[2] = '';
			break;
		case 'ArrowUp':
			direction[3] = '';
			break;
		case ' ':
			isShooting = false;
			break;
		default:
			break;
	}
});

let joueur;
socket.on('init', player => {
	avatar.src = player.avatarURL;
	avatar.addEventListener('load', () => {
		joueur = new Player(player.name, player.avatarURL, player.playerID);

		setInterval(emitShoot, 100);

		setInterval(
			// joueur.move(direction);
			emitDirection,
			1000 / 60
		);
	});
});

function emitShoot() {
	if (isShooting) socket.emit('PlayerHasShoot');
}
function emitDirection() {
	// if(direction[0] == '' && direction[1] == '' && direction[2] == '' && direction[3] == ''){
	socket.emit('directionPlayerMove', direction);
	// }

	// VOIR POUR EMMTRE UNIQUEMENT LORSQUE L'ON APPUIE SUR UNE TOUCHE
}
// const shoot1 = new Shoot(200);
// const shoot2 = new Shoot(400);
// const shoot3 = new Shoot(300);
const avatar = new Image();

const feu = new Image();
feu.src = './image/feu.png';

const coeur = new Image();
coeur.src = './image/coeur.png';

function render() {
	context.font = '48px serif';
	context.clearRect(0, 0, canvas.width, canvas.height);
	context.drawImage(fond, 0, 0, canvas.width, canvas.height);
	joueurs.forEach(player => {
		if (player.playerID == joueur.playerID) {
<<<<<<< HEAD
			// console.log(joueur);
=======
>>>>>>> refs/remotes/origin/main
			for (let index = 0; index < player.life; index++) {
				context.drawImage(coeur, 30 * index, 0, 30, 25);
			}

			context.fillText(`Score = ${player.score}`, 0, 65);
		}

		context.drawImage(avatar, player.position[0], player.position[1], 100, 45);
		context.fillText(
			`${player.name}`,
			player.position[0] + 27,
			player.position[1] + 80
		);
		console.log(player.position[0]);
		console.log(player.position[1]);
		console.log(player.height);
		player.shootList.forEach(playerShoot => {
			context.drawImage(
				feu,
				playerShoot.position[0],
				playerShoot.position[1],
				20,
				20
			);
		});
	});
	// shoot1.move();
	// shoot2.move();
	// shoot3.move();
	// context.drawImage(feu, shoot1.position[0], shoot1.position[1], 10, 10);
	// context.drawImage(feu, shoot2.position[0], shoot2.position[1], 10, 10);
	// context.drawImage(feu, shoot3.position[0], shoot3.position[1], 10, 10);
	ennemy.forEach(ennemi => {
		// console.log(ennemi.position[0]);
		context.drawImage(feu, ennemi.position[0], ennemi.position[1], 10, 10);
	});

	requestAnimationFrame(render);
}
let joueurs = [];
let ennemy = [new Shoot(500)];
socket.on('Jeu', game => {
	joueurs = game.playerList;
	ennemy = game.EnnemyList;
});

document.querySelectorAll('.form_container').forEach(formCont => {
	const form = formCont.querySelector('form');
	formCont.addEventListener('mouseover', () => {
		form.classList.remove('hide');
		form.classList.add('show');
	});

	formCont.addEventListener('mouseout', () => {
		form.classList.add('hide');
		form.classList.remove('show');
	});
});

document.querySelector('.inscriptionForm').addEventListener('submit', e => {
	e.preventDefault();
	const pseudo = e.target.querySelector('.pseudo').value;
	const mdp = e.target.querySelector('.mdp').value;
	console.log(pseudo, mdp);
	socket.emit('register', { pseudo, mdp });

	socket.on('register', value => {
		if (value) {
			window.alert('inscription réussie ! Vous pouvez vous connecter...');
		} else {
			window.alert('pseudo déjà utilisé');
		}
	});
});

document.querySelector('.connectionForm').addEventListener('submit', e => {
	e.preventDefault();
	const pseudo = e.target.querySelector('.pseudo').value;
	const mdp = e.target.querySelector('.mdp').value;
	socket.emit('login', { pseudo, mdp });

	socket.on('login', value => {
		if (value) {
			document.querySelectorAll('.forConnected').forEach(forConnected => {
				forConnected.classList.remove('hide');
				forConnected.classList.add('show');
			});
			document.querySelector('.inscription').classList.remove('show');
			document.querySelector('.inscription').classList.add('hide');
			document.querySelector('.connection').classList.remove('show');
			document.querySelector('.connection').classList.add('hide');
		} else {
			window.alert('pseudo ou mot de passe incorrect');
		}
	});
});
