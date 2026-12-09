(() => {
  "use strict";
  const events = [...document.querySelectorAll(".history-event")];
  if (events.length) {
    let queued = false, current = null;
    const sync = () => {
      queued = false;
      const target = innerHeight * 0.52;
      let best = null, distance = Infinity;
      for (const event of events) {
        const r = event.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) continue;
        const d = Math.abs(r.top + r.height / 2 - target);
        if (d < distance) { best = event; distance = d; }
      }
      if (best !== current) {
        current?.classList.remove("is-active");
        best?.classList.add("is-active");
        current = best;
      }
    };
    const schedule = () => {
      if (!queued) { queued = true; requestAnimationFrame(sync); }
    };
    addEventListener("scroll", schedule, {passive:true});
    addEventListener("resize", schedule, {passive:true});
    schedule();
  }
})();
