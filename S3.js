let time = 600; // 10 phút
let interval = setInterval(updateTimer, 1000);

function updateTimer() {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    document.getElementById("timer").textContent =
        `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    if (time <= 60) {
        document.getElementById("timer").classList.add("red");
    }

    if (time === 0) {
        clearInterval(interval); // tránh memory leak
        document.getElementById("modal").classList.remove("hidden");
    }

    time--;
}
