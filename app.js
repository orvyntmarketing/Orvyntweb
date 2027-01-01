// Refuse to run inside another site's frame (clickjacking)
if(top!==self){document.documentElement.hidden=true;throw new Error("framed")}
document.querySelector(".mob .view").replaceChildren(...[...document.querySelector(".pc .view").children].map(n=>n.cloneNode(true)));

const $=id=>document.getElementById(id);
// Your WhatsApp number: country code then number, digits only, e.g. 9477XXXXXXX
const WHATSAPP="94769765948";
$("f").onsubmit=e=>{e.preventDefault();
const o=$("out");
if(!WHATSAPP){o.textContent="WhatsApp number is not set up yet.";return}
const need=[...document.querySelectorAll(".pick input:checked")].map(i=>i.value).join(", ");
const t=`New ORVYNT Web enquiry\nName: ${$("n").value.trim()}\nBusiness: ${$("br").value.trim()}\nNeeds: ${need||"not chosen"}\nGoal: ${$("m").value.trim()}`;
const url="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t);
const l=document.createElement("a");l.href=url;l.target="_blank";l.rel="noopener noreferrer";l.textContent="Open WhatsApp";
o.replaceChildren("Press send in WhatsApp to finish. Didn’t open? ",l);
l.click()};

const menu=$("menu"),links=[...menu.querySelectorAll("a")],parts=[...document.querySelectorAll("[data-page]")];
const place=()=>{const a=menu.querySelector("[aria-current]");$("pill").style.left=a?a.offsetLeft+"px":0;$("pill").style.width=a?a.offsetWidth+"px":0};
function show(){const h=location.hash.slice(1),page=parts.some(e=>e.dataset.page===h)?h:"home",a=links.find(l=>l.hash==="#"+page);
parts.forEach(el=>{el.hidden=el.dataset.page!==page;el.classList.toggle("page-top",page!=="home"&&!el.hidden)});
links.forEach(l=>l===a?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current"));
document.querySelector(".brand").hidden=false;document.querySelectorAll("main h2[aria-level],main h3[aria-level]").forEach(h=>h.removeAttribute("aria-level"));if(page!=="home")document.querySelector(`[data-page="${page}"] h2`)?.setAttribute("aria-level","1");if(page!=="home")document.querySelectorAll(`[data-page="${page}"] h3`).forEach(h=>h.setAttribute("aria-level","2"));place();scrollTo({top:0,behavior:"instant"})}
document.querySelectorAll("[data-plan]").forEach(a=>a.addEventListener("click",()=>{const p=a.dataset.plan;$("m").value="I’d like a quote for the "+p+" plan.";
document.querySelectorAll(".pick input").forEach(i=>i.checked=(i.value==="New website"&&p.includes("Build"))||(i.value==="Website management"&&p.includes("Care")))}));
addEventListener("hashchange",show);addEventListener("resize",place);addEventListener("load",place);show();
