import { io } from 'socket.io-client';
import Player from '../../server/Player/Player.js';
import Shoot from '../../server/Obstacle/EnnemyShoot.js';
import AuthenticationHandler from './auth.js';
import WelcomeNewPlayer from './welcomeNewPlayer.js';
import Rendering from './rendering.js';
import Keyboard from './keyboard.js';

const socket = io();

const rendering = new Rendering();
const keyboard = new Keyboard();

export let joueur = new Player('', '', 0);
export let players = [];
export let ennemy = [new Shoot(500)];

// récupère le nom de l'utilisateur en sessionStorage
const userName = sessionStorage.getItem('userName') || null;

if (userName != null) {
	document.querySelectorAll('.forConnected').forEach(forConnected => {
		forConnected.classList.remove('hide');
		forConnected.classList.add('show');
	});
	document.querySelector('.inscription').classList.remove('show');
	document.querySelector('.inscription').classList.add('hide');
	document.querySelector('.connection').classList.remove('show');
	document.querySelector('.connection').classList.add('hide');
}

const startButton = document.querySelector('.startButton');
const startButtonDebug = document.querySelector('.startButtonDebug');

// Start débug button
startButtonDebug.addEventListener('click', () => {
	rendering.canvas.style.display = 'block';
	socket.emit('startGame');
	socket.emit(
		'userName',
		userName,
		rendering.canvas.width,
		rendering.canvas.height
	);
	startButtonDebug.disabled = true;
});

// Start button
startButton.addEventListener('click', () => {
	rendering.canvas.style.display = 'block';
	socket.emit('startGame');
	socket.emit(
		'userName',
		userName,
		rendering.canvas.width,
		rendering.canvas.height
	);
	startButton.disabled = true;
});

// sert à initialiser quand le server le demande
socket.on('init', player => {
	rendering.avatar.src = player.avatarURL;
	rendering.avatar.addEventListener('load', () => {
		joueur = new Player(player.name, player.avatarURL, player.playerID);

		setInterval(emitShoot, 100);

		setInterval(emitDirection, 1000 / 60);
	});
	rendering.render();
});

// Envoie au serveur le signal de tir lorsque espace est presser
function emitShoot() {
	if (keyboard.isShooting) socket.emit('PlayerHasShoot');
}

// Envoie au serveur le signal de déplacement lorsqueune touche de direction est presser
function emitDirection() {
	if (
		!(
			keyboard.direction[0] == '' &&
			keyboard.direction[1] == '' &&
			keyboard.direction[2] == '' &&
			keyboard.direction[3] == ''
		)
	) {
		socket.emit('directionPlayerMove', keyboard.direction);
	}
}

rendering.render();

//modifie les info lorssque le serveur en envoie de nouvelle
socket.on('Jeu', game => {
	players = game.playerList;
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
// DOMLOADED
const authHandler = AuthenticationHandler;
authHandler.init();

document.querySelector('.edit_player').classList.add('hide');
