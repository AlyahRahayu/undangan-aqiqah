function openInvitation() {
    document.getElementById("opening").style.display = "none";
    document.getElementById("content").classList.remove("hidden");
}

// COUNTDOWN
const eventDate = new Date("April 20, 2026 10:00:00").getTime();
const timer = document.getElementById("timer");

setInterval(() => {
    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    timer.innerHTML = `${days} Hari ${hours} Jam ${minutes} Menit`;
}, 1000);
