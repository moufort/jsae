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
		if (this.findUser(pseudo)) return false;

		this.getUsersList().push({
			pseudo,
			mdp,
			skinPath: '../../client/public/image/skins/default.png',
			score: 0,
		});

		return this.sync();
	}

	setSkinPath(pseudo, skinPath) {
		const user = this.findUser(pseudo);
		if (user) {
			console.log('setSkinPath', skinPath);
			user.skinPath = '../../client/public/image/skins/' + skinPath + '.png';
			return this.sync();
		}
		return false;
	}

	setbestScore(pseudo, score) {
		const user = this.findUser(pseudo);
		if (user) {
			if(score > user.score) user.score = score;
			return this.sync();
		}
		return false;
	}

	getUserSkinPath(pseudo) {
		console.log(this.findUser(pseudo));
		return this.findUser(pseudo).skinPath;
	}

	verify(pseudo, mdp) {
		return this.findUser(pseudo);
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

	findUser(pseudo){
		console.log(pseudo);
		return this.getUsersList().find(function(user) {
			return user.pseudo === pseudo;
		} );
	}
}
