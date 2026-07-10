(() => {
  const chapters = document.querySelectorAll(".chapter");
  const frames = document.querySelectorAll(".frame");
  const stageIndex = document.getElementById("stageIndex");
  const progressFill = document.getElementById("progressFill");
  const totalFrames = frames.length;

  const setActiveFrame = (frameNumber) => {
    frames.forEach((frame) => {
      frame.classList.toggle("is-active", frame.dataset.frame === frameNumber);
    });
    if (stageIndex) {
      stageIndex.textContent = `${frameNumber.padStart(2, "0")} / ${String(totalFrames).padStart(2, "0")}`;
    }
  };

  // Swap the sticky image + fade chapter text in as each chapter crosses
  // the vertical center of the viewport.
  const chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
        if (entry.isIntersecting) {
          setActiveFrame(entry.target.dataset.targetFrame);
        }
      });
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
  );
  chapters.forEach((chapter) => chapterObserver.observe(chapter));

  // Thin top progress bar tracking overall scroll position.
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progressFill) progressFill.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
