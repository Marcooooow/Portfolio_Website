import{loadSite}from"./backend.js";
const S=await loadSite(window.SITE),P=S.profile,$=q=>document.querySelector(q);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,v]of Object.entries(a))x==="class"?e.className=v:x==="text"?e.textContent=v:x in e?e[x]=v:e.setAttribute(x,v);e.append(...k);return e};
const cap=s=>s[0].toUpperCase()+s.slice(1),COL=["blue","amber","rose","green","violet"];
const cats=(list,key)=>[...new Set([...((S.categories||{})[key]||[]),...list.map(x=>x.category)].filter(Boolean))];
document.title=P.name+" | Portfolio";$("#nm").textContent=P.name;$("#fn").textContent=P.name;$("#hl").textContent=P.headline;$("#cap").textContent=P.caption||"";$("#colo").replaceChildren(...(P.colophon||[]).map(t=>h("span",{text:t})));$("#bio").textContent=P.bio;$("#cv").href=P.resume;
(P.route||[]).forEach((t,i)=>{const e=$("#s"+i);if(e)e.textContent=t});
$("#cbtns").append(h("a",{class:"btn main",href:"mailto:"+P.email,text:P.email}),h("a",{class:"btn",href:P.github,text:"GitHub"}),h("a",{class:"btn",href:P.linkedin,text:"LinkedIn"}));
const chipRow=(el,opts,get,set)=>el.replaceChildren(...opts.map(o=>h("button",{class:"chip",type:"button","aria-pressed":String(get()===o.v),text:o.l,onclick:()=>set(o.v)})));
/* projects */
let pc="All";
const drawProjects=()=>{const all=S.projects;$("#pchips").hidden=!all.length;
if(!all.length){$("#plist").replaceChildren(h("p",{class:"lead",text:"Projects are on the way."}));return}
chipRow($("#pchips"),["All",...cats(all,"projects")].map(c=>({v:c,l:c})),()=>pc,v=>{pc=v;drawProjects()});
$("#plist").replaceChildren(...all.filter(p=>pc==="All"||p.category===pc).map(p=>h("article",{class:"stop",style:`--c:var(--${p.color||"blue"})`},h("div",{class:"rail"},h("i")),
h("div",{class:"card"},h("p",{class:"role",text:[p.category,p.role].filter(Boolean).join(" · ")}),h("h3",{text:p.title}),h("p",{text:p.blurb||""}),
h("ul",{class:"tags"},...(p.tags||[]).map(t=>h("li",{text:t}))),
h("div",{class:"links"},...(p.links||[]).map(l=>h("a",{href:l.url,text:l.label})))))))};
drawProjects();
/* certificates */
let kind="all",cat="All",term="";const kinds=["all","certificate","badge","simulation"];
const tint=s=>{let n=0;for(const c of s)n+=c.charCodeAt(0);return COL[n%5]};
const isPdf=f=>/\.pdf(\?|$)/i.test(f);
let expanded=null;
const open=(c,source)=>{
if(expanded)return;
const r=source.getBoundingClientRect(),overlay=h("div",{class:"credential-expand"}),panel=h("div",{class:"credential-expand-panel",role:"dialog","aria-modal":"true","aria-label":c.title,tabIndex:-1});
panel.style.cssText="left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";
const frontCard=source.cloneNode(true);frontCard.removeAttribute("data-cert-index");frontCard.removeAttribute("aria-label");frontCard.tabIndex=-1;frontCard.setAttribute("aria-hidden","true");frontCard.style.pointerEvents="none";frontCard.style.setProperty("--tilt-x","0deg");frontCard.style.setProperty("--tilt-y","0deg");
const front=h("div",{class:"credential-face credential-face-front"},frontCard);
const close=h("button",{class:"credential-expand-close",type:"button","aria-label":"Close expanded credential",text:"×"});
const imgSrc=c.type==="badge"?c.file:(c.thumbnail||(c.file&&!isPdf(c.file)?c.file:""));
const visualContent=imgSrc?h("img",{src:imgSrc,alt:c.title+" from "+c.issuer}):c.file&&isPdf(c.file)?h("iframe",{src:c.file,title:c.title,loading:"lazy"}):h("div",{class:"none",text:"The file for this credential hasn’t been added yet."});
const visual=h("div",{class:"credential-visual"},visualContent);
const meta=h("p",{class:"credential-meta",text:[c.issuer,c.category,c.date].filter(Boolean).join(" · ")});
const copy=h("div",{class:"credential-copy"},h("p",{class:"credential-kicker",text:c.type==="badge"?"Credly badge":"Credential"}),
h("h2",{text:c.title}),meta,
...(c.description?[h("p",{class:"credential-description",text:c.description})]:[]),
...((c.credentialId||c.type==="badge")?[h("p",{class:"credential-id",text:[c.credentialId?"Credential ID: "+c.credentialId:"",c.type==="badge"?"Does not expire":c.expiration||""].filter(Boolean).join(" · ")})]:[]),
...(c.file&&c.type!=="badge"?[h("a",{class:"btn",href:c.file,target:"_blank",rel:"noopener noreferrer",text:"Open full document"})]:[]),
...(c.verify?[h("a",{class:"btn main",href:c.verify,target:"_blank",rel:"noopener noreferrer",text:c.type==="badge"?"View in Credly":"Verify credential"})]:[]));
const back=h("div",{class:"credential-face credential-face-back"},visual,copy);
const flipper=h("div",{class:"credential-flipper"},front,back);
panel.append(flipper,close);overlay.append(panel);document.body.append(overlay);
const previousFocus=source,finalW=Math.min(innerWidth-28,960),finalH=Math.min(innerHeight-28,Math.max(420,Math.min(innerHeight*.82,760))),reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
expanded={overlay,panel,previousFocus};
const clean=()=>{overlay.remove();previousFocus.focus({preventScroll:true});};
const closeAfterFlip=()=>{if(!expanded||expanded.panel!==panel)return;expanded=null;
panel.classList.remove("is-flipped");setTimeout(()=>{overlay.classList.remove("is-active");panel.classList.remove("is-expanded");panel.style.left=r.left+"px";panel.style.top=r.top+"px";panel.style.width=r.width+"px";panel.style.height=r.height+"px";setTimeout(clean,reduced?0:500)},reduced?0:720)};
const flip=()=>{if(!expanded||expanded.panel!==panel)return;panel.classList.add("is-expanded");setTimeout(()=>{if(expanded&&expanded.panel===panel){panel.classList.add("is-flipped");setTimeout(()=>close.focus({preventScroll:true}),reduced?0:520)}},reduced?0:470)};
requestAnimationFrame(()=>requestAnimationFrame(()=>{overlay.classList.add("is-active");panel.style.left=((innerWidth-finalW)/2)+"px";panel.style.top=((innerHeight-finalH)/2)+"px";panel.style.width=finalW+"px";panel.style.height=finalH+"px";setTimeout(flip,reduced?0:470)}));
close.addEventListener("click",closeAfterFlip);overlay.addEventListener("click",e=>{if(e.target===overlay)closeAfterFlip()});overlay.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();closeAfterFlip()}});panel.focus({preventScroll:true});
};
const drawCerts=()=>{const b=S.certs,cl=cats(b,"certs");
chipRow($("#cchips"),kinds.map(k=>({v:k,l:`${k==="all"?"All types":cap(k)+"s"} (${b.filter(c=>k==="all"||c.type===k).length})`})),()=>kind,v=>{kind=v;drawCerts()});
$("#kchips").hidden=!cl.length;
chipRow($("#kchips"),["All",...cl].map(c=>({v:c,l:c==="All"?"All categories":c})),()=>cat,v=>{cat=v;drawCerts()});
const t=term.toLowerCase(),list=b.filter(c=>(kind==="all"||c.type===kind)&&(cat==="All"||c.category===cat)&&(c.title+" "+c.issuer).toLowerCase().includes(t));
$("#cnone").hidden=list.length>0;
$("#cgrid").replaceChildren(...list.map((c,i)=>h("button",{class:`cert ${c.type}${c.type==="certificate"?" effect-vmax":c.type==="badge"?" effect-shiny-vault":""}`,type:"button",style:`--c:var(--${tint(c.issuer)})`,"data-cert-index":String(b.indexOf(c)),
onpointermove:e=>{if(e.pointerType==="touch"||!matchMedia("(pointer:fine)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;e.currentTarget.style.setProperty("--hx",`${(x*100).toFixed(1)}%`);e.currentTarget.style.setProperty("--hy",`${(y*100).toFixed(1)}%`);e.currentTarget.style.setProperty("--tilt-x",`${((.5-y)*9).toFixed(2)}deg`);e.currentTarget.style.setProperty("--tilt-y",`${((x-.5)*9).toFixed(2)}deg`)},
onpointerleave:e=>{e.currentTarget.style.setProperty("--tilt-x","0deg");e.currentTarget.style.setProperty("--tilt-y","0deg");e.currentTarget.style.setProperty("--hx","50%");e.currentTarget.style.setProperty("--hy","50%")},"aria-label":"View "+c.title},
h("div",{class:"th"},(c.thumbnail||(c.file&&!c.pdf&&!isPdf(c.file)))?h("img",{src:c.thumbnail||c.file,alt:""}):h("span",{text:(c.issuer.includes(" ")?c.issuer.split(/\s+/).map(w=>w[0]).join("").slice(0,3):c.issuer.slice(0,2)).toUpperCase()})),
h("div",{class:"cb"},h("b",{text:c.title}),h("span",{text:[c.issuer,c.date].filter(Boolean).join(" · ")}),h("span",{class:"kind",text:[cap(c.type),c.category].filter(Boolean).join(" · ")})))))};
$("#cgrid").addEventListener("click",e=>{const card=e.target.closest("button.cert");if(!card)return;const c=S.certs[Number(card.dataset.certIndex)];if(c)open(c,card)});
$("#q").oninput=e=>{term=e.target.value;drawCerts()};drawCerts();
/* background (resume details) */
{const B=S.background||(window.SITE||{}).background||{},sec=$("#background");
const item=x=>h("div",{class:"item"},h("b",{text:x.title}),...[x.meta,x.detail].filter(Boolean).map((t,i)=>h("span",{class:i?"d":"m",text:t})));
const skill=g=>h("div",{class:"item"},h("span",{class:"m",text:g.label}),h("ul",{class:"tags"},...g.items.map(t=>h("li",{text:t}))));
const cols=[["Education",B.education,item,"edu"],["Skills",B.skills,skill,"skl"],["Leadership and training",B.training,item,"trn"]].filter(c=>(c[1]||[]).length);
$("#bgrid").replaceChildren(...cols.map(([t,l,f,k])=>h("div",{class:"card "+k},h("h3",{text:t}),...l.map(f))));
if(!cols.length){sec.hidden=true;document.querySelector('nav a[href="#background"]').hidden=true}}
/* editor: add ?edit to the URL */
if(location.search.includes("edit")){$("#ed").hidden=false;let blob="",pdf=false,name="";
const v=id=>$("#"+id).value.trim(),proj=()=>v("e-k")==="proj";
const entry=()=>proj()?{title:v("e-t"),category:v("e-c"),role:v("e-r"),color:"blue",blurb:v("e-b"),tags:v("e-g").split(",").map(s=>s.trim()).filter(Boolean),links:v("e-l")?[{label:"Link",url:v("e-l")}]:[]}
:{title:v("e-t"),issuer:v("e-i"),type:v("e-y"),category:v("e-c"),date:v("e-d"),file:name?"assets/certs/"+name:"",verify:v("e-v")};
const out=()=>{$("#e-o").value=JSON.stringify(entry()).replace(/"(\w+)":/g,"$1: ")+","};
const sync=()=>{document.querySelectorAll("#ed .cert-f").forEach(e=>e.hidden=proj());document.querySelectorAll("#ed .proj-f").forEach(e=>e.hidden=!proj());
$("#cats").replaceChildren(...(proj()?cats(S.projects,"projects"):cats(S.certs,"certs")).map(c=>h("option",{value:c})));out()};
$("#e-k").onchange=sync;$("#ed").oninput=out;sync();
$("#e-f").onchange=e=>{const f=e.target.files[0];if(!f)return;name=f.name.replace(/\s+/g,"-").toLowerCase();pdf=/pdf/i.test(f.type);blob=URL.createObjectURL(f);out()};
$("#e-a").onclick=()=>{if(!v("e-t"))return;if(proj())S.projects.unshift(entry());else S.certs.unshift({...entry(),file:blob,pdf});drawProjects();drawCerts();sync()};
$("#e-cp").onclick=()=>navigator.clipboard.writeText($("#e-o").value)}
