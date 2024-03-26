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

    register(pseudo, mdp) {  
        if (!pseudo || !mdp) return false;
        if (this.usersList.find(user => user.pseudo === pseudo)) return false;
        this.usersList.push({
            pseudo: pseudo,
            mdp: mdp,
            score: 0
        });
        return true;
    }

    getUsersList() {
        return this.usersList;
    }

    getUser(pseudo) {
        return this.usersList.find(user => user.pseudo === pseudo);
    }

    verify(pseudo, mdp) {
        return this.usersList.find(user => user.pseudo === pseudo && user.mdp === mdp);
    }
}