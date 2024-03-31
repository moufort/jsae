import fs from 'fs';

const USERS_FILE_PATH = './server/usersList.json';

export default class ConnectionManager {
	constructor() {
		if (!fs.existsSync(USERS_FILE_PATH)) {
			fs.writeFileSync(
				USERS_FILE_PATH,
				JSON.stringify({ usersList: [] }, null, 4),
				'utf8'
			);
		}
		this.loadData();
	}

	loadData() {
		try {
			const jsonData = fs.readFileSync(USERS_FILE_PATH, 'utf8');
			const data = JSON.parse(jsonData);
			if (data.usersList && Array.isArray(data.usersList)) {
				this.usersList = data.usersList;
			} else {
				console.error("Le fichier JSON n'a pas le format attendu.");
				this.usersList = [];
			}
		} catch (error) {
			console.error(
				'Erreur lors du chargement des données depuis le fichier JSON:',
				error
			);
			this.usersList = [];
		}
	}

	save(usersList) {
		try {
			fs.writeFileSync(
				USERS_FILE_PATH,
				JSON.stringify({ usersList }, null, 4),
				'utf8'
			);
			this.loadData(); // Recharger les données après la sauvegarde
			return true;
		} catch (error) {
			console.error(
				'Erreur lors de la sauvegarde des données dans le fichier JSON:',
				error
			);
			return false;
		}
	}

	getUsersList() {
		return this.usersList;
	}

	register(pseudo, mdp) {
		if (!pseudo || !mdp) return false;
		const usersList = this.getUsersList();
		if (usersList.find(user => user.pseudo === pseudo)) return false;

		usersList.push({
			pseudo,
			mdp,
			skinPath: '../../client/public/image/skins/default.png',
			score: 0,
		});

		return this.save(usersList);
	}

	setSkinPath(pseudo, skinPath) {
		const user = this.getUsersList().find(user => user.pseudo === pseudo);
		if (user) {
			user.skinPath = '../../client/public/image/skins/' + skinPath + '.png';
			return this.save(this.getUsersList());
		}
		return false;
	}

	getUser(pseudo) {
		return this.getUsersList().find(user => user.pseudo === pseudo);
	}

	verify(pseudo, mdp) {
		return this.getUsersList().find(
			user => user.pseudo === pseudo && user.mdp === mdp
		);
	}

	sync() {
		return this.save(this.getUsersList());
	}
}
