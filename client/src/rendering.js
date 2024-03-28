export default function render(players, ennemy) {
	context.font = '48px serif';
	context.clearRect(0, 0, canvas.width, canvas.height);
	context.drawImage(fond, 0, 0, canvas.width, canvas.height);
	players.forEach(player => {
		if (player.playerID == joueur.playerID) {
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

	ennemy.forEach(ennemi => {
		context.drawImage(feu, ennemi.position[0], ennemi.position[1], 10, 10);
	});

	requestAnimationFrame(render);
}
