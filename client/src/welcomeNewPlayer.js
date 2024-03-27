export default class WelcomeNewPlayer {

    constructor(socket) {
        this.socket = socket;
        this.pseudo = null;
        this.init();
    }

    init() {
        const editPlayerSection = document.querySelector('.edit_player');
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
            this.socket.emit('editPlayerSkin', { skin: selectedSkin });
            editPlayerSection.classList.remove('show');
            editPlayerSection.classList.add('hide');
        });
    }
}
