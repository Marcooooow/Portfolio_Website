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
const open=(c,e)=>{e?.preventDefault();const pageY=window.scrollY,pageX=window.scrollX;$("#dt").textContent=c.title;$("#dm").textContent=[c.issuer,c.category,c.date].filter(Boolean).join(" · ");
$("#db").replaceChildren(!c.file?h("div",{class:"none",text:"The file for this credential hasn’t been added yet."}):c.pdf||isPdf(c.file)?h("iframe",{src:c.file,title:c.title}):h("img",{src:c.file,alt:c.title+" from "+c.issuer}));
$("#dv").replaceChildren(...(c.verify?[h("a",{href:c.verify,target:"_blank",rel:"noopener",text:"Verify this credential"})]:[]));$("#dlg").showModal();
requestAnimationFrame(()=>window.scrollTo({top:pageY,left:pageX,behavior:"instant"}))};
const drawCerts=()=>{const b=S.certs,cl=cats(b,"certs");
chipRow($("#cchips"),kinds.map(k=>({v:k,l:`${k==="all"?"All types":cap(k)+"s"} (${b.filter(c=>k==="all"||c.type===k).length})`})),()=>kind,v=>{kind=v;drawCerts()});
$("#kchips").hidden=!cl.length;
chipRow($("#kchips"),["All",...cl].map(c=>({v:c,l:c==="All"?"All categories":c})),()=>cat,v=>{cat=v;drawCerts()});
const t=term.toLowerCase(),list=b.filter(c=>(kind==="all"||c.type===kind)&&(cat==="All"||c.category===cat)&&(c.title+" "+c.issuer).toLowerCase().includes(t));
$("#cnone").hidden=list.length>0;
$("#cgrid").replaceChildren(...list.map(c=>h("button",{class:`cert ${c.type}${c.type==="certificate"?" effect-vmax":c.type==="badge"?" effect-shiny-vault":""}`,type:"button",style:`--c:var(--${tint(c.issuer)})`,onclick:e=>open(c,e),
onpointermove:e=>{if(e.pointerType==="touch"||!matchMedia("(pointer:fine)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;e.currentTarget.style.setProperty("--tilt-x",`${(-y*7).toFixed(2)}deg`);e.currentTarget.style.setProperty("--tilt-y",`${(x*7).toFixed(2)}deg`)},
onpointerleave:e=>{e.currentTarget.style.setProperty("--tilt-x","0deg");e.currentTarget.style.setProperty("--tilt-y","0deg")},"aria-label":"View "+c.title},
h("div",{class:"th"},(c.thumbnail||(c.file&&!c.pdf&&!isPdf(c.file)))?h("img",{src:c.thumbnail||c.file,alt:""}):h("span",{text:(c.issuer.includes(" ")?c.issuer.split(/\s+/).map(w=>w[0]).join("").slice(0,3):c.issuer.slice(0,2)).toUpperCase()})),
h("div",{class:"cb"},h("b",{text:c.title}),h("span",{text:[c.issuer,c.date].filter(Boolean).join(" · ")}),h("span",{class:"kind",text:[cap(c.type),c.category].filter(Boolean).join(" · ")})))))};
$("#q").oninput=e=>{term=e.target.value;drawCerts()};drawCerts();
$("#dx").onclick=()=>$("#dlg").close();$("#dlg").onclick=e=>{if(e.target.id==="dlg")$("#dlg").close()};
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
