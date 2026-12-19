(() => {
  'use strict';

  const welcomeScreen = document.getElementById('welcomeScreen');
  const openExperience = document.getElementById('openExperience');
  const envelopeButton = document.getElementById('envelopeButton');
  const letterModal = document.getElementById('letterModal');
  const envelopeHint = document.getElementById('envelopeHint');
  const surpriseButton = document.getElementById('surpriseButton');
  const surpriseNote = document.getElementById('surpriseNote');
  const heartRain = document.getElementById('heartRain');

  function startExperience() {
    if (!welcomeScreen) return;
    welcomeScreen.classList.add('is-hidden');
    welcomeScreen.setAttribute('aria-hidden', 'true');
    document.body.classList.add('experience-open');
  }

  // The inline fallback on the welcome button also supports a tap if this
  // external script is delayed or unavailable on a freshly deployed Pages site.
  openExperience?.addEventListener('click', startExperience);

  const letterPaperFull = document.getElementById('letterPaperFull');
  const letterScrollProgress = document.getElementById('letterScrollProgress');
  let letterOpenTimers = [];

  function clearLetterTimers() {
    letterOpenTimers.forEach(window.clearTimeout);
    letterOpenTimers = [];
  }

  function updateLetterScrollProgress() {
    if (!letterPaperFull || !letterScrollProgress) return;
    const maxScroll = letterPaperFull.scrollHeight - letterPaperFull.clientHeight;
    const progress = maxScroll > 0 ? letterPaperFull.scrollTop / maxScroll : 1;
    letterScrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  }

  function openLetter() {
    if (!envelopeButton || !letterModal || envelopeButton.classList.contains('is-opening')) return;
    clearLetterTimers();
    envelopeButton.classList.add('is-opening', 'is-open');
    envelopeButton.disabled = true;
    envelopeButton.setAttribute('aria-expanded', 'true');
    envelopeHint.textContent = 'MOMEN SPESIAL UNTUK MOM…';

    // Step 1: the envelope flap opens and the paper slides out.
    letterOpenTimers.push(window.setTimeout(() => {
      letterModal.classList.add('is-visible');
      letterModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      letterPaperFull.scrollTop = 0;
      updateLetterScrollProgress();
    }, 720));

    // Step 2: the small sheet unfolds into a full letter.
    letterOpenTimers.push(window.setTimeout(() => {
      letterModal.classList.add('is-unfolded');
    }, 860));

    // Step 3: the writing appears in order, one paragraph after another.
    letterOpenTimers.push(window.setTimeout(() => {
      letterModal.classList.add('is-written');
      letterPaperFull?.focus({ preventScroll: true });
      updateLetterScrollProgress();
    }, 1900));
  }

  function closeLetter() {
    clearLetterTimers();
    letterModal.classList.remove('is-visible', 'is-unfolded', 'is-written');
    letterModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    envelopeButton.classList.remove('is-open', 'is-opening');
    envelopeButton.disabled = false;
    envelopeButton.setAttribute('aria-expanded', 'false');
    envelopeHint.textContent = 'KLIK AMPLOP UNTUK MEMBUKA SURAT';
    letterScrollProgress && (letterScrollProgress.style.transform = 'scaleX(0)');
    envelopeButton.focus({ preventScroll: true });
  }

  envelopeButton?.addEventListener('click', openLetter);
  letterPaperFull?.addEventListener('scroll', updateLetterScrollProgress, { passive: true });
  letterModal?.querySelectorAll('[data-close-letter]').forEach((element) => {
    element.addEventListener('click', closeLetter);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && letterModal.classList.contains('is-visible')) closeLetter();
  });

  function startHeartRain() {
    if (!heartRain) return;

    // Start each heart separately so Mom can clearly see the falling sequence.
    // The positions sweep across the screen, then return in the opposite direction.
    heartRain.replaceChildren();
    heartRain.classList.add('is-active');

    const positions = [8, 25, 42, 59, 76, 93, 84, 67, 50, 33, 16, 5, 14, 38, 62, 86];
    const symbols = ['♥', '♡', '♥', '♡'];
    const interval = 0.46;

    positions.forEach((position, index) => {
      const heart = document.createElement('span');
      heart.className = 'falling-heart';
      heart.textContent = symbols[index % symbols.length];
      heart.setAttribute('aria-hidden', 'true');
      heart.style.left = `${position}%`;
      heart.style.setProperty('--delay', `${index * interval}s`);
      heart.style.setProperty('--duration', '4.15s');
      heart.style.setProperty('--drift', `${(index % 2 === 0 ? 1 : -1) * (18 + (index % 4) * 8)}px`);
      heart.style.setProperty('--size', `${25 + (index % 3) * 6}px`);
      heartRain.appendChild(heart);

      heart.addEventListener('animationend', () => heart.remove(), { once: true });
    });

    // Last heart starts after 6.9 seconds and needs another 4.15 seconds to fall.
    // Keep the overlay visible until the complete sequence has finished.
    window.setTimeout(() => heartRain.classList.remove('is-active'), 11800);
  }

  surpriseButton?.addEventListener('click', () => {
    startHeartRain();
    if (surpriseNote) surpriseNote.classList.add('is-visible');
    surpriseButton.innerHTML = 'Kejutan untuk Mom terbuka <span aria-hidden="true">♡</span>';
    surpriseButton.disabled = true;
    surpriseButton.setAttribute('aria-pressed', 'true');
    surpriseButton.style.opacity = '.86';
  });

  // Reveal sections as they enter the viewport. The fallback keeps content visible
  // in browsers that do not support IntersectionObserver.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const saveButton = document.getElementById('saveCardButton');
  const saveStatus = document.getElementById('saveStatus');
  saveButton?.addEventListener('click', async () => {
    if (typeof window.createMothersDayCard !== 'function') {
      saveStatus.textContent = 'Maaf, kartu belum bisa dibuat. Coba muat ulang halaman.';
      return;
    }
    saveButton.disabled = true;
    saveButton.innerHTML = '<span class="download-icon" aria-hidden="true">…</span> Menyiapkan kartu';
    saveStatus.textContent = 'Sedang membuat kartu PNG beresolusi tinggi…';
    try {
      await window.createMothersDayCard();
      saveStatus.textContent = 'Kartu berhasil dibuat. Periksa folder Downloads kamu. ♡';
    } catch (error) {
      console.error('Gagal membuat kartu ucapan:', error);
      saveStatus.textContent = 'Kartu gagal disimpan. Coba gunakan browser terbaru.';
    } finally {
      saveButton.disabled = false;
      saveButton.innerHTML = '<span class="download-icon" aria-hidden="true">↓</span> Simpan kartu ucapan';
    }
  });
})();
