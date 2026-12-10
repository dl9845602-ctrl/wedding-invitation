const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
const openBtn = document.getElementById('open-scroll-btn');
const scrollCover = document.getElementById('scroll-cover');

function openInvitation() {
  if (scrollCover) {
    scrollCover.classList.add('opened');
  }

  if (bgMusic && musicBtn) {
    bgMusic.play()
      .then(() => {
        musicBtn.textContent = '🎵';
      })
      .catch(() => {
        musicBtn.textContent = '🔇';
      });
  }
}

function toggleMusic() {
  if (!bgMusic || !musicBtn) return;

  if (bgMusic.paused) {
    bgMusic.play()
      .then(() => {
        musicBtn.textContent = '🎵';
      })
      .catch(() => {
        musicBtn.textContent = '🔇';
      });
  } else {
    bgMusic.pause();
    musicBtn.textContent = '🔇';
  }
}

if (openBtn) {
  openBtn.addEventListener('click', openInvitation);
}

if (musicBtn) {
  musicBtn.addEventListener('click', toggleMusic);
}

const weddingDate = new Date('November 1, 2027 08:00:00').getTime();

setInterval(() => {
  const now = Date.now();
  const distance = weddingDate - now;

  if (distance > 0) {
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl = document.getElementById('mins');
    const secsEl = document.getElementById('secs');

    if (daysEl) daysEl.textContent = days < 10 ? `0${days}` : String(days);
    if (hoursEl) hoursEl.textContent = hours < 10 ? `0${hours}` : String(hours);
    if (minsEl) minsEl.textContent = minutes < 10 ? `0${minutes}` : String(minutes);
    if (secsEl) secsEl.textContent = seconds < 10 ? `0${seconds}` : String(seconds);
  }
}, 1000);
