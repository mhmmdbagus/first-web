document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('intro-video');
  const placeholder = document.getElementById('video-placeholder');
  const playBtn = document.getElementById('play-btn');
  const miniPlayBtn = document.getElementById('mini-play-btn');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');
  const timeDisplay = document.getElementById('time-display');

  const continueBtn = document.getElementById('continue-btn');
  const container = document.querySelector('.container');
  const transitionOverlay = document.getElementById('transition-overlay');

  // --- KONTROL VIDEO ---
  function toggleVideo() {
    const sourceEl = video.querySelector('source');
    // Cek jika file video sudah dimasukkan
    if (!sourceEl || !sourceEl.getAttribute('src')) {
      placeholder.querySelector('.video-caption').textContent = '[ Masukkan file video di tag <source src="..."> ]';
      return;
    }

    if (video.paused) {
      video.play();
      placeholder.classList.add('hidden');
      miniPlayBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;
    } else {
      video.pause();
      placeholder.classList.remove('hidden');
      miniPlayBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
    }
  }

  playBtn.addEventListener('click', toggleVideo);
  miniPlayBtn.addEventListener('click', toggleVideo);

  video.addEventListener('timeupdate', () => {
    if (!video.duration) return;
    const percent = (video.currentTime / video.duration) * 100;
    progressFill.style.width = `${percent}%`;

    const mins = Math.floor(video.currentTime / 60).toString().padStart(2, '0');
    const secs = Math.floor(video.currentTime % 60).toString().padStart(2, '0');
    timeDisplay.textContent = `${mins}:${secs}`;
  });

  progressBar.addEventListener('click', (e) => {
    if (!video.duration) return;
    const rect = progressBar.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    video.currentTime = pos * video.duration;
  });

  // --- ANIMASI TOMBOL & PINDAH HALAMAN ---
  continueBtn.addEventListener('click', () => {
    // 1. Trigger animasi gelombang pada tombol
    continueBtn.classList.add('clicked');

    // 2. Animasi kartu utama mengecil halus
    setTimeout(() => {
      container.classList.add('exiting');
    }, 220);

    // 3. Munculkan layar transisi penuh
    setTimeout(() => {
      transitionOverlay.classList.add('active');
    }, 450);

    // 4. Pindah ke halaman berikutnya setelah animasi selesai
    setTimeout(() => {
      // Ganti 'home.html' dengan nama file halaman tujuan Anda
      window.location.href = 'home.html';
    }, 1250);
  });
});