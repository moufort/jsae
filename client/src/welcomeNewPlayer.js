export default class WelcomeNewPlayer {

    constructor(socket, pseudo) {
        this.socket = socket;
        this.pseudo = pseudo;
        this.init();
    }

    init() {
        const editPlayerSection = document.querySelector('.edit_player');
        editPlayerSection.classList.add('show');
        editPlayerSection.classList.remove('hide');
        const globalMenu = document.querySelector('.global_menu');
        globalMenu.classList.add('hide');
        globalMenu.classList.remove('show');
        const skinSelect = editPlayerSection.querySelector('.skin');
        const previewImg = editPlayerSection.querySelector('.previewImg');

        const skins = ['default', 'red', 'green'];
        skins.forEach(skin => {
            const option = document.createElement('option');
            option.value = skin;
            option.textContent = skin;
            skinSelect.appendChild(option);
        });

        skinSelect.addEventListener('change', () => {
            const selectedSkin = skinSelect.value;
            console.log(selectedSkin);
            previewImg.src = `./image/skins/${selectedSkin}.png`;
        });



        const editPlayerForm = editPlayerSection.querySelector('.editPlayerForm');
        editPlayerForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const selectedSkin = skinSelect.value;
            this.socket.emit('editPlayerSkin', { pseudo: this.pseudo, skin: selectedSkin });
            editPlayerSection.classList.remove('show');
            editPlayerSection.classList.add('hide');
            globalMenu.classList.add('show');
            globalMenu.classList.remove('hide');
        });
    }
}
