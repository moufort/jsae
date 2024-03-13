import { io } from 'socket.io-client';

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
