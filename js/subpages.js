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

/* Approved Penpot catalogue entries; detailed specifications are available only for the gold item. */
const EVESEL_CATALOG = [
  {
    "id": "gold",
    "name": "이브셀 헤어칼라 프로페셔날(골드)",
    "category": "헤어칼라",
    "image": "../assets/catalog-gold.png"
  },
  {
    "id": "marsal",
    "name": "MARSAL",
    "category": "헤어칼라",
    "image": "../assets/catalog-marsal.png"
  },
  {
    "id": "manicure",
    "name": "MANICURE",
    "category": "헤어칼라",
    "image": "../assets/catalog-manicure.png"
  },
  {
    "id": "pearl",
    "name": "PEARL",
    "category": "헤어칼라",
    "image": "../assets/catalog-pearl.png"
  },
  {
    "id": "revu",
    "name": "REVU",
    "category": "헤어칼라",
    "image": "../assets/catalog-revu.png"
  },
  {
    "id": "evesel-color",
    "name": "EVESEL HAIR COLOR",
    "category": "헤어칼라",
    "image": "../assets/catalog-evesel-color.png"
  },
  {
    "id": "spa-wave",
    "name": "SPA 웨이브 솔루션",
    "category": "퍼머넌트",
    "image": "../assets/catalog-spa-wave.png"
  },
  {
    "id": "evesel-perm",
    "name": "EVESEL 퍼머넌트",
    "category": "퍼머넌트",
    "image": "../assets/catalog-evesel-perm.png"
  },
  {
    "id": "nature-perm",
    "name": "더네이쳐 퍼머넌트",
    "category": "퍼머넌트",
    "image": "../assets/catalog-nature-perm.png"
  },
  {
    "id": "lumi-mask",
    "name": "루미아이 데미지 헤어 리페어 마스크 3X",
    "category": "헤어케어",
    "image": "../assets/catalog-lumi-mask.png"
  },
  {
    "id": "sea-salt",
    "name": "씨솔트 스칼프 스크럽 샴푸",
    "category": "헤어케어",
    "image": "../assets/catalog-sea-salt.png"
  },
  {
    "id": "hair-spray",
    "name": "헤어 스프레이",
    "category": "스타일링",
    "image": "../assets/catalog-hair-spray.png"
  }
];

(() => {
 const grid=document.getElementById("catalog-grid");
 if(!grid)return;
 const cards=[...grid.querySelectorAll(".catalog-item")], filters=[...document.querySelectorAll(".catalog-filters button")], search=document.getElementById("catalog-search"), empty=document.getElementById("catalog-empty"), prev=document.getElementById("catalog-prev"), next=document.getElementById("catalog-next"), pageLabel=document.getElementById("catalog-page");
 let category="전체",page=1;
 const pageSize=12;
 function render(){
   const q=search.value.trim().toLocaleLowerCase();
   const matched=cards.filter(el=>(category==="전체"||el.dataset.category===category)&&el.dataset.name.toLocaleLowerCase().includes(q));
   const pages=Math.max(1,Math.ceil(matched.length/pageSize));page=Math.min(page,pages);
   const shown=new Set(matched.slice((page-1)*pageSize,page*pageSize));cards.forEach(el=>{el.hidden=!shown.has(el);});
   empty.hidden=matched.length!==0;pageLabel.textContent=String(page);prev.disabled=page===1;next.disabled=page>=pages;
   filters.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.category===category)));
 }
 filters.forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;page=1;render();}));
 search.addEventListener("input",()=>{page=1;render();});
 prev.addEventListener("click",()=>{page--;render();});next.addEventListener("click",()=>{page++;render();});
 const initial=new URLSearchParams(location.search).get("category");if(filters.some(b=>b.dataset.category===initial))category=initial;
 render();
})();

(() => {
 const detail=document.getElementById("product-detail");
 if(!detail)return;
 const id=new URLSearchParams(location.search).get("product")||"gold";
 const product=EVESEL_CATALOG.find(p=>p.id===id);
 if(id==="gold")return;
 const name=document.getElementById("detail-name"), category=document.getElementById("detail-category"), photo=document.getElementById("detail-photo"), dl=document.getElementById("detail-specs"), missing=document.getElementById("detail-missing");
 if(!product){name.textContent="제품을 찾을 수 없습니다.";category.textContent="PRODUCT";photo.replaceChildren();dl.hidden=true;missing.hidden=false;return;}
 name.textContent=product.name;category.textContent=product.category;
 const img=document.createElement("img");img.src=product.image;img.alt=product.name;photo.replaceChildren(img);
 const row=document.createElement("div"), dt=document.createElement("dt"), dd=document.createElement("dd");dt.textContent="제품군";dd.textContent=product.category;row.append(dt,dd);dl.replaceChildren(row);missing.hidden=false;
 document.title=product.name+" | EVESEL";
})();
