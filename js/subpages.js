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

(() => {
 const form=document.getElementById("inquiry-form");
 if(!form)return;
 const status=document.getElementById("inquiry-status"), note=document.getElementById("inquiry-mode"), submit=form.querySelector('button[type="submit"]');
 const endpoint=form.dataset.endpoint.trim();
 if(endpoint && note)note.hidden=true;
 form.addEventListener("submit",async event=>{
   event.preventDefault();
   if(!form.reportValidity())return;
   const data=Object.fromEntries(new FormData(form).entries());
   if(!endpoint){
     const labels={company:"회사명/브랜드명",person:"담당자명",email:"이메일",phone:"연락처",product:"제품유형",message:"문의내용"};
     const body=Object.entries(labels).map(([key,label])=>label+": "+(data[key]||"")).join("\n");
     window.location.href="mailto:"+form.dataset.email+"?subject="+encodeURIComponent("이브셀 제조·거래 문의")+"&body="+encodeURIComponent(body);
     status.textContent="이메일 앱에서 내용을 확인한 후 직접 발송해 주세요. 아직 접수된 상태는 아닙니다.";
     return;
   }
   submit.disabled=true;status.textContent="전송 중입니다.";
   try {
     const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)});
     const result=await response.json();
     if(!response.ok||result.success!==true)throw Error("Unconfirmed submission");
     sessionStorage.setItem("evesel-inquiry-confirmed","1");location.assign("./contact-complete.html");
   }catch(_){status.textContent="문의가 접수되지 않았습니다. 다시 시도하거나 business@evesel.com으로 연락해 주세요.";}
   finally{submit.disabled=false;}
 });
})();

(() => {
 const panel=document.getElementById("completion-panel");
 if(!panel)return;
 if(sessionStorage.getItem("evesel-inquiry-confirmed")!=="1"){
   panel.querySelector(".completion-mark").hidden=true;
   panel.querySelector("h3").textContent="확인된 문의 접수 내역이 없습니다.";
   panel.querySelector("p").textContent="제조·거래 문의 페이지에서 문의를 작성해 주세요.";
   const link=panel.querySelector(".completion-link");link.href="./contact-business.html";link.firstElementChild.textContent="제조·거래 문의로 돌아가기";
 }
})();
