export default class keyboard {
	constructor() {
		this.direction = [4];
		this.isShooting = false;
		this.keyDown();
		this.keyUp();
	}

	keyDown() {
		document.addEventListener('keydown', e => {
			console.log(e.key);
			switch (e.key) {
				case 'ArrowRight':
					this.direction[0] = e.key;
					break;
				case 'ArrowLeft':
					this.direction[1] = e.key;
					break;
				case 'ArrowDown':
					this.direction[2] = e.key;
					break;
				case 'ArrowUp':
					this.direction[3] = e.key;
					break;
				case ' ':
					this.isShooting = true;
					break;
				default:
					break;
			}
		});
	}

	keyUp() {
		document.addEventListener('keyup', e => {
			switch (e.key) {
				case 'ArrowRight':
					this.direction[0] = '';
					break;
				case 'ArrowLeft':
					this.direction[1] = '';
					break;
				case 'ArrowDown':
					this.direction[2] = '';
					break;
				case 'ArrowUp':
					this.direction[3] = '';
					break;
				case ' ':
					this.isShooting = false;
					break;
				default:
					break;
			}
		});
	}
}
