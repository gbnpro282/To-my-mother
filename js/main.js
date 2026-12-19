(() => {
  'use strict';

  const welcomeScreen = document.getElementById('welcomeScreen');
  const openExperience = document.getElementById('openExperience');
  const surpriseButton = document.getElementById('surpriseButton');
  const surpriseOverlay = document.getElementById('surpriseOverlay');
  const surprisePanel = document.getElementById('surprisePanel');
  const closeSurprise = document.getElementById('closeSurprise');
  const surpriseScene = document.getElementById('surpriseScene');
  const envelopeButton = document.getElementById('envelopeButton');
  const surpriseHint = document.getElementById('surpriseHint');
  const surpriseNote = document.getElementById('surpriseNote');
  const heartRain = document.getElementById('heartRain');
  const surprisePaperScroll = document.getElementById('surprisePaperScroll');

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

    // A deliberate left-to-right cascade followed by a gentle return wave.
    const lanes = [2, 98, 5, 95, 8, 92, 3, 97, 6, 94, 1, 99, 7, 93, 4, 96, 9, 91, 2, 98];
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
      heart.style.setProperty('--size', `${16 + (index % 4) * 3}px`);
      heart.appendChild(glyph);
      heartRain.appendChild(heart);
    });

    heartRainTimer = window.setTimeout(() => {
      heartRain.classList.remove('is-active');
      heartRain.replaceChildren();
    }, 10000);
  }

  function openSurprisePanel() {
    if (!surpriseOverlay) return;
    surpriseOverlay.classList.add('is-open');
    surpriseOverlay.setAttribute('aria-hidden', 'false');
    surpriseButton?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('surprise-modal-open');
    window.setTimeout(() => {
      if (surpriseScene?.classList.contains('is-letter-open')) closeSurprise?.focus();
      else envelopeButton?.focus();
    }, 680);
  }

  function closeSurprisePanel() {
    if (!surpriseOverlay) return;
    surpriseOverlay.classList.remove('is-open');
    surpriseOverlay.setAttribute('aria-hidden', 'true');
    surpriseButton?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('surprise-modal-open');
    surpriseButton?.focus();
  }

  surpriseButton?.addEventListener('click', openSurprisePanel);
  closeSurprise?.addEventListener('click', closeSurprisePanel);
  surpriseOverlay?.addEventListener('click', (event) => {
    if (event.target === surpriseOverlay) closeSurprisePanel();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && surpriseOverlay?.classList.contains('is-open')) {
      closeSurprisePanel();
    }
  });

  let revealTimers = [];
  function revealLetter() {
    if (!surpriseScene || surpriseScene.classList.contains('is-opening')) return;
    revealTimers.forEach(window.clearTimeout);
    revealTimers = [];

    envelopeButton?.setAttribute('aria-expanded', 'true');
    if (envelopeButton) envelopeButton.disabled = true;
    if (surpriseHint) surpriseHint.textContent = 'Amplopnya terbuka… ada pesan khusus untuk Mom. ♡';

    // The reveal is paced as three distinct beats: seal, envelope, then unfolding paper.
    surpriseScene.classList.add('is-opening');

    revealTimers.push(window.setTimeout(() => {
      surpriseScene.classList.add('is-unfolding');
    }, 620));

    revealTimers.push(window.setTimeout(() => {
      surpriseScene.classList.add('is-letter-open');
      surprisePanel?.classList.add('is-letter-open');
      if (surpriseHint) surpriseHint.textContent = 'Dari Guido, dengan sepenuh hati. ♡';
      if (surprisePaperScroll) {
        surprisePaperScroll.scrollTop = 0;
        surprisePaperScroll.focus({ preventScroll: true });
      }
    }, 1450));

    // The hearts arrive after the paper has opened and the message has begun to appear.
    revealTimers.push(window.setTimeout(startHeartRain, 3150));
    revealTimers.push(window.setTimeout(() => {
      surpriseNote?.classList.add('is-visible');
    }, 5200));
  }
  envelopeButton?.addEventListener('click', revealLetter);

  // Reveal content gently as it enters view; stagger cards for a natural rhythm.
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
