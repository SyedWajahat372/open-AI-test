const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const status = document.getElementById("status");
const log = document.getElementById("log");
const localAudio = document.getElementById("localAudio");
let localStream = null;

function logMsg(msg) {
    log.textContent += msg + "\n";
    log.scrollTop = log.scrollHeight;
}

startBtn.onclick = async () => {
    startBtn.disabled = true;
    status.textContent = "Requesting mic access...";
    logMsg("Requesting mic access...");

    try {
        localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        localAudio.srcObject = localStream;

        logMsg("Mic access granted.");
        status.textContent = "Connected. Speak!";
        logMsg("Connected. Speak!");
        stopBtn.disabled = false;

    } catch (err) {
        status.textContent = "Error accessing mic: " + err.message;
        logMsg("Error: " + err.message);
        startBtn.disabled = false;
    }
};

stopBtn.onclick = () => {
    if (localStream) localStream.getTracks().forEach(track => track.stop());
    localAudio.srcObject = null;
    logMsg("Stopped.");
    status.textContent = "Stopped.";
    startBtn.disabled = false;
    stopBtn.disabled = true;
};
