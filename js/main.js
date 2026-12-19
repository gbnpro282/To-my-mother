(() => {
  'use strict';

  const welcomeScreen = document.getElementById('welcomeScreen');
  const openExperience = document.getElementById('openExperience');
  const surpriseButton = document.getElementById('surpriseButton');
  const surpriseStage = document.getElementById('surpriseStage');
  const surpriseNote = document.getElementById('surpriseNote');
  const heartRain = document.getElementById('heartRain');

  function startExperience() {
    if (!welcomeScreen) return;
    welcomeScreen.classList.add('is-hidden');
    welcomeScreen.setAttribute('aria-hidden', 'true');
    document.body.classList.add('experience-open');
  }

  openExperience?.addEventListener('click', startExperience);

  let heartRainTimer = 0;
  function startHeartRain() {
    if (!heartRain) return;
    window.clearTimeout(heartRainTimer);
    heartRain.replaceChildren();
    heartRain.classList.add('is-active');

    // Hearts fall in a visible left-to-right cascade, then a softer return wave.
    const lanes = [6, 16, 26, 36, 46, 56, 66, 76, 86, 96, 91, 81, 71, 61, 51, 41, 31, 21, 11, 3];
    const symbols = ['♥', '♡', '♥', '♡', '♥'];
    const stagger = 0.23;

    lanes.forEach((lane, index) => {
      const heart = document.createElement('span');
      const glyph = document.createElement('i');
      heart.className = 'falling-heart';
      glyph.textContent = symbols[index % symbols.length];
      heart.setAttribute('aria-hidden', 'true');
      heart.style.left = `${lane}%`;
      heart.style.setProperty('--delay', `${index * stagger}s`);
      heart.style.setProperty('--duration', `${4.2 + (index % 4) * 0.22}s`);
      heart.style.setProperty('--drift', `${(index % 2 ? -1 : 1) * (18 + (index % 5) * 7)}px`);
      heart.style.setProperty('--size', `${20 + (index % 4) * 5}px`);
      heart.appendChild(glyph);
      heartRain.appendChild(heart);
    });

    // The last heart has an individual delay and duration; keep the layer until it lands.
    heartRainTimer = window.setTimeout(() => {
      heartRain.classList.remove('is-active');
      heartRain.replaceChildren();
    }, 10000);
  }

  let surpriseTimers = [];
  function clearSurpriseTimers() {
    surpriseTimers.forEach(window.clearTimeout);
    surpriseTimers = [];
  }

  surpriseButton?.addEventListener('click', () => {
    if (!surpriseStage || surpriseStage.classList.contains('is-opening')) return;
    clearSurpriseTimers();
    surpriseButton.disabled = true;
    surpriseButton.setAttribute('aria-expanded', 'true');
    surpriseButton.innerHTML = 'Dengan sepenuh hati, untuk Mom <span aria-hidden="true">♡</span>';
    surpriseStage.setAttribute('aria-hidden', 'false');

    // Three clear beats: the envelope opens, the letter unfolds, then the words appear.
    surpriseStage.classList.add('is-opening');
    surpriseTimers.push(window.setTimeout(startHeartRain, 380));
    surpriseTimers.push(window.setTimeout(() => {
      surpriseStage.classList.add('is-unfolded');
    }, 920));
    surpriseTimers.push(window.setTimeout(() => {
      surpriseStage.classList.add('is-written');
      if (surpriseNote) surpriseNote.classList.add('is-visible');
    }, 1650));

    // Bring the revealed letter into a comfortable reading position on small screens.
    surpriseTimers.push(window.setTimeout(() => {
      const paper = document.getElementById('surprisePaper');
      if (window.matchMedia('(max-width: 800px)').matches && paper) {
        paper.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 1250));
  });

  // Reveal content gently as it enters view; stagger cards for a more natural rhythm.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const saveButton = document.getElementById('saveCardButton');
  const saveStatus = document.getElementById('saveStatus');
  saveButton?.addEventListener('click', async () => {
    if (typeof window.createMothersDayCard !== 'function') {
      if (saveStatus) saveStatus.textContent = 'Maaf, kartu belum bisa dibuat. Coba muat ulang halaman.';
      return;
    }
    saveButton.disabled = true;
    saveButton.innerHTML = '<span class="download-icon" aria-hidden="true">…</span> Menyiapkan kartu';
    if (saveStatus) saveStatus.textContent = 'Sedang membuat kartu PNG beresolusi tinggi…';
    try {
      await window.createMothersDayCard();
      if (saveStatus) saveStatus.textContent = 'Kartu berhasil dibuat. Periksa folder Downloads kamu. ♡';
    } catch (error) {
      console.error('Gagal membuat kartu ucapan:', error);
      if (saveStatus) saveStatus.textContent = 'Kartu gagal disimpan. Coba gunakan browser terbaru.';
    } finally {
      saveButton.disabled = false;
      saveButton.innerHTML = '<span class="download-icon" aria-hidden="true">↓</span> Simpan kartu ucapan';
    }
  });
})();
