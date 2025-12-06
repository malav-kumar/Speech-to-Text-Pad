const b = document.querySelector('.btn');
const stopBtn = document.querySelector('.stop');
const startBtn = document.querySelector('.start');
const d = document.querySelector('.main-note');
const inp = document.querySelector('.input');
const box = document.querySelector('.audiobox');
const output = document.querySelector('.area');

startBtn.style.display = 'none';
stopBtn.style.display = 'none';

let recognition;
let finalTranscript = "";
let lastInterim = "";

b.addEventListener('click', function () {

    box.style.display = 'none';
    d.style.display = 'none';

    inp.style.display = 'block';
    startBtn.style.display = 'block';
    stopBtn.style.display = 'block';

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;

    finalTranscript = "";
    lastInterim = "";

    recognition.onresult = (event) => {
        let interim = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;

            if (event.results[i].isFinal) {
                finalTranscript += transcript + " ";
            } else {
                interim = transcript;
            }
        }

        lastInterim = interim;
        output.value = finalTranscript + interim;
        output.scrollTop = output.scrollHeight;
    };
});

startBtn.addEventListener('click', () => {
    if (recognition) recognition.start();
});


stopBtn.addEventListener('click', () => {
    if (!recognition) return;

    recognition.stop();

    if (finalTranscript.trim() === "" && lastInterim.trim() !== "") {
        finalTranscript = lastInterim;
    }

    const n = document.createElement('div');
    n.classList.add('note');
    n.innerHTML = `<p>${finalTranscript}</p>`;
    d.append(n);

    inp.style.display = 'none';
    startBtn.style.display = 'none';
    stopBtn.style.display = 'none';
    box.style.display = 'flex';
    d.style.display = 'flex';
    output.value='';
});
