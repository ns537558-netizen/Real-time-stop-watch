const socket = io();

/* ========== Digital Clock (Socket) ========== */
socket.on("clock", (time) => {
    document.getElementById("clock").innerText = time;
});

/* ========== Local Stopwatch (Without Socket) ========== */
let localTime = 0;
let localInterval = null;

function formatTime(seconds) {
    let hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    let mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    let secs = String(seconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
}

function startLocal() {
    if (!localInterval) {
        localInterval = setInterval(() => {
            localTime++;
            document.getElementById("localStopwatch").innerText = formatTime(localTime);
        }, 1000);
    }
}

function stopLocal() {
    clearInterval(localInterval);
    localInterval = null;
}

function resetLocal() {
    localTime = 0;
    document.getElementById("localStopwatch").innerText = "00:00:00";
}

/* ========== Socket Stopwatch (Real-Time) ========== */
function startSocket() {
    socket.emit("start");
}

function stopSocket() {
    socket.emit("stop");
}

function resetSocket() {
    socket.emit("reset");
}

socket.on("updateStopwatch", (time) => {
    document.getElementById("socketStopwatch").innerText = time;
});