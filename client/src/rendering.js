import { joueur } from './main.js';
import { players } from './main.js';
import { ennemy } from './main.js';
import { bonus } from './main.js';
import { canvasHeight } from './main.js';
import { canvasWidth } from './main.js';
import { start } from './main.js';
import { startButtonDebug } from './main.js';
import { startButton } from './main.js';
import { socket } from './main.js';
import { replayMenu } from './main.js';
import { globalMenu } from './main.js';
import { scoreInfo } from './main.js';
import { replayButton } from './main.js';
export default class Rendering {
	constructor() {
		this.canvas = document.querySelector('.gameCanvas');
		this.context = this.canvas.getContext('2d');

		this.canvas.width = document.documentElement.clientWidth;
		this.canvas.height = document.documentElement.clientHeight;
		this.avatar = new Image();
		this.avatarBlesse = new Image();

		this.feu = new Image();
		this.feu.src = './image/feu.png';

		this.billball = new Image();
		this.billball.src = './image/BillBall.png';

		this.hammer = new Image();
		this.hammer.src = './image/hammer.png';

		this.hammerBros = new Image();
		this.hammerBros.src = './image/hammer_bros.png';

		this.coeur = new Image();
		this.coeur.src = './image/coeur.png';

		this.fond = new Image();
		this.fond.src = './image/fond.jpg';

		this.fond.addEventListener('load', () => {
			this.context.drawImage(
				this.fond,
				0,
				0,
				this.canvas.width,
				this.canvas.height
			);
		});

		// this.render = this.render.bind(this);
	}

	render() {
		this.context.font = '48px serif';
		this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
		this.context.drawImage(
			this.fond,
			0,
			0,
			this.canvas.width - 15,
			this.canvas.height - 15
		);
		this.context.lineWidth = 15;
		this.context.strokeRect(1, 1, canvasWidth, canvasHeight);
		// let result = players.filter(player => {
		// 	return player.playerID === joueur.playerID;
		// });
		// if (result.length == 0 && start.isStart) {
		// 	// console.log(players);
		// 	// console.log(start.isStart);
		// 	replayButton.disabled = false;
		// 	this.canvas.style.display = 'none';
		// 	replayMenu.style.display = 'block';
		// 	globalMenu.style.display = 'none';
		// 	// console.log('mort');
		// 	socket.emit('playerDeath');
		// 	scoreInfo.innerHTML = `Score : ${joueur.score}`;
		// 	cancelAnimationFrame(this.render);
		// 	start.isStart = false;
		// }
		players.forEach(player => {
			if (player.playerID == joueur.playerID) {
				//joueur = player;
				for (let index = 0; index < player.life; index++) {
					this.context.drawImage(this.coeur, 30 * index, 0, 30, 25);
				}
				// console.log(player.life);
				this.context.fillText(`Score = ${player.score}`, 0, 65);
			}
			if (player.invincibility < 1) {
				this.context.drawImage(
					this.avatar,
					player.position[0],
					player.position[1],
					player.width,
					player.heigth
				);
			} else {
				this.context.drawImage(
					this.avatarBlesse,
					player.position[0],
					player.position[1],
					player.width,
					player.heigth
				);
			}

			this.context.fillText(
				`${player.name}`,
				player.position[0] + 27,
				player.position[1] + 80
			);
			player.shootList.forEach(playerShoot => {
				this.context.drawImage(
					this.feu,
					playerShoot.position[0],
					playerShoot.position[1],
					20,
					20
				);
			});
		});

		ennemy.forEach(ennemi => {
			ennemi.shootList.forEach(shoot => {
				this.context.drawImage(
					this.hammer,
					shoot.position[0],
					shoot.position[1],
					shoot.width,
					shoot.heigth
				);
			});
			switch (ennemi.avatarURL) {
				case 'billball':
					this.context.drawImage(
						this.billball,
						ennemi.position[0],
						ennemi.position[1],
						ennemi.width,
						ennemi.heigth
					);
					break;
				case 'hammerBros':
					this.context.drawImage(
						this.hammerBros,
						ennemi.position[0],
						ennemi.position[1],
						ennemi.width,
						ennemi.heigth
					);
					break;
				default:
					break;
			}
		});
		bonus.forEach(bon => {
			this.context.drawImage(
				this.coeur,
				bon.position[0],
				bon.position[1],
				30,
				25
			);
		});
		// requestAnimationFrame(this.render);
	}
}
