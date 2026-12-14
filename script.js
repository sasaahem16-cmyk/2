const translations = {
  ar: {dir:"rtl"}, en:{dir:"ltr"}
};
let currentLang="ar";
const langBtn=document.getElementById("langBtn");
function setLanguage(lang){
 currentLang=lang; document.documentElement.lang=lang; document.documentElement.dir=translations[lang].dir;
 document.body.classList.toggle("en",lang==="en");
 document.querySelectorAll("[data-en]").forEach(el=>{el.textContent=lang==="en"?el.dataset.en:el.dataset.ar||el.dataset.original||el.textContent});
 document.querySelectorAll("[data-en-html]").forEach(el=>{if(!el.dataset.arHtml)el.dataset.arHtml=el.innerHTML;el.innerHTML=lang==="en"?el.dataset.enHtml:el.dataset.arHtml});
 langBtn.textContent=lang==="ar"?"EN":"عربي";
 document.querySelectorAll("nav a").forEach(a=>{if(lang==="en")a.textContent=a.dataset.en;else a.textContent=({"home":"الرئيسية","about":"عن المشروع","heroes":"الأبطال","numbers":"أرقام الطوارئ","quiz":"اختبر نفسك","team":"الفريق"})[a.dataset.nav]});
 const cta=document.querySelector(".small-cta");if(cta)cta.innerHTML=lang==="en"?'Explore project <span>↗</span>':'استكشف المشروع <span>↗</span>';
}
document.querySelectorAll("[data-en]").forEach(el=>{el.dataset.ar=el.textContent});
langBtn.addEventListener("click",()=>setLanguage(currentLang==="ar"?"en":"ar"));
const menuBtn=document.getElementById("menuBtn");menuBtn.addEventListener("click",()=>document.querySelector("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>{document.querySelector("nav").classList.remove("open");document.querySelectorAll("nav a").forEach(n=>n.classList.remove("active"));a.classList.add("active")}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
