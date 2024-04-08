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
export let bonus = [];
export let canvasHeight;
export let canvasWidth;
// récupère le nom de l'utilisateur en sessionStorage
const userName = sessionStorage.getItem('userName') || null;

export const startButton = document.querySelector('.startButton');
export const startButtonDebug = document.querySelector('.startButtonDebug');
export const replayMenu = document.querySelector('.replay_menu');
export const globalMenu = document.querySelector('.global_menu');
export const scoreInfo = document.querySelector('.scoreInfo');
export const replayButton = document.querySelector('.replayButton');
export const start = { isStart: false };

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

////////////////////////////////// CREDIT ///////////////////////////////

const credit = document.querySelector('.credit');
const creditBackMenu = document.querySelector('.creditBackMenu');
const creditButton = document.querySelector('.creditButton');
creditButton.addEventListener('click', () => {
	globalMenu.classList.remove('show');
	globalMenu.classList.add('hide');
	credit.classList.remove('hide');
	credit.classList.add('show');
});

creditBackMenu.addEventListener('click', () => {
	credit.classList.remove('show');
	credit.classList.add('hide');
	globalMenu.classList.remove('hide');
	globalMenu.classList.add('show');
});

////////////////////////////////// CLASSEMENT ///////////////////////////////

const classement = document.querySelector('.classement');
const classementBackMenu = document.querySelector('.classementBackMenu');
const classementButton = document.querySelector('.classementButton');

classementButton.addEventListener('click', () => {
	globalMenu.classList.remove('show');
	globalMenu.classList.add('hide');
	classement.classList.remove('hide');
	classement.classList.add('show');

	fetch('/serverData')
		.then(response => response.text())
		.then(responseText => JSON.parse(responseText))
		.then(text => {
			console.log(text.usersList);
			classement.querySelector("table").innerHTML = `<tr>
			<th>Pseudo</th>
			<th>Score</th>
		</tr>`;
				text.usersList.forEach(element => {
					classement.querySelector("table").innerHTML += `<tr>
			<td>${element.pseudo}</td>
			<td>${element.score}</td>
		</tr>`;
				})
		});
});

classementBackMenu.addEventListener('click', () => {
	classement.classList.remove('show');
	classement.classList.add('hide');
	globalMenu.classList.remove('hide');
	globalMenu.classList.add('show');
});
//////////////////////////////// START DEBUG BUTTON ///////////////////////////////

// Start débug button
startButtonDebug.addEventListener('click', () => {
	rendering.canvas.style.display = 'block';
	socket.emit('startGame');
	socket.emit(
		'userName',
		sessionStorage.getItem('userName'),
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
		sessionStorage.getItem('userName'),
		rendering.canvas.width,
		rendering.canvas.height
	);
	startButton.disabled = true;
});

//////////////////////////////// REJOUER //////////////////////////////

replayButton.addEventListener('click', () => {
	rendering.canvas.style.display = 'block';
	socket.emit('restart');
	// console.log(start);
	replayButton.disabled = true;
});

//////////////////////////////// INITIALISATION //////////////////////////////

// sert à initialiser quand le server le demande
socket.on('init', player => {
	
	rendering.avatar.src = player.avatarURL;
	rendering.avatarBlesse.src = './image/joueur_blesse.png';
	rendering.avatar.addEventListener('load', () => {
		canvasHeight = player.canvasHeigth;
		canvasWidth = player.canvasWidth;
		joueur = new Player(player.name, player.avatarURL, player.playerID);
		// joueur = player;
		start.isStart = true;
		
		// interval.shootInterval = setInterval(emitShoot, 150);
		// interval.test = setInterval(add, 1000 / 60);
		// interval.directionInterval = setInterval(emitDirection, 1000 / 60);

		setInterval(emitShoot, 150);
		setInterval(emitDirection, 1000 / 60);
	});
	rendering.render();
});

//////////////////////////////// REINITIALISATION //////////////////////////////

// socket.on('reinit', () => {
// 	clearInterval(interval.shootInterval);
// 	clearInterval(interval.directionInterval);
// 	clearInterval(interval.test);
// });

//////////////////////////////// EMIT //////////////////////////////

// Envoie au serveur le signal de tir lorsque espace est presser
function emitShoot() {
	if (keyboard.isShooting) socket.emit('PlayerHasShoot');
}

// Envoie au serveur le signal de déplacement lorsqueune touche de direction est presser
function emitDirection() {
	socket.emit('directionPlayerMove', keyboard.direction);
}

//////////////////////////////// INFORMATION DU JEU //////////////////////////////

//modifie les info lorssque le serveur en envoie de nouvelle
socket.on('Jeu', game => {
	players = game.playerList;
	ennemy = game.EnnemyList;
	bonus = game.BonusList;
	rendering.render();
});

//////////////////////////////// FINISH //////////////////////////////

socket.on('finish', player => {
	replayButton.disabled = false;
	const canvas = document.querySelector('.gameCanvas');
	canvas.style.display = 'none';
	replayMenu.style.display = 'block';
	globalMenu.style.display = 'none';
	// socket.emit('playerDeath');
	scoreInfo.innerHTML = `Ennemy Kill : ${player.nbKill} <br>
	Temps : ${Math.trunc((player.score - player.nbKill * 1000) * (60 / 1000))} seconde <br>
	Score : ${player.score}`;
	start.isStart = false;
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
