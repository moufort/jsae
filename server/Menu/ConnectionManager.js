import fs from 'fs';

const USERS_FILE_PATH = './usersList.json';

export default class ConnectionManager {
	constructor() {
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

	save() {
		try {
			fs.writeFileSync(
				USERS_FILE_PATH,
				JSON.stringify({ usersList: this.usersList }, null, 4),
				'utf8'
			);
			return true;
		} catch (error) {
			console.error(
				'Erreur lors de la sauvegarde des données dans le fichier JSON:',
				error
			);
			return false;
		}
	}

	register(pseudo, mdp) {
		if (!pseudo || !mdp) return false;
		if (this.usersList.find(user => user.pseudo === pseudo)) return false;
		this.usersList.push({
			pseudo: pseudo,
			mdp: mdp,
			skinPath: '../../client/public/image/skins/default.png',
			score: 0,
		});
		return this.save();
	}

	setSkinPath(pseudo, skinPath) {
		const user = this.usersList.find(user => user.pseudo === pseudo);
		if (user) {
			user.skinPath = '../../client/public/image/skins/' + skinPath + '.png';
			return this.save();
		}
		return false;
	}

	getUsersList() {
		return this.usersList;
	}

	getUser(pseudo) {
		return this.usersList.find(user => user.pseudo === pseudo);
	}

	verify(pseudo, mdp) {
		return this.usersList.find(
			user => user.pseudo === pseudo && user.mdp === mdp
		);
	}
}
