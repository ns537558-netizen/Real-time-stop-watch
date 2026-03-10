const express = require("express");
const http = require("http");
const socketIo = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static("public"));

// Real-time clock broadcast
setInterval(() => {
    const currentTime = new Date().toLocaleTimeString();
    io.emit("clock", currentTime);
}, 1000);

// Stopwatch logic
let stopwatchTime = 0;
let interval = null;

io.on("connection", (socket) => {
    console.log("User connected");

    socket.emit("updateStopwatch", stopwatchTime);

    socket.on("start", () => {
        if (!interval) {
            interval = setInterval(() => {
                stopwatchTime++;
                io.emit("updateStopwatch", stopwatchTime);
            }, 1000);
        }
    });

    socket.on("stop", () => {
        clearInterval(interval);
        interval = null;
    });

    socket.on("reset", () => {
        stopwatchTime = 0;
        io.emit("updateStopwatch", stopwatchTime);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});

server.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
});