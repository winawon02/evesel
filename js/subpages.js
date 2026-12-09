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

(() => {
 "use strict";
 const btn=document.getElementById("copy-address"), addr=document.getElementById("visit-address"), status=document.getElementById("address-status");
 if (!btn || !addr || !status) return;
 btn.addEventListener("click",async()=>{
   const value=addr.dataset.address;
   try {
     if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
     else {
       const field=document.createElement("textarea"); field.value=value;field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();const ok=document.execCommand("copy");field.remove();if(!ok)throw Error("Clipboard unavailable");
     }
     status.classList.remove("sr-only"); status.textContent=document.documentElement.lang==="en"?"Address copied.":"주소가 복사되었습니다.";
   } catch (_) {
     status.classList.remove("sr-only"); status.textContent=document.documentElement.lang==="en"?"Copy this address: "+value:"주소를 직접 복사해 주세요: "+value;
   }
 });
})();

(() => { const groups=document.querySelectorAll(".process-group"); for(const group of groups) group.querySelectorAll(".process-step").forEach((el,i)=>el.style.setProperty("--step-index",i)); if(!("IntersectionObserver" in window)){groups.forEach(g=>g.classList.add("process-visible"));return;} const observer=new IntersectionObserver(entries=>{for(const e of entries) if(e.isIntersecting){e.target.classList.add("process-visible");observer.unobserve(e.target);}}, {threshold:.15});groups.forEach(g=>observer.observe(g)); })();
