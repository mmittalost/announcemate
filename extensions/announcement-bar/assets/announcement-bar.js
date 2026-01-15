(() => {
  const bars = document.querySelectorAll('.announcement-bar');
  bars.forEach((bar) => {
    const track = bar.querySelector('.announcement-track');
    if (!track) return;

    const items = Array.from(track.querySelectorAll('.announcement-item')).filter(
      (n) => !n.classList.contains('placeholder')
    );

    // Honor marquee: no JS rotation when marquee is enabled.
    const marqueeEnabled = bar.dataset.marquee === 'true';
    if (marqueeEnabled) {
      return;
    }

    // Default: show first active item only.
    const displayMode = bar.dataset.displayMode || 'single';
    if (displayMode === 'single') {
      items.forEach((item, idx) => {
        if (idx !== 0) item.classList.add('hidden');
      });
      return;
    }

    // Rotate mode
    const interval = Number(bar.dataset.rotateInterval || 5000);
    let current = 0;
    const showIndex = (i) => {
      items.forEach((item, idx) => {
        item.classList.toggle('hidden', idx !== i);
      });
    };
    showIndex(0);
    if (items.length > 1) {
      setInterval(() => {
        current = (current + 1) % items.length;
        showIndex(current);
      }, interval);
    }
  });
})();

