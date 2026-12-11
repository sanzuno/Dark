const release = new Date(2026, 11, 18)
const timer = document.getElementById('timer');
const interval = setInterval(updateCountdown, 1000);

function updateCountdown() {
    const remaining = Math.ceil((release - Date.now()) / 1000);
    if (remaining <= 0) {
        timer.textContent = 'Angry Bird - 3 has arrived';
        clearInterval(interval);
        return;
    }
    const days = String(Math.floor(remaining / 86400)).padStart(2, '0');
    const hours =  String(Math.floor(remaining / 3600) % 24).padStart(2, '0');
    const minutes = String(Math.floor(remaining / 60) % 24).padStart(2, '0');
    const seconds = String(remaining % 60).padStart(2, '0');

    timer.terxtContext = `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;

}

updateCountdown();
