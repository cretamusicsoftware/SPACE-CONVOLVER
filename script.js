const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

let dryBuffer = null;
let convolverNode = audioCtx.createConvolver();
let dryGain = audioCtx.createGain();
let wetGain = audioCtx.createGain();
let sourceNode = null;

// 1. Loader for Dry Audio
document.getElementById('dry-audio').onchange = async (e) => {
    const buffer = await decodeFile(e.target.files[0]);
    dryBuffer = buffer;
    checkReady();
};

// 2. Loader for Impulse Response (The Space)
document.getElementById('ir-file').onchange = async (e) => {
    const buffer = await decodeFile(e.target.files[0]);
    convolverNode.buffer = buffer; // This is the magic line
    checkReady();
};

async function decodeFile(file) {
    const arrayBuffer = await file.arrayBuffer();
    return await audioCtx.decodeAudioData(arrayBuffer);
}

function checkReady() {
    if (dryBuffer && convolverNode.buffer) {
        const btn = document.getElementById('play-btn');
        btn.disabled = false;
        btn.innerText = "ENGAGE SPACE CONVOLUTION";
        btn.classList.add('active');
    }
}

function startPlayback() {
    if (sourceNode) sourceNode.stop();

    sourceNode = audioCtx.createBufferSource();
    sourceNode.buffer = dryBuffer;
    sourceNode.loop = true;

    // PARALLEL ROUTING (Dry/Wet Mix)
    // 1. The Dry Path (original sound)
    sourceNode.connect(dryGain);
    dryGain.connect(audioCtx.destination);

    // 2. The Wet Path (the reverb)
    sourceNode.connect(convolverNode);
    convolverNode.connect(wetGain);
    wetGain.connect(audioCtx.destination);

    sourceNode.start();
}

// 3. The Mix Control
document.getElementById('wet-mix').oninput = (e) => {
    const val = parseFloat(e.target.value);
    // Simple linear crossfade
    dryGain.gain.setValueAtTime(1 - val, audioCtx.currentTime);
    wetGain.gain.setValueAtTime(val, audioCtx.currentTime);
};

document.getElementById('play-btn').onclick = () => {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    startPlayback();
};