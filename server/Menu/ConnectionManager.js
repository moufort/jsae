import fs from 'fs';

const USERS_FILE_PATH = './server/serverData.json';

export default class ConnectionManager {
	constructor(usersFilePath) {
		this.path = usersFilePath || USERS_FILE_PATH;
		if (!fs.existsSync(this.path)) {
			fs.writeFileSync(
				this.path,
				JSON.stringify({ usersList: [] }, null, 4),
				'utf8'
			);
		}
		this.loadData();
	}

	loadData() {
		try {
			const jsonData = fs.readFileSync(this.path, 'utf8');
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
				this.path,
				JSON.stringify({ usersList }, null, 4),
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

		return this.sync();
	}

	setSkinPath(pseudo, skinPath) {
		const user = this.getUsersList().find(user => user.pseudo === pseudo);
		if (user) {
			console.log('setSkinPath', skinPath);
			user.skinPath = '../../client/public/image/skins/' + skinPath + '.png';
			return this.sync();
		}
		return false;
	}

	getUserSkinPath(pseudo) {
		return this.getUser(pseudo).skinPath;
	}

	getUser(pseudo) {
		console.log("test" + this.getUsersList().find((user) => user.pseudo === pseudo));
		console.log(this.getUsersList());
		return this.getUsersList().find(user => user.pseudo === pseudo);
	}

	verify(pseudo, mdp) {
		return this.getUsersList().find(
			user => user.pseudo === pseudo && user.mdp === mdp
		);
	}

	sync() {
		if (this.save(this.getUsersList())) {
			this.loadData();
			return true;
		}
		return false;
	}

	reset() {
		if (fs.existsSync(this.path)) fs.unlinkSync(this.path);
	}
}
