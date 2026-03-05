(() => {
  let current = 0;
  let total = 0;
  let track, progressBar, counter, sectionLabel, dots;

  function init() {
    track = document.getElementById('track');
    progressBar = document.getElementById('progress-bar');
    counter = document.getElementById('slide-counter');
    sectionLabel = document.getElementById('section-label');
    dots = document.getElementById('nav-dots');

    const slides = document.querySelectorAll('.slide');
    total = slides.length;

    buildDots(slides);
    render(0, true);

    document.getElementById('btn-prev').addEventListener('click', () => go(current - 1));
    document.getElementById('btn-next').addEventListener('click', () => go(current + 1));

    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(current + 1); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); go(current - 1); }
      if (e.key === 'f' || e.key === 'F') document.documentElement.requestFullscreen?.();
      if (e.key === 'Home') go(0);
      if (e.key === 'End')  go(total - 1);
    });

    // Swipe
    let sx = 0;
    document.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    document.addEventListener('touchend', e => {
      const d = sx - e.changedTouches[0].clientX;
      if (Math.abs(d) > 60) d > 0 ? go(current + 1) : go(current - 1);
    });
  }

  function buildDots(slides) {
    if (!dots) return;
    // Group by section — show section dots
    const sections = {};
    slides.forEach((s, i) => {
      const sec = s.dataset.section || 'main';
      if (!sections[sec]) sections[sec] = [];
      sections[sec].push(i);
    });
    dots.innerHTML = '';
    slides.forEach((_, i) => {
      const d = document.createElement('div');
      d.className = 'nav-dot';
      d.title = `Slide ${i + 1}`;
      d.addEventListener('click', () => go(i));
      d.dataset.idx = i;
      dots.appendChild(d);
    });
  }

  function go(n) {
    if (n < 0 || n >= total) return;
    render(n);
  }

  function render(n, init = false) {
    const slides = document.querySelectorAll('.slide');
    slides[current]?.classList.remove('active');
    current = n;
    slides[current].classList.add('active');

    // Track
    track.style.transform = `translateX(-${current * 100}%)`;

    // Progress
    const pct = ((current + 1) / total) * 100;
    progressBar.style.width = pct + '%';

    // Counter
    if (counter) counter.textContent = `${current + 1} / ${total}`;

    // Section label
    if (sectionLabel) {
      sectionLabel.textContent = slides[current].dataset.section || '';
    }

    // Dots
    document.querySelectorAll('.nav-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });

    // Buttons
    document.getElementById('btn-prev').disabled = current === 0;
    document.getElementById('btn-next').disabled = current === total - 1;
  }

  document.addEventListener('DOMContentLoaded', init);
})();
