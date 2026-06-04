// Identify the language of the browser and set the language of the app accordingly
// This file is part of the Open Source project "web-tuner".

function getBrowserLanguage() {
    // Get the browser's language setting
    const language = navigator.language || navigator.userLanguage;
    return language.split('-')[0]; // Return only the language code (e.g., 'en', 'fr')
}

function setLanguage(language) {
    // Fallback to English if language not supported
    if (!translations[language]) language = 'en';
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach((element) => {
        const key = element.getAttribute('data-i18n');
        element.innerHTML = translations[language][key] || translations['en'][key];
    });
}
// Define translations for different languages
// This is a simple object to hold translations for different languages
// You can expand this object with more languages as needed
// It supports English, Portuguese, French, German, Spanish, Italian, Russian, Japanese, Chinese, Korean, Polish, Turkish, Arabic, Hindi, Thai, Vietnamese
const translations = {
    en: {
        title: 'Tuner',
        description: 'A simple and accurate tuner for your instrument.',
        startButton: 'Start Tuning',
        stopButton: 'Stop Tuning',
        closeButton: 'Close',
        warningTitle: 'Warning!',
        warningMessage: 'The better your microphone, <br>the better the tuner\'s accuracy.',
    },
    pt: {
        title: 'Afinador',
        description: 'Um afinador simples e preciso para o seu instrumento.',
        startButton: 'Começar a Afinar',
        stopButton: 'Parar de Afinar',
        closeButton: 'Fechar',
        warningTitle: 'Aviso!',
        warningMessage: 'Quanto melhor o seu microfone,<br>melhor será a precisão do afinador.',
    },
    // Add more languages here
    fr: {
        title: 'Accordeur',
        description: 'Un accordeur simple et précis pour votre instrument.',
        startButton: 'Commencer à accorder',
        stopButton: 'Arrêter d\'accorder',
        closeButton: 'Fermer',
        warningTitle: 'Avertissement!',
        warningMessage: 'Plus votre microphone est bon,<br>plus la précision de l\'accordeur sera élevée.',
    },
    de: {
        title: 'Stimmgerät',
        description: 'Ein einfaches und genaues Stimmgerät für Ihr Instrument.',
        startButton: 'Stimmen starten',
        stopButton: 'Stimmen stoppen',
        closeButton: 'Schließen',
        warningTitle: 'Warnung!',
        warningMessage: 'Je besser Ihr Mikrofon ist,<br>desto genauer wird das Stimmgerät sein.',
    },
    es: {
        title: 'Afinador',
        description: 'Un afinador simple y preciso para tu instrumento.',
        startButton: 'Comenzar a afinar',
        stopButton: 'Detener afinación',
        closeButton: 'Cerrar',
        warningTitle: '¡Advertencia!',
        warningMessage: 'Cuanto mejor sea tu micrófono,<br>mejor será la precisión del afinador.',
    },
    it: {
        title: 'Affinatore',
        description: 'Un semplice e preciso accordatore per il tuo strumento.',
        startButton: 'Inizia a sintonizzare',
        stopButton: 'Ferma la sintonizzazione',
        closeButton: 'Chiudi',
        warningTitle: 'Avviso!',
        warningMessage: 'Più è buono il tuo microfono,<br>più precisa sarà l\'accordatura.',
    },
    ru: {
        title: 'Настройщик',
        description: 'Простой и точный настройщик для вашего инструмента.',
        startButton: 'Начать настройку',
        stopButton: 'Остановить настройку',
        closeButton: 'Закрыть',
        warningTitle: 'Предупреждение!',
        warningMessage: 'Чем лучше ваш микрофон,<br>тем точнее будет настройка.',
    },
    ja: {
        title: 'チューナー',
        description: '楽器のためのシンプルで正確なチューナー。',
        startButton: '調律を開始',
        stopButton: '調律を停止',
        closeButton: '閉じる',
        warningTitle: '警告！',
        warningMessage: 'マイクが良ければ良いほど、<br>チューナーの精度が向上します。',
    },
    zh: {
        title: '调音器',
        description: '为您的乐器提供简单而准确的调音器。',
        startButton: '开始调音',
        stopButton: '停止调音',
        closeButton: '关闭',
        warningTitle: '警告！',
        warningMessage: '麦克风越好，<br>调音器的准确性就越高。',
    },
    ko: {
        title: '튜너',
        description: '악기를 위한 간단하고 정확한 튜너입니다.',
        startButton: '조율 시작',
        stopButton: '조율 중지',
        closeButton: '닫기',
        warningTitle: '경고!',
        warningMessage: '마이크가 좋을수록,<br>튜너의 정확도가 높아집니다.',
    },
    pl: {
        title: 'Stroik',
        description: 'Prosty i dokładny stroik do twojego instrumentu.',
        startButton: 'Rozpocznij strojenie',
        stopButton: 'Zatrzymaj strojenie',
        closeButton: 'Zamknij',
        warningTitle: 'Ostrzeżenie!',
        warningMessage: 'Im lepszy mikrofon,<br>tym lepsza dokładność stroika.',
    },
    tr: {
        title: 'Akortör',
        description: 'Enstrümanınız için basit ve doğru bir akortör.',
        startButton: 'Akort etmeye başla',
        stopButton: 'Akort etmeyi durdur',
        closeButton: 'Kapat',
        warningTitle: 'Uyarı!',
        warningMessage: 'Mikrofonunuz ne kadar iyi olursa,<br>akortörün doğruluğu o kadar iyi olur.',
    },
    ar: {
        title: 'مُوَازِن',
        description: 'مُوَازِن بسيط ودقيق لآلتك الموسيقية.',
        startButton: 'بدء الضبط',
        stopButton: 'إيقاف الضبط',
        closeButton: 'إغلاق',
        warningTitle: 'تحذير!',
        warningMessage: 'كلما كان الميكروفون لديك أفضل،<br>كانت دقة المُوَازِن أفضل.',
    },
    hi: {
        title: 'ट्यूनर',
        description: 'आपके उपकरण के लिए एक सरल और सटीक ट्यूनर।',
        startButton: 'ट्यूनिंग शुरू करें',
        stopButton: 'ट्यूनिंग बंद करें',
        closeButton: 'बंद करें',
        warningTitle: 'चेतावनी!',
        warningMessage: 'जितना बेहतर आपका माइक्रोफ़ोन,<br>उतना ही बेहतर ट्यूनर की सटीकता।',
    },
    th: {
        title: 'เครื่องปรับเสียง',
        description: 'เครื่องปรับเสียงที่เรียบง่ายและแม่นยำสำหรับเครื่องดนตรีของคุณ',
        startButton: 'เริ่มการปรับเสียง',
        stopButton: 'หยุดการปรับเสียง',
        closeButton: 'ปิด',
        warningTitle: 'คำเตือน!',
        warningMessage: 'ไมโครโฟนของคุณยิ่งดีขึ้น,<br>ความแม่นยำของเครื่องปรับเสียงก็จะยิ่งดีขึ้น',
    },
    vi: {
        title: 'Máy chỉnh âm',
        description: 'Máy chỉnh âm đơn giản và chính xác cho nhạc cụ của bạn.',
        startButton: 'Bắt đầu chỉnh âm',
        stopButton: 'Dừng chỉnh âm',
        closeButton: 'Đóng',
        warningTitle: 'Cảnh báo!',
        warningMessage: 'Microphone của bạn càng tốt,<br>độ chính xác của máy chỉnh âm càng cao.',
    },
    // Add more languages here
    // ...
};

function noSupport() {
    // Fallback to English if the language is not supported
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach((element) => {
        const key = element.getAttribute('data-i18n');
        element.innerHTML = translations['en'][key];
    });
}

// Description:
// This code sets the language of the app based on the user's browser settings.