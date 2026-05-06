// Simple fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

const countdownNodes = {
    days: document.getElementById('countdown-days'),
    hours: document.getElementById('countdown-hours'),
    minutes: document.getElementById('countdown-minutes'),
    seconds: document.getElementById('countdown-seconds')
};
const countdownContainer = document.getElementById('wedding-countdown');
const countdownFinished = document.getElementById('countdown-finished');
const weddingDate = new Date(2026, 7, 18, 13, 0, 0);

function updateCountdown() {
    if (!countdownNodes.days || !countdownNodes.hours || !countdownNodes.minutes || !countdownNodes.seconds) {
        return true;
    }

    const now = new Date();
    const diff = weddingDate.getTime() - now.getTime();

    if (diff <= 0) {
        countdownNodes.days.textContent = '0';
        countdownNodes.hours.textContent = '0';
        countdownNodes.minutes.textContent = '0';
        countdownNodes.seconds.textContent = '0';

        if (countdownContainer && countdownFinished) {
            countdownContainer.hidden = true;
            countdownFinished.hidden = false;
        }
        return false;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    countdownNodes.days.textContent = String(days);
    countdownNodes.hours.textContent = String(hours).padStart(2, '0');
    countdownNodes.minutes.textContent = String(minutes).padStart(2, '0');
    countdownNodes.seconds.textContent = String(seconds).padStart(2, '0');
    return true;
}

const shouldContinue = updateCountdown();
if (shouldContinue) {
    setInterval(updateCountdown, 1000);
}