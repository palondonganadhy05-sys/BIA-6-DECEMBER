(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const stage = document.getElementById('stage');
  const counter = document.getElementById('counter');
  const progress = document.getElementById('progressBar');
  const notesPanel = document.getElementById('notesPanel');
  const notesText = document.getElementById('notesText');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  let index = 0;
  let controlsTimer;

  function showSlide(nextIndex) {
    index = Math.max(0, Math.min(slides.length - 1, nextIndex));
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
      slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
    });
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    progress.style.width = `${((index + 1) / slides.length) * 100}%`;
    notesText.textContent = slides[index].dataset.notes || '';
    prev.disabled = index === 0;
    next.textContent = index === slides.length - 1 ? 'Ulangi ↻' : 'Lanjut →';
    document.title = `${slides[index].dataset.title} — Tuhan Berikan Keberanian`;
    stage.classList.remove('hide-ui');
  }
  function advance() {
    if (index === slides.length - 1) showSlide(0);
    else showSlide(index + 1);
  }
  function toggleNotes() { notesPanel.classList.toggle('open'); }
  async function fullscreen() {
    try {
      if (!document.fullscreenElement) await stage.requestFullscreen();
      else await document.exitFullscreen();
    } catch (e) { console.warn('Mode layar penuh tidak tersedia:', e); }
  }
  function hideControls() {
    stage.classList.toggle('hide-ui');
    if (!stage.classList.contains('hide-ui')) {
      clearTimeout(controlsTimer);
      controlsTimer = setTimeout(() => stage.classList.add('hide-ui'), 7000);
    }
  }

  prev.addEventListener('click', () => showSlide(index - 1));
  next.addEventListener('click', advance);
  document.getElementById('closeNotes').addEventListener('click', () => notesPanel.classList.remove('open'));
  document.addEventListener('keydown', e => {
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); advance(); }
    if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); showSlide(index - 1); }
    if (e.key.toLowerCase() === 'f') fullscreen();
    if (e.key.toLowerCase() === 'n') toggleNotes();
    if (e.key.toLowerCase() === 'h') hideControls();
    if (e.key === 'Escape') notesPanel.classList.remove('open');
  });
  stage.addEventListener('mousemove', () => {
    if (stage.classList.contains('hide-ui')) stage.classList.remove('hide-ui');
    clearTimeout(controlsTimer);
    controlsTimer = setTimeout(() => stage.classList.add('hide-ui'), 7000);
  });
  showSlide(0);
})();
