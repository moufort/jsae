import { io } from 'socket.io-client';
import Player from '../../server/Player/Player.js';
import Shoot from '../../server/Obstacle/EnnemyShoot.js';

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
socket.emit('userName', userName);

const startButton = document.querySelector('.startButton');

startButton.addEventListener('click', event => {
	canvas.style.display = 'block';
});

const fond = new Image();
fond.src = './image/fond.jpg';

fond.addEventListener('load', event => {
	context.drawImage(fond, 0, 0, canvas.width, canvas.height);
});

const direction = [4];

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
		default:
			break;
	}
});

// let joueur;
socket.on('init', player => {
	avatar.src = player.avatarURL;
	avatar.addEventListener('load', event => {
		context.drawImage(avatar, player.position[0], player.position[1]);
		// joueur = new Player(player.name, player.avatarURL, player.playerID);
		render();
		setInterval(function () {
			// joueur.move(direction);
			socket.emit('directionPlayerMove', direction);
		}, 50);
	});
});

// const shoot1 = new Shoot(200);
// const shoot2 = new Shoot(400);
// const shoot3 = new Shoot(300);
const avatar = new Image();

// const feu = new Image();
// feu.src = './image/feu.png';

function render() {
	socket.on('Joueurs', playerList => {
		context.clearRect(0, 0, canvas.width, canvas.height);
		context.drawImage(fond, 0, 0, canvas.width, canvas.height);
		playerList.forEach(player => {
			context.drawImage(
				avatar,
				player.position[0],
				player.position[1],
				100,
				45
			);
		});
		// shoot1.move();
		// shoot2.move();
		// shoot3.move();
		// // context.drawImage(avatar, joueur.position[0], joueur.position[1], 100, 45);
		// context.drawImage(feu, shoot1.position[0], shoot1.position[1], 10, 10);
		// context.drawImage(feu, shoot2.position[0], shoot2.position[1], 10, 10);
		// context.drawImage(feu, shoot3.position[0], shoot3.position[1], 10, 10);
	});
	requestAnimationFrame(render);
}
