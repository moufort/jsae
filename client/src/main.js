import { io } from 'socket.io-client';
import Player from '../../server/Player/Player.js';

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
const startButton = document.querySelector('.startButton');
startButton.addEventListener('click', event => {
	canvas.style.display = 'block';
});
const fond = new Image();
fond.src = './image/fond.jpg';
fond.addEventListener('load', event => {
	context.drawImage(fond, 0, 0, canvas.width, canvas.height);
});
let directionX;
let directionY;
document.addEventListener('keydown', e => {
	console.log(e.key);
	switch (e.key) {
		case 'ArrowRight':
			directionX = e.key;
			break;
		case 'ArrowLeft':
			directionX = e.key;
			break;
		case 'ArrowDown':
			directionY = e.key;
			break;
		case 'ArrowUp':
			directionY = e.key;
			break;
		default:
			break;
	}
});
document.addEventListener('keyup', e => {
	switch (e.key) {
		case 'ArrowRight':
			directionX = '';
			break;
		case 'ArrowLeft':
			directionX = '';
			break;
		case 'ArrowDown':
			directionY = '';
			break;
		case 'ArrowUp':
			directionY = '';
			break;
		default:
			break;
	}
});
const joueur = new Player(userName, './image/joueur.webp');
const avatar = new Image();
avatar.src = joueur.avatarURL;
avatar.addEventListener('load', event => {
	context.drawImage(avatar, joueur.position[0], joueur.position[1]);
});

function render() {
	joueur.move(directionX, directionY);
	context.drawImage(fond, 0, 0, canvas.width, canvas.height);
	context.drawImage(avatar, joueur.position[0], joueur.position[1]);
	requestAnimationFrame(render);
}
render();
