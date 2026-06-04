let audioContext;
let analyser;
let dataArray;
let lastFrequency = null;
let frequencyHistory = [];
const historyLength = 25;
const MAX_JUMP = 30;
let consistentCounter = 0;
const CONSISTENT_THRESHOLD = 3;

window.onload = () => {
    document.getElementById("start-btn").disabled = false;
    document.getElementById("start-btn").addEventListener("click", startTuner);
};

async function startTuner() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const source = audioContext.createMediaStreamSource(stream);

        // Filtro passa-alta (Remove ruídos graves/microfone)
        const highpass = audioContext.createBiquadFilter();
        highpass.type = "highpass";
        highpass.frequency.setValueAtTime(50, audioContext.currentTime); // Ajustável

        // Filtro passa-baixa (Remove harmônicos agudos)
        const lowpass = audioContext.createBiquadFilter();
        lowpass.type = "lowpass";
        lowpass.frequency.setValueAtTime(500, audioContext.currentTime); // menor que 1000Hz
        lowpass.Q.setValueAtTime(1, audioContext.currentTime); // suaviza transição

        analyser = audioContext.createAnalyser();
        analyser.fftSize = 4096;
        dataArray = new Float32Array(analyser.fftSize);

        // Conexão: origem → highpass → lowpass → analyser
        source.connect(highpass);
        highpass.connect(lowpass);
        lowpass.connect(analyser);

        updatePitch();
    } catch (e) {
        alert("Erro ao acessar o microfone: " + e.message);
    }
}

function autoCorrelate(buf, sampleRate) {
    let SIZE = buf.length;
    let rms = 0;
    for (let i = 0; i < SIZE; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / SIZE);
    if (rms < 0.005) return -1;

    let c = new Array(SIZE).fill(0);
    for (let i = 0; i < SIZE; i++) {
        for (let j = 0; j < SIZE - i; j++) {
            c[i] += buf[j] * buf[j + i];
        }
    }

    let d = 0;
    while (c[d] > c[d + 1]) d++;
    let maxval = -1, maxpos = -1;
    for (let i = d; i < SIZE; i++) {
        if (c[i] > maxval) {
            maxval = c[i];
            maxpos = i;
        }
    }

    let T0 = maxpos;
    return sampleRate / T0;
}

function getNoteName(frequency) {
    const noteStrings = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const A4 = 440;
    const semitone = 12 * Math.log2(frequency / A4);
    const midi = Math.round(semitone + 69);
    const note = noteStrings[midi % 12];
    const octave = Math.floor(midi / 12) - 1;
    return note + octave;
}

function updatePitch() {
    analyser.getFloatTimeDomainData(dataArray);
    const newFreq = autoCorrelate(dataArray, audioContext.sampleRate);

    if (newFreq !== -1 && newFreq <= 1000) {
        const avg = frequencyHistory.reduce((a, b) => a + b, 0) / (frequencyHistory.length || 1);

        if (
            frequencyHistory.length === 0 ||
            Math.abs(newFreq - avg) < MAX_JUMP ||
            consistentCounter >= CONSISTENT_THRESHOLD
        ) {
            frequencyHistory.push(newFreq);
            if (frequencyHistory.length > historyLength) {
                frequencyHistory.shift();
            }
            consistentCounter = 0;
        } else {
            consistentCounter++;
        }
    }

    if (frequencyHistory.length > 0) {
        lastFrequency = frequencyHistory.reduce((a, b) => a + b, 0) / frequencyHistory.length;
        document.getElementById("frequency").textContent = lastFrequency.toFixed(1) + " Hz";
        const note = getNoteName(lastFrequency);
        document.getElementById("note").textContent = note;
        updateNeedle(note, lastFrequency);
        updateNoteDisplay(note);
    }

    requestAnimationFrame(updatePitch);
}

function updateNeedle(note, frequency) {
    const A4 = 440;
    const semitone = 12 * Math.log2(frequency / A4);
    const deviation = semitone - Math.round(semitone);
    const angle = deviation * 60;
    const needle = document.getElementById("needle");
    const noteDisplay = document.getElementById("note");

    needle.style.transform = `rotate(${angle}deg)`;

    const absDeviation = Math.abs(deviation);
    if (absDeviation < 0.1) {
        noteDisplay.style.color = "#0f0";
    } else if (absDeviation < 0.3) {
        noteDisplay.style.color = "#ff0";
    } else {
        noteDisplay.style.color = "#f00";
    }
}

function updateNoteDisplay(currentNote) {
    const noteStrings = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const match = currentNote.match(/^([A-G]#?)(\d)$/);
    if (!match) return;

    const [_, note, octaveStr] = match;
    const octave = parseInt(octaveStr);
    const noteIndex = noteStrings.indexOf(note);
    if (noteIndex === -1) return;

    const prevNotes = [];
    const nextNotes = [];

    for (let i = -2; i <= 2; i++) {
        if (i === 0) continue;
        let idx = noteIndex + i;
        let oct = octave;

        if (idx < 0) {
            idx += 12;
            oct -= 1;
        } else if (idx >= 12) {
            idx -= 12;
            oct += 1;
        }

        const noteName = noteStrings[idx] + oct;
        if (i < 0) {
            prevNotes.push(noteName);
        } else {
            nextNotes.push(noteName);
        }
    }

    const notePrevElems = document.querySelectorAll(".note-prev");
    const noteNextElems = document.querySelectorAll(".note-next");

    notePrevElems.forEach((el, i) => {
        el.textContent = prevNotes[i] || '';
    });
    noteNextElems.forEach((el, i) => {
        el.textContent = nextNotes[i] || '';
    });
}