import { io } from 'socket.io-client';
import Player from '../../server/Player/Player.js';
import AuthenticationHandler from './auth.js';
import SkinEditor from './SkinEditor.js';
import Rendering from './rendering.js';
import Keyboard from './keyboard.js';

///////////////////// VARIABLE ET CONSTANTES ///////////////////////////////////////

export const socket = io();

const rendering = new Rendering();
const keyboard = new Keyboard();

export let joueur = new Player('', '', 0);
export let players = [];
export let ennemy = [];
export let canvasHeight;
export let canvasWidth;
// récupère le nom de l'utilisateur en sessionStorage
const userName = sessionStorage.getItem('userName') || null;

export const startButton = document.querySelector('.startButton');
export const startButtonDebug = document.querySelector('.startButtonDebug');
export const replayMenu = document.querySelector('.replay_menu');
export const globalMenu = document.querySelector('global_menu');
export const scoreInfo = document.querySelector('scoreInfo');
export const replayButton = document.querySelector('replayButton');
export let start = false;

//////////////////////////////   INSCRIPTION CONNECTION  //////////////////////////////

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

<<<<<<< HEAD
//////////////////////////////// START DEBUG BUTTON ///////////////////////////////

=======
export const startButton = document.querySelector('.startButton');
export const startButtonDebug = document.querySelector('.startButtonDebug');
export const replayMenu = document.querySelector('.replay_menu');
export const globalMenu = document.querySelector('.global_menu');
export const scoreInfo = document.querySelector('.scoreInfo');
export const replayButton = document.querySelector('.replayButton');
// Start débug button
>>>>>>> refs/remotes/origin/main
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

//////////////////////////////// START BUTTON //////////////////////////////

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
<<<<<<< HEAD

//////////////////////////////// INITIALISATION //////////////////////////////

=======
replayButton.addEventListener('click', () => {
	rendering.canvas.style.display = 'block';
	socket.emit('startGame');
	socket.emit(
		'userName',
		userName,
		rendering.canvas.width,
		rendering.canvas.height
	);
	console.log(start);
	replayButton.disabled = true;
});
export let start = false;
>>>>>>> refs/remotes/origin/main
// sert à initialiser quand le server le demande
socket.on('init', player => {
	rendering.avatar.src = player.avatarURL;
	rendering.avatar.addEventListener('load', () => {
		canvasHeight = player.canvasHeigth;
		canvasWidth = player.canvasWidth;
		joueur = new Player(player.name, player.avatarURL, player.playerID);
		start = true;
		setInterval(emitShoot, 150);

		setInterval(emitDirection, 1000 / 60);
	});
	rendering.render();
});
<<<<<<< HEAD

//////////////////////////////// EMIT //////////////////////////////

=======
socket.on('init', () => {
	start = false;
});
>>>>>>> refs/remotes/origin/main
// Envoie au serveur le signal de tir lorsque espace est presser
function emitShoot() {
	if (keyboard.isShooting) socket.emit('PlayerHasShoot');
}

// Envoie au serveur le signal de déplacement lorsqueune touche de direction est presser
function emitDirection() {
<<<<<<< HEAD
	socket.emit('directionPlayerMove', keyboard.direction);

=======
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
>>>>>>> refs/remotes/origin/main
	if (joueur.life <= 1) {
		startButtonDebug.disabled = false;
		startButton.disabled = false;
		rendering.canvas.style.display = none;
		console.log('mort');
		socket.emit('playerDeath');
	}
}

//////////////////////////////// RENDER //////////////////////////////

rendering.render();

//////////////////////////////// INFORMATION DU JEU //////////////////////////////

//modifie les info lorssque le serveur en envoie de nouvelle
socket.on('Jeu', game => {
	players = game.playerList;
	ennemy = game.EnnemyList;
});

//////////////////////////////// FORMULAIRE //////////////////////////////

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

AuthenticationHandler;

document.querySelector('.edit_player').classList.add('hide');
