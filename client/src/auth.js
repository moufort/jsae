import { io } from 'socket.io-client';
import WelcomeNewPlayer from './welcomeNewPlayer.js';

class AuthenticationHandler {
	constructor() {
		this.socket = io();
		this.canvas = null;
		this.pseudo = null;
	}

	static getInstance() {
		if (!AuthenticationHandler.instance) {
			AuthenticationHandler.instance = new AuthenticationHandler();
			AuthenticationHandler.instance.init();
		}
		return AuthenticationHandler.instance;
	}

	init() {
		console.log('handleAuthentication');
		const userName = sessionStorage.getItem('userName') || null;
		console.log('userName', userName);
		if (userName != null) {
			this.authenticate(userName);
		} else {
			this.setupFormsDisconnected();
			this.input();
		}

		this.addEventListeners();
	}

	authenticate(userName) {
		this.socket.emit(
			'userName',
			userName,
			this.canvas.width,
			this.canvas.height
		);
	}

	setupFormsConnected() {
		document.querySelectorAll('.forConnected').forEach(forConnected => {
			forConnected.classList.remove('hide');
			forConnected.classList.add('show');
		});
		document.querySelector('.inscription').classList.add('hide');
		document.querySelector('.inscription').classList.remove('show');
		document.querySelector('.connection').classList.add('hide');
		document.querySelector('.connection').classList.remove('show');
	}

	setupFormsDisconnected() {
		document.querySelectorAll('.forConnected').forEach(forConnected => {
			forConnected.classList.remove('show');
			forConnected.classList.add('hide');
		});
		document.querySelector('.inscription').classList.add('show');
		document.querySelector('.inscription').classList.remove('hide');
		document.querySelector('.connection').classList.add('show');
		document.querySelector('.connection').classList.remove('hide');
	}

	input() {
		const connectionForm = document.querySelector('.connectionForm');
		const inscriptionForm = document.querySelector('.inscriptionForm');
		const disconnectButton = document.querySelector('.disconnectButton');

		connectionForm.addEventListener('submit', e => {
			e.preventDefault();
			this.pseudo = e.target.querySelector('.pseudo').value;
			const mdp = e.target.querySelector('.mdp').value;
			console.log('login', this.pseudo, mdp);
			this.socket.emit('login', { pseudo: this.pseudo, mdp });
		});

		inscriptionForm.addEventListener('submit', e => {
			e.preventDefault();
			this.pseudo = e.target.querySelector('.pseudo').value;
			const mdp = e.target.querySelector('.mdp').value;
			console.log('register', this.pseudo, mdp);
			this.socket.emit('register', { pseudo: this.pseudo, mdp });
		});

		disconnectButton.addEventListener('click', () => {
			sessionStorage.removeItem('userName');
			this.setupFormsDisconnected();
			window.location.reload();
		});
	}

	addEventListeners() {
		this.socket.on('loginResponse', value => {
			if (value) {
				this.setupFormsConnected();
				sessionStorage.setItem('userName', this.pseudo);
			} else {
				window.alert('pseudo ou mot de passe incorrect');
			}
		});

		this.socket.on('registerResponse', value => {
			if (value) {
				window.alert('Inscription réussie ! Vous pouvez vous connecter...');
				new WelcomeNewPlayer(this.socket).init();
			} else {
				window.alert('Pseudo déjà utilisé');
			}
		});
	}
}

export default AuthenticationHandler.getInstance();
