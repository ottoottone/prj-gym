(() => {
  const openers = [...document.querySelectorAll('[data-modal]')];
  const dialogs = [...document.querySelectorAll('.exercise-modal')];
  if (!openers.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const players = new WeakMap();

  const initPlayer = (dialog) => {
    const root = dialog.querySelector('[data-seq-player]');
    if (!root) return null;

    const frames = [...root.querySelectorAll('.seq-frame')];
    const thumbs = [...root.querySelectorAll('[data-seq-step]')];
    const labelEl = root.querySelector('[data-seq-label]');
    const captionEl = root.querySelector('[data-seq-caption]');
    const toggleBtn = root.querySelector('[data-seq-toggle]');
    const mode = root.dataset.mode || 'pingpong';

    // Build smooth playback order: pingpong (0->1->2->1) or alternate (0->1->0->2)
    const cycle = mode === 'alternate'
      ? [0, 1, 0, 2].filter((i) => i < frames.length)
      : frames.length === 3
        ? [0, 1, 2, 1]
        : frames.map((_, i) => i);

    let cyclePos = 0;
    let timer = null;
    let playing = false;

    const render = (stepIdx) => {
      frames.forEach((img, idx) => img.classList.toggle('is-active', idx === stepIdx));
      thumbs.forEach((btn, idx) => {
        const active = idx === stepIdx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      const current = frames[stepIdx];
      if (current) {
        if (labelEl) labelEl.textContent = current.dataset.stepLabel || `Step ${stepIdx + 1}`;
        if (captionEl) captionEl.textContent = current.dataset.stepCue || '';
      }
    };

    const updateToggle = () => {
      if (!toggleBtn) return;
      const textEl = toggleBtn.querySelector('[data-seq-toggle-label]');
      if (textEl) textEl.textContent = playing ? 'Pause' : 'Play';
      toggleBtn.setAttribute('aria-pressed', String(playing));
    };

    const stop = () => {
      playing = false;
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      updateToggle();
    };

    const start = () => {
      stop();
      playing = true;
      updateToggle();
      timer = window.setInterval(() => {
        cyclePos = (cyclePos + 1) % cycle.length;
        render(cycle[cyclePos]);
      }, 1050);
    };

    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.seqStep);
        stop();
        const found = cycle.indexOf(idx);
        cyclePos = found >= 0 ? found : 0;
        render(idx);
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (playing) stop();
        else start();
      });
    }

    const controller = {
      onOpen() {
        cyclePos = 0;
        render(0);
        if (prefersReducedMotion) stop();
        else start();
      },
      onClose() {
        stop();
      },
    };
    players.set(dialog, controller);
    return controller;
  };

  dialogs.forEach((dialog) => {
    const controller = initPlayer(dialog);
    const closeBtn = dialog.querySelector('[data-close]');
    if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (controller) controller.onClose();
      if (!dialogs.some((d) => d.open)) {
        document.documentElement.classList.remove('modal-open');
      }
    });
  });

  openers.forEach((button) => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.modal);
      if (!dialog) return;
      dialogs.forEach((other) => {
        if (other !== dialog && other.open) other.close();
      });
      document.documentElement.classList.add('modal-open');
      dialog.showModal();
      const scrollBody = dialog.querySelector('.modal-content');
      if (scrollBody) scrollBody.scrollTop = 0;
      const controller = players.get(dialog);
      if (controller) controller.onOpen();
    });
  });
})();
