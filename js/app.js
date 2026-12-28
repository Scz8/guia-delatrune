"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const TIPO={futuro:"Afecta a otros capítulos",pierdes:"Te lo puedes perder",jefe:"Jefe secreto",decision:"Decisión",paso:"Paso de la ruta"};
const CLAVE="guia-deltarune-1-2";
const TODAS=PARTES.flatMap(p=>p.zonas.flatMap(z=>z.t.map(t=>Object.assign(t,{p:p.id}))));
const ID=Object.fromEntries(TODAS.map(t=>[t.id,t])),NUM=[...new Set(TODAS.flatMap(t=>t.img))];
let est={hechas:{},parte:"c1",extras:false,ocultar:false};
try{const g=JSON.parse(localStorage.getItem(CLAVE)||"null");if(g&&g.hechas){for(const i in g.hechas)if(ID[i])est.hechas[i]=true;if(PARTES.some(p=>p.id===g.parte))est.parte=g.parte;est.extras=!!g.extras;est.ocultar=!!g.ocultar}}catch(e){}
function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(est))}catch(e){aviso("Este navegador no deja guardar. Exporta tu progreso antes de cerrar.")}}
const aviso=m=>$("#msj").textContent=m;

/* Imágenes: salen del documento del usuario y se guardan solo en este navegador */
const urls={};let db=null;
const abrir=()=>new Promise((ok,no)=>{const r=indexedDB.open("guia-deltarune-img",1);r.onupgradeneeded=()=>r.result.createObjectStore("i");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const leer=()=>new Promise((ok,no)=>{const s=db.transaction("i").objectStore("i"),o={},c=s.openCursor();c.onsuccess=()=>{const k=c.result;if(k){o[k.key]=k.value;k.continue()}else ok(o)};c.onerror=()=>no(c.error)});
const poner=(k,v)=>new Promise((ok,no)=>{const t=db.transaction("i","readwrite");t.objectStore("i").put(v,k);t.oncomplete=ok;t.onerror=()=>no(t.error)});
async function reducir(b64,mime){
  const b=await (await fetch(`data:image/${mime};base64,${b64}`)).blob(),bm=await createImageBitmap(b),k=Math.min(1,900/bm.width),c=document.createElement("canvas");
  c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);const x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(bm,0,0,c.width,c.height);bm.close();
  return new Promise(r=>c.toBlob(r,"image/webp",.86));
}
async function cargar(f){
  const falta=new Set(NUM),R=/^\[image(\d+)\]:\s*<?data:image\/([\w+]+);base64,([A-Za-z0-9+/=]+)/,B=4<<20;let resto="",n=0;
  $("#carga").hidden=false;$("#elegir").hidden=true;
  try{
    for(let p=0;p<f.size&&falta.size;p+=B){
      const l=(resto+await f.slice(p,p+B).text()).split("\n");resto=l.pop();if(p+B>=f.size)l.push(resto);
      for(const x of l){const m=x.match(R);if(!m||!falta.has(+m[1]))continue;
        const v=await reducir(m[3],m[2]);falta.delete(+m[1]);n++;urls[m[1]]=URL.createObjectURL(v);if(db)try{await poner(+m[1],v)}catch(e){db=null}}
      $("#carga").value=Math.min(1,(p+B)/f.size);
    }
    aviso(n?(falta.size?`Cargadas ${n} imágenes. Faltan ${falta.size}: puede que el documento sea otra versión.`:`Listo: ${n} imágenes cargadas.`)+(db?"":" No se pudieron guardar y tendrás que elegirlo la próxima vez."):"Ese archivo no contiene las imágenes. Elige el documento .md de witlium.");
  }catch(e){aviso("No se pudo leer el archivo. Vuelve a intentarlo.")}
  $("#carga").hidden=true;$("#elegir").hidden=false;pintar();
}

const palo=s=>`<b class="palo ${"♦♥".includes(s)?"rojo":s==="⇄"?"cambio":""}">${s}</b>`;
function tarjeta(t){
  const h=!!est.hechas[t.id],im=t.img.filter(n=>urls[n]);
  return `<article class="tarea ${h?"hecha":""} ${im.length?"":"sin"}" id="t-${t.id}">
  ${im.length?`<div class="fotos">${im.map((n,i)=>`<button type="button" data-foto="${n}" data-de="${t.id}" class="${i?"mini":"gran"}"><img src="${urls[n]}" alt="${esc(t.t)}, imagen ${i+1}" loading="lazy"></button>`).join("")}</div>`:""}
  <div class="txt"><p class="tipo ${t.tipo}">${TIPO[t.tipo]}${t.imp?"":'<span class="ex">Extra</span>'}</p>
  <h3><label><input type="checkbox" data-id="${t.id}" ${h?"checked":""}><span class="caja" aria-hidden="true"></span><span>${esc(t.t)}</span></label></h3>
  ${t.por?`<p>${esc(t.por)}</p>`:""}
  <details ${t.p==="w"?"open":""}><summary>Cómo se hace</summary><p>${esc(t.como)}</p>${t.detalle?`<p class="det">${esc(t.detalle)}</p>`:""}
  ${t.palos?`<p class="palos"><span>Pulsa</span>${[...t.palos[1]].map(palo).join("")}</p><p class="palos"><span>Queda</span>${[...t.palos[0]].map(palo).join("")}</p>`:""}</details></div></article>`;
}
const cuenta=(l)=>[l.filter(t=>est.hechas[t.id]).length,l.length];
function numeros(){
  PARTES.forEach(p=>{const c=cuenta(TODAS.filter(t=>t.p===p.id&&t.imp));$(`[data-parte="${p.id}"] b`).textContent=`${c[0]}/${c[1]}`});
  const l=TODAS.filter(t=>t.p===est.parte),e=cuenta(l.filter(t=>t.imp)),x=cuenta(l.filter(t=>!t.imp)),pc=Math.floor(e[0]/e[1]*100);
  $("#pct").textContent=pc+"%";$("#barra").style.setProperty("--p",pc+"%");$("#barra").setAttribute("aria-valuenow",pc);
  $("#res").textContent=`${e[0]} de ${e[1]} esenciales`+(x[1]?` · ${x[0]} de ${x[1]} extras`:"");
  $("#cont").hidden=est.parte!=="w";$("#cont").textContent=`Encuentros congelados: ${l.reduce((s,t)=>s+(est.hechas[t.id]&&t.n||0),0)} de 19`;
}
function pintar(){
  const p=PARTES.find(p=>p.id===est.parte);document.body.style.setProperty("--c",p.color);
  $$("[data-parte]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.parte===p.id));
  $("#intro").textContent=p.intro;$("#extras").checked=est.extras;$("#ocultar").checked=est.ocultar;
  $("#fotosaviso").classList.toggle("listo",NUM.every(n=>urls[n]));
  const v=t=>(t.imp||est.extras)&&!(est.ocultar&&est.hechas[t.id]);
  $("#zonas").innerHTML=p.zonas.map(z=>{const l=z.t.filter(v);return l.length?`<section><h2>${esc(z.n)}</h2><div class="lista">${l.map(tarjeta).join("")}</div>${z.alto?`<p class="alto"><strong>Alto</strong>${esc(z.alto)}</p>`:""}</section>`:""}).join("")||`<p class="vacio">No queda nada pendiente a la vista. Activa los extras o muestra las hechas.</p>`;
  numeros();
}
$("#tabs").innerHTML=PARTES.map(p=>`<button type="button" data-parte="${p.id}" style="--c:${p.color}"><span>${p.nombre}<small>${p.sub}</small></span><b></b></button>`).join("");
document.addEventListener("change",e=>{const x=e.target;
  if(x.dataset.id){if(x.checked)est.hechas[x.dataset.id]=true;else delete est.hechas[x.dataset.id];guardar();$("#t-"+x.dataset.id).classList.toggle("hecha",x.checked);numeros();celebrar(x);if(est.ocultar)pintar()}
  else if(x.id==="extras"||x.id==="ocultar"){est[x.id]=x.checked;guardar();pintar()}
  else if(x.id==="doc"&&x.files[0]){cargar(x.files[0]);x.value=""}
  else if(x.id==="importar"&&x.files[0]){x.files[0].text().then(s=>{const o=JSON.parse(s),h=o.hechas||o;if(!h||typeof h!=="object")throw 0;est.hechas={};for(const i in h)if(ID[i])est.hechas[i]=true;guardar();pintar();aviso("Progreso importado.")}).catch(()=>aviso("Ese archivo no es una copia de progreso."));x.value=""}
});
function celebrar(x){
  if(!x.checked)return FX.suena("desmarcar");
  const t=ID[x.dataset.id],c=x.nextElementSibling.getBoundingClientRect(),p=PARTES.find(p=>p.id===t.p),z=p.zonas.find(z=>z.t.includes(t)),ya=l=>l.filter(t=>t.imp).every(t=>est.hechas[t.id]);
  if(t.imp&&ya(p.zonas.flatMap(z=>z.t))){FX.suena("final");FX.lluvia();aviso(`${p.nombre}: esenciales completos.`)}
  else if(t.imp&&ya(z.t)){FX.suena("zona");FX.chispas(c.x+14,c.y+14,28,190)}
  else{FX.suena("marcar");FX.chispas(c.x+14,c.y+14)}
}
function entrar(){const z=$("#zonas");z.classList.remove("entra");void z.offsetWidth;z.classList.add("entra")}
let fotos=[],fi=0;const ver=()=>{$("#gr").src=urls[fotos[fi]];$("#pie").textContent=`${fi+1} de ${fotos.length}`;$$("#visor .nav").forEach(b=>b.hidden=fotos.length<2)};
const mover=d=>{fi=(fi+d+fotos.length)%fotos.length;ver()};
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.parte){est.parte=d.parte;guardar();pintar();entrar();FX.suena("parte");$("#tabs").scrollIntoView()}
  else if(d.foto){fotos=ID[d.de].img.filter(n=>urls[n]);fi=fotos.indexOf(+d.foto);$("#gr").alt=ID[d.de].t;ver();$("#visor").showModal();FX.suena("abrir")}
  else if(d.m)mover(+d.m);else if(b.id==="cerrar")$("#visor").close();
  else if(b.id==="exportar"){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(est)],{type:"application/json"}));a.download="progreso-deltarune.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
  else if(b.id==="borrar"){const n=PARTES.find(p=>p.id===est.parte).nombre;if(confirm(`¿Borrar el progreso de ${n}?`)){TODAS.filter(t=>t.p===est.parte).forEach(t=>delete est.hechas[t.id]);guardar();pintar();aviso(`Progreso de ${n} borrado.`)}}
});
$("#visor").addEventListener("click",e=>{if(e.target.id==="visor")e.target.close()});
$("#visor").addEventListener("keydown",e=>{if(e.key==="ArrowRight")mover(1);if(e.key==="ArrowLeft")mover(-1)});
document.addEventListener("click",e=>{const s=e.target.closest("summary");if(s)FX.suena(s.parentElement.open?"cerrar":"abrir")});
const probar=n=>new Promise(r=>{const i=new Image();i.onload=()=>{urls[n]=i.src;r()};i.onerror=()=>r();i.src=`imagenes/${n}.webp`});
pintar();entrar();
probar(NUM[0]).then(()=>urls[NUM[0]]?Promise.all(NUM.slice(1).map(probar)):0).then(async()=>{
  pintar();
  if(NUM.some(n=>!urls[n]))try{db=await abrir();const o=await leer();for(const k in o)if(!urls[k])urls[k]=URL.createObjectURL(o[k]);pintar()}catch(e){}
  document.body.dataset.listo=1;
});
