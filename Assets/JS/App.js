{
const BK={life:"Life Intermediate",re:"Reading Explorer 3"};
const PT=[["noun","Noun","#f1f0ec"],["verb","Verb","#ff6a3d"],["adjective","Adjective","#7fb2ff"],["adverb","Adverb","#e7c75a"],["other","Other","#8b9097"]];
const grp=p=>["noun","verb","adjective","adverb"].includes(p)?p:"other";
const COL=Object.fromEntries(PT.map(p=>[p[0],p[2]]));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const un=u=>parseInt(u,10);
const arx=t=>String(t).split(/([A-Za-z(][^\u0600-\u06FF]*[A-Za-z0-9?!.)'])/).map((p,i)=>i%2?`<bdi dir="ltr"${p.length<=24?' class="nw"':""}>${esc(p)}</bdi>`:esc(p)).join("");
const U=Array.from({length:12},(_,i)=>String(i+1));
// Search ignores case, Arabic diacritics and letter variants (أ/إ/آ → ا, ى → ي, ة → ه), so "يتعرف" finds "يتعرّف".
const nrm=t=>String(t).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/\s+/g," ");
const vhay=new Map();
const vh=d=>{if(!vhay.has(d))vhay.set(d,nrm(d.w+" "+d.a));return vhay.get(d)};
let POSV=[];
let S={book:"life",unit:"1",part:"all",pos:"all",hide:"none",only:"all",q:""},lim=60;
try{const o=JSON.parse(localStorage.getItem("engl010v3")||"{}");if(o&&typeof o==="object")Object.assign(S,o)}catch(e){}
// Drop saved values that are no longer valid (old versions, edited storage) so the page never shows an empty or broken view.
{const ok=(v,re)=>typeof v==="string"&&re.test(v);
  if(!["all","life","re"].includes(S.book))S.book="life";
  if(!ok(S.unit,/^(all|([1-9]|1[0-2])(,([1-9]|1[0-2]))*)$/))S.unit="1";
  if(!["all","A","B"].includes(S.part))S.part="all";
  if(!ok(S.pos,/^(all|(noun|verb|adjective|adverb|other)(,(noun|verb|adjective|adverb|other))*)$/))S.pos="all";
  if(!["none","word","ex","both"].includes(S.hide))S.hide="none";
  if(!["all","marked"].includes(S.only))S.only="all";
  S.q=""}
const $=id=>document.getElementById(id);
const key=d=>d.b+"|"+d.u+"|"+d.w;
let MK=new Set();try{const a=JSON.parse(localStorage.getItem("engl010marks")||"[]");if(Array.isArray(a))MK=new Set(a)}catch(e){}
const saveMK=()=>{try{localStorage.setItem("engl010marks",JSON.stringify([...MK]))}catch(e){}};
const BM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12v17l-6-4.2-6 4.2z"/></svg>';
const out=$("out"),more=$("more"),prog=$("prog"),qIn=$("q");
const uHas=(cur,u)=>cur==="all"?u==="all":cur.split(",").includes(u);
const mTog=(cur,u,all)=>{if(u==="all")return "all";const a=cur==="all"?[]:cur.split(",");const i=a.indexOf(u);i<0?a.push(u):a.splice(i,1);a.sort((x,y)=>all.indexOf(x)-all.indexOf(y));return !a.length||a.length===all.length?"all":a.join(",")};
const uTog=(cur,u)=>mTog(cur,u,U);
const uLab=cur=>cur.includes(",")?"Units "+cur.split(",").join(", "):"Unit "+cur;
const segU=(id,cur)=>{$(id).innerHTML=[["all","All"],...U.map(u=>[u,u])].map(([v,l])=>`<button type="button" data-v="${v}" aria-pressed="${uHas(cur,v)}">${l}</button>`).join("")};
const seg=(id,items,cur)=>{$(id).innerHTML=items.map(([v,l,c])=>`<button type="button" data-v="${v}" aria-pressed="${cur===v}">${l}${c!=null?`<em>${c}</em>`:""}</button>`).join("")};
function base(){
  const q=nrm(S.q);
  return D.filter(d=>(S.book==="all"||d.b===S.book)&&(S.unit==="all"||uHas(S.unit,String(un(d.u))))&&(S.book!=="re"||S.part==="all"||d.u.endsWith(S.part))&&(!q||vh(d).includes(q)));
}
function card(d){
  const g=grp(d.p),ex=esc(d.e).replace(/\*(.+?)\*/,"<b>$1</b>");
  const t=S.hide!=="none"?' tabindex="0" role="button" aria-expanded="false"':"";
  return `<article class="card${MK.has(key(d))?" mkd":""}"${t}><div class="meta"><span class="dot" style="--c:${COL[g]}">${esc(d.p)}</span><span class="mr"><span class="pg">P.${esc(d.pg)}</span><button type="button" class="mk" data-k="${esc(key(d))}" aria-pressed="${MK.has(key(d))}" aria-label="Mark for review" title="Mark for review">${BM}</button></span></div><h3 class="en">${esc(d.w)}</h3><p class="tr ar" lang="ar">${arx(d.a)}</p><div class="ex"><p class="exen">${ex}</p><p class="exar ar" lang="ar">${arx(d.ea)}</p></div></article>`;
}
function render(){
  try{localStorage.setItem("engl010v3",JSON.stringify({book:S.book,unit:S.unit,part:S.part,pos:S.pos,hide:S.hide,only:S.only}))}catch(e){}
  document.querySelectorAll("#book button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===S.book));
  seg("hide",[["none","Show"],["word","Hide word"],["ex","Hide example"],["both","Hide both"]],S.hide);
  const hw=S.hide==="word"||S.hide==="both",he=S.hide==="ex"||S.hide==="both";
  document.body.classList.toggle("hw",hw);document.body.classList.toggle("he",he);
  $("hint").hidden=prog.hidden=S.hide==="none";
  segU("unit",S.unit);
  $("part").hidden=S.book!=="re";
  seg("part",[["all","A + B"],["A","Part A"],["B","Part B"]],S.part);
  const b0=base(),nm=b0.filter(d=>MK.has(key(d))).length;
  if(S.only==="marked"&&!MK.size)S.only="all";
  seg("only",[["all","All words"],["marked","Marked",nm]],S.only);
  $("mnote").hidden=MK.size>0;$("clrw").hidden=!MK.size;
  const b=S.only==="marked"?b0.filter(d=>MK.has(key(d))):b0,cnt={};b.forEach(d=>{const g=grp(d.p);cnt[g]=(cnt[g]||0)+1});
  const pts=PT.filter(p=>cnt[p[0]]);
  if(S.pos!=="all"){const k=S.pos.split(",").filter(x=>cnt[x]);S.pos=k.length&&k.length<pts.length?k.join(","):"all"}
  $("pos").innerHTML=[["all","All",b.length],...pts.map(p=>[p[0],p[1],cnt[p[0]]])].map(([v,l,c])=>`<button type="button" data-v="${v}" aria-pressed="${uHas(S.pos,v)}">${l}<em>${c}</em></button>`).join("");
  POSV=pts.map(p=>p[0]);
  $("mix").innerHTML=pts.map(p=>`<i style="width:${cnt[p[0]]/b.length*100}%;background:${p[2]}"></i>`).join("");
  $("legend").innerHTML=pts.map(p=>`<span class="dot" style="--c:${p[2]}">${p[1]} ${cnt[p[0]]}</span>`).join("");
  const list=S.pos==="all"?b:b.filter(d=>uHas(S.pos,grp(d.p)));
  $("n").textContent=list.length;
  $("nl").textContent=(list.length===1?"word":"words")+" · "+(S.book==="all"?"both books":BK[S.book])+(S.unit!=="all"?" · "+uLab(S.unit)+(S.book==="re"&&S.part!=="all"?" · Part "+S.part:""):"");
  if(!list.length){out.innerHTML=`<p class="empty">${S.only==="marked"?"No marked words in this selection. Tap the bookmark on a card to mark it.":"No words match this selection."}</p>`;more.hidden=true;upd();return}
  const tot={};list.forEach(d=>{const k=d.b+d.u;tot[k]=(tot[k]||0)+1});
  const groups=[];list.slice(0,lim).forEach(d=>{const k=d.b+d.u;let g=groups[groups.length-1];if(!g||g.k!==k){g={k,b:d.b,u:d.u,items:[]};groups.push(g)}g.items.push(d)});
  out.innerHTML=groups.map(g=>`<div class="grp"><h2>${BK[g.b]} · Unit ${esc(g.u)}</h2><span>${tot[g.k]} ${tot[g.k]===1?"word":"words"}</span></div><div class="grid">${g.items.map(card).join("")}</div>`).join("");
  more.hidden=list.length<=lim;more.textContent=`Show more (${list.length-lim} left)`;
  upd();
}
function upd(){const c=[...out.querySelectorAll(".card")];prog.textContent=c.filter(x=>x.classList.contains("open")).length+" / "+c.length+" revealed"}
const pick=(id,f,r)=>$(id).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;f(b.dataset.v);if(r!==false){lim=60;render()}});
pick("book",v=>{S.book=v;S.part="all"});
pick("unit",v=>{S.unit=uTog(S.unit,v)});
pick("part",v=>{S.part=v});
pick("pos",v=>{S.pos=mTog(S.pos,v,POSV)});
pick("hide",v=>{S.hide=v});
pick("only",v=>{S.only=v});
let clrT;$("clr").addEventListener("click",()=>{const c=$("clr");if(!c.classList.contains("arm")){c.classList.add("arm");c.textContent="Tap again to clear";clearTimeout(clrT);clrT=setTimeout(()=>{c.classList.remove("arm");c.textContent="Clear all marked"},3000);return}
  clearTimeout(clrT);c.classList.remove("arm");c.textContent="Clear all marked";MK.clear();saveMK();render()});
qIn.addEventListener("input",()=>{S.q=qIn.value.trim();lim=60;render()});
more.addEventListener("click",()=>{lim+=60;render()});
const flip=e=>{const m=e.target.closest(".mk");if(m){e.preventDefault();const k=m.dataset.k,on=!MK.has(k);on?MK.add(k):MK.delete(k);saveMK();
  if(S.only==="marked"&&!on){render();return}
  m.setAttribute("aria-pressed",on);m.closest(".card").classList.toggle("mkd",on);
  const n=$("only").querySelector('[data-v=marked] em');if(n)n.textContent=Math.max(0,+n.textContent+(on?1:-1));$("mnote").hidden=MK.size>0;$("clrw").hidden=!MK.size;return}
  const c=e.target.closest(".card");if(c&&S.hide!=="none"){c.setAttribute("aria-expanded",c.classList.toggle("open"));upd()}};
out.addEventListener("click",flip);
out.addEventListener("keydown",e=>{if(e.target.closest(".mk"))return;if(e.key==="Enter"||e.key===" "){e.preventDefault();flip(e)}});
let M="vocab",GU="all",GQ="",GO="all";
let GM=new Set();try{const a=JSON.parse(localStorage.getItem("engl010gmarks")||"[]");if(Array.isArray(a))GM=new Set(a)}catch(e){}
const saveGM=()=>{try{localStorage.setItem("engl010gmarks",JSON.stringify([...GM]))}catch(e){}};
const gk=l=>l.u+"|"+l.t;
const VSUB=$("sub").textContent,VFOOT=$("foot").textContent;
function setMode(m){
  M=m==="grammar"?"grammar":"vocab";
  document.querySelectorAll("#mode button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===M));
  const g=M==="grammar";
  $("vctl").hidden=$("vmain").hidden=g;$("gctl").hidden=$("gmain").hidden=!g;
  $("h1").textContent=g?"Grammar":"Vocabulary cards";
  $("kick").textContent=g?"Life Intermediate · Grammar summary":"Life Intermediate · Reading Explorer 3";
  $("sub").textContent=g?"Every grammar point in Life Intermediate, Units 1–12, explained step by step in Arabic: how each form is built, why, examples and common mistakes.":VSUB;
  $("foot").textContent=g?"Grammar points follow the Grammar summary of Life Intermediate (P.156–179). Page numbers show where each grammar point is taught in its unit. Explanations, Arabic translations and extra examples were written for study.":VFOOT;
  document.title=g?"ENGL010 grammar":"ENGL010 vocabulary cards";
  if(location.hash!=="#"+(g?"grammar":"vocabulary"))history.replaceState(null,"","#"+(g?"grammar":"vocabulary"));
  try{localStorage.setItem("engl010mode",M)}catch(e){}
  g?grender():render();
}
function lesson(l){
  const mk=GM.has(gk(l));
  const flow=l.flow.map(b=>b[0]==="h"?`<h3 class="fh">${esc(b[1])}</h3>`:b[0]==="p"?`<p class="ov ar" lang="ar">${arx(b[1])}</p>`:b[0]==="f"?`<div class="fr"><b>${esc(b[1])}</b><code>${esc(b[2])}</code><i>${esc(b[3])}</i></div>`:b[0]==="x"?`<p class="fx">${esc(b[1])}<span class="ar" lang="ar">${arx(b[2])}</span></p>`:b[0]==="t"?`<div class="tr2"><span class="tb">${esc(b[1])}</span><span class="ta">${esc(b[2])}</span><p class="ar" lang="ar">${arx(b[3])}</p></div>`:b[0]==="m"?`<div class="mi"><s>${esc(b[1])}</s><strong>${esc(b[2])}</strong><p class="ar" lang="ar">${arx(b[3])}</p></div>`:"").join("");
  return `<details class="les${mk?" mkd":""}"><summary><span class="lt">${esc(l.t)}</span><span class="la ar" lang="ar">${esc(l.ar)}</span><span class="lr"><span class="pg">P.${esc(l.pg)}</span><button type="button" class="mk" data-k="${esc(gk(l))}" aria-pressed="${mk}" aria-label="Mark for review">${BM}</button><span class="chev" aria-hidden="true"></span></span></summary><div class="lb"><div class="flw">${flow}</div></div></details>`;
}
const ghay=new Map();
const hay=l=>{if(!ghay.has(l))ghay.set(l,nrm([l.t,l.ar,...l.flow.flatMap(b=>b.slice(1))].join(" ")));return ghay.get(l)};
let gload=null;
function grender(){
  if(typeof GR==="undefined"){
    $("n").textContent="31";$("nl").textContent="lessons · Life Intermediate · Units 1–12";$("mix").innerHTML=$("legend").innerHTML="";
    $("gout").innerHTML='<p class="empty">Loading lessons…</p>';
    if(!gload){gload=document.createElement("script");gload.src="Assets/JS/GrammarData.js";
      gload.onload=()=>{if(M==="grammar")grender()};
      gload.onerror=()=>{gload.remove();gload=null;$("gout").innerHTML='<p class="empty">Could not load the lessons. Check your connection and reload the page.</p>'};
      document.body.appendChild(gload)}
    return;
  }
  segU("gunit",GU);
  const q=nrm(GQ);
  const b0=GR.filter(l=>GU==="all"||uHas(GU,String(l.u))),nm=b0.filter(l=>GM.has(gk(l))).length;
  if(GO==="marked"&&!GM.size)GO="all";
  seg("gonly",[["all","All lessons"],["marked","Marked",nm]],GO);
  $("gnote").hidden=GM.size>0;$("gclrw").hidden=!GM.size;
  const list=GR.filter(l=>(GU==="all"||uHas(GU,String(l.u)))&&(GO!=="marked"||GM.has(gk(l)))&&(!q||hay(l).includes(q)));
  $("n").textContent=list.length;
  $("nl").textContent=(list.length===1?"lesson":"lessons")+" · Life Intermediate"+(GU!=="all"?" · "+uLab(GU):" · Units 1–12");
  const units=[...new Set(list.map(l=>l.u))];
  $("mix").innerHTML=U.map(u=>`<i style="width:${100/12}%;background:${units.includes(+u)?"var(--acc)":"var(--line)"}"></i>`).join("");
  $("legend").innerHTML=`<span class="dot" style="--c:var(--acc)">${units.length} ${units.length===1?"unit":"units"} shown</span>`;
  $("gout").innerHTML=list.length?units.map(u=>{const ls=list.filter(l=>l.u===u);return `<div class="grp"><h2>Unit ${u}</h2><span>${ls.length} ${ls.length===1?"lesson":"lessons"}</span></div>`+ls.map(lesson).join("")}).join(""):'<p class="empty">'+(GO==="marked"?"No marked lessons here.":"No grammar points match this search.")+'</p>';
  $("gall").textContent="Expand all";
}
pick("mode",v=>setMode(v),false);
pick("gunit",v=>{GU=uTog(GU,v);grender()},false);
pick("gonly",v=>{GO=v;grender()},false);
$("gout").addEventListener("click",e=>{const m=e.target.closest(".mk");if(!m)return;e.preventDefault();e.stopPropagation();const k=m.dataset.k,on=!GM.has(k);on?GM.add(k):GM.delete(k);saveGM();
  if(GO==="marked"&&!on){grender();return}
  m.setAttribute("aria-pressed",on);m.closest(".les").classList.toggle("mkd",on);
  const n=$("gonly").querySelector('[data-v=marked] em');if(n)n.textContent=Math.max(0,+n.textContent+(on?1:-1));$("gnote").hidden=GM.size>0;$("gclrw").hidden=!GM.size});
let gclrT;$("gclr").addEventListener("click",()=>{const c=$("gclr");if(!c.classList.contains("arm")){c.classList.add("arm");c.textContent="Tap again to clear";clearTimeout(gclrT);gclrT=setTimeout(()=>{c.classList.remove("arm");c.textContent="Clear all marked"},3000);return}
  clearTimeout(gclrT);c.classList.remove("arm");c.textContent="Clear all marked";GM.clear();saveGM();grender()});
$("gq").addEventListener("input",()=>{GQ=$("gq").value.trim();grender()});
$("gout").addEventListener("toggle",()=>{const d=[...$("gout").querySelectorAll("details")];$("gall").textContent=d.length&&d.every(x=>x.open)?"Collapse all":"Expand all"},true);
$("gall").addEventListener("click",()=>{const d=[...$("gout").querySelectorAll("details")],open=d.some(x=>!x.open);d.forEach(x=>x.open=open);$("gall").textContent=open?"Collapse all":"Expand all"});
addEventListener("hashchange",()=>setMode(location.hash==="#grammar"?"grammar":"vocab"));
let m0="vocab";try{m0=localStorage.getItem("engl010mode")||"vocab"}catch(e){}
if(location.hash==="#grammar")m0="grammar";else if(location.hash==="#vocabulary")m0="vocab";
setMode(m0);
}
