export default class ConnectionManager {

    constructor() {
        this.usersList = [{
            pseudo: "pseudo", 
            mdp: "mdp",
            score: 0
        },
        {
            pseudo: "pseudo2", 
            mdp: "mdp2",
            score: 0
        }]
    }

    addUser(pseudo, mdp) {  
        this.usersList.push({
            pseudo: pseudo,
            mdp: mdp,
            score: 0
        });
    }

    getUsersList() {
        return this.usersList;
    }

    getUser(pseudo) {
        return this.usersList.find(user => user.pseudo === pseudo);
    }
}