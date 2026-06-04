function openPopup() {
    const popup = document.createElement('div');
    popup.id = 'popup';
    popup.style.border = '1px solid rgba(255, 255, 255, 0.1)';
    popup.style.borderRadius = '8px';
    popup.style.position = 'fixed';
    popup.style.top = '50%';
    popup.style.left = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.backgroundColor = '#0f0f23';
    popup.style.padding = '20px';
    popup.style.boxShadow = '0 0 10px radial-gradient(ellipse at center, #0f0f23 0%, #000000 100%);';
    popup.innerHTML = `
    <h2 data-i18n="warningTitle">Aviso!</h2>
    <p data-i18n="warningMessage">Quanto melhor o seu microfone<br>
    melhor será a precisão do afinador.</p>
    <button id="closePopup" data-i18n="closeButton">Fechar</button>
  `;

    document.body.appendChild(popup);

    document.getElementById('closePopup').addEventListener('click', () => {
        document.body.removeChild(popup);
    });
    // Add event listener to close the popup when clicking outside of it
    popup.addEventListener('click', (event) => {
        if (event.target = popup) {
            document.body.removeChild(popup);
        }
    });
}
openPopup();