## 🎸 Web Tuner – Afinador Online de Instrumentos

Bem-vindo ao **Web Tuner**, um aplicativo gratuito de afinador de instrumentos que roda diretamente no navegador! Ele detecta o som tocado em tempo real usando o microfone do seu dispositivo e mostra qual nota está sendo captada, além de indicar se está afinada, desafinada para cima ou para baixo.

🔗 Acesse: [https://web-tuner.netlify.app](https://web-tuner.netlify.app)

---

### 🎯 Funcionalidades

- 🎤 Captura de áudio via microfone (Web Audio API)
- 🎵 Detecção automática da frequência fundamental (pitch)
- 🎚️ Visualização de nota e precisão (agulha de afinação)
- 🔄 Atualização em tempo real
- 💯 Funciona direto no navegador (sem instalar nada)
- 🌐 Detecta automáticamente o idioma do navegador e modifica no aplicativo.

---

### 🚀 Como usar

1. Clique em **“Iniciar”** (Start).
2. Permita o uso do microfone.
3. Toque uma nota no seu instrumento (violão, violino, baixo etc.).
4. Veja a nota detectada e o quanto precisa ajustar.

---

### 📷 Prévia do App

<sub>![image](https://github.com/user-attachments/assets/a1029a93-7575-4196-9bd4-cc0ee7519677)</sub>

---

### 🛠️ Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro (sem frameworks)
- Web Audio API
- Netlify Hosting

---

### 💻 Testado em

- ✅ Google Chrome
- ✅ Firefox
- ✅ Microsoft Edge
- ⚠️ Funcionalidade limitada no Safari móvel (porque limita acesso ao microfone)

---

### 📂 Estrutura do projeto

```
/
├── index.html         # Página principal
├── language.js          # Lógica de troca de idioma
├── popup.js          # Lógica para iniciar o aviso
├── style.css          # Estilo visual
├── tuner.js          # Lógica de detecção de frequência
├── README.md          # Documentação do projeto
```

---

### ✅ Para desenvolvedores

Se quiser clonar e rodar localmente:

```bash
git clone https://github.com/seu-usuario/web-tuner.git
cd web-tuner
open index.html
```

Ou abra direto no navegador clicando duas vezes no arquivo `index.html`.

---

### 📌 Observações

- É necessário que o navegador tenha acesso ao microfone.
- Recomendado usar com instrumentos acústicos ou conectando o instrumento via microfone externo.
- Quanto melhor o microfone, mais precisa a captação da frequência.

---

### 🌍 Deploy

O projeto está publicado gratuitamente no [Netlify](https://netlify.com). Para publicar seu próprio fork ou versão:

1. Faça um fork do projeto
2. Conecte seu repositório a um projeto no Netlify
3. O deploy será feito automaticamente a cada push

---

### 🙌 Contribuições

Pull requests são bem-vindos!

Se você tem ideias de funcionalidades novas, melhorias de precisão ou de interface, fique à vontade para abrir uma **issue** ou enviar uma **PR**.

---

### 📄 Licença

<a href="https://github.com/lorenzoprais/web-tuner">web-tuner</a> © 2025 by <a href="https://github.com/lorenzoprais">Lorenzo Costa Prais</a> is licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a><img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" style="width: 16px; height: 16px; margin-left: .2em;"><img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" style="width: 16px; height: 16px; margin-left: .2em;">
<img src="https://mirrors.creativecommons.org/presskit/icons/sa.svg" style="width: 16px; height: 16px; margin-left: .2em;">
