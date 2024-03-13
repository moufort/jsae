export default class Player{

    constructor(name, avatarURL){
        this.name = name;
        this.avatarURL = avatarURL;
        this.position = [0,0]; // x et y
        this.speed = 3;
    }

    move(direction){
        if (direction == 'ArrowUp') this.position[0] = this.position[0] - this.speed;
		else if (direction == 'ArrowDown') this.position[0] = this.position[0] + this.speed;
		else if (direction == 'ArrowLeft') this.position[1] = this.position[1] - this.speed;
		else if (direction == 'ArrowRight') this.position[1] = this.position[1] + this.speed;
    }
}