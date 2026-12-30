{
const PHONE='5511949357300',ME='Luiz Felipe Nepomuceno',ORDER=['diag','site','track','ads','mgmt','gbp','lang'];
const PREVIEW=typeof EXAMPLE!=='undefined'; // na prévia não há links nem impressão
const app=document.getElementById('app'),$=s=>app.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const store={get(k,f){try{return JSON.parse(localStorage.getItem('prop-'+k))??f}catch{return f}},set(k,v){try{localStorage.setItem('prop-'+k,JSON.stringify(v))}catch{}}};
const iso=(add=0)=>{const d=new Date();d.setDate(d.getDate()+add);return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')};
const tx=d=>(T[d.v]||T[VERSION])[d.l]||T[VERSION].pt;
const day=(s,t)=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]).toLocaleDateString(t.lang,{day:'numeric',month:'long',year:'numeric'}):''};
const stamp=(ms,t)=>new Date(+ms||0).toLocaleString(t.lang,{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',timeZoneName:'short'});
const cash=(n,d)=>(d.u==='BRL'?'R$ ':'US$ ')+(+n).toLocaleString(tx(d).lang,{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const num=v=>Math.max(0,Math.round((parseFloat(v)||0)*100)/100);

/* Link longo (reserva): o conteúdo inteiro vai depois do # */
const pipe=async(bytes,s)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(s)).arrayBuffer());
const pack=async o=>btoa(String.fromCharCode(...await pipe(new TextEncoder().encode(JSON.stringify(o)),new CompressionStream('deflate-raw')))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unpack=async s=>JSON.parse(new TextDecoder().decode(await pipe(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt()),new DecompressionStream('deflate-raw'))));
const link=async d=>location.href.split('#')[0]+'#p='+await pack(d);
/* Link curto: a proposta fica guardada cifrada no servidor. Os 16 caracteres depois do # são a chave e nunca saem do navegador */
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789',SHORT=/^#([A-HJ-NP-Za-km-z2-9]{16})$/;
const newKey=()=>{let o='';while(o.length<16)for(const b of crypto.getRandomValues(new Uint8Array(24)))if(b<224&&o.length<16)o+=ABC[b%56];return o};
const sha=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
const idOf=async s=>[...(await sha('id:'+s)).slice(0,16)].map(b=>b.toString(16).padStart(2,'0')).join('');
const aes=async s=>crypto.subtle.importKey('raw',await sha('key:'+s),'AES-GCM',false,['encrypt','decrypt']);
const seal=async(s,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await aes(s),new TextEncoder().encode(await pack(o))));
 return btoa(String.fromCharCode(...iv,...c)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const open=async(s,v)=>{const b=Uint8Array.from(atob(v.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt());
 return unpack(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},await aes(s),b.slice(12))))};
const api=async(s,body,own)=>fetch('/api/proposta/'+await idOf(s),body?{method:'POST',body,headers:own?{'x-chave':own}:{}}:{cache:'no-store'});
const load=async s=>{const r=await api(s);if(!r.ok)throw r.status;const j=await r.json(),d=await open(s,j.d);if(j.k)d.k=await open(s,j.k);return d};
const shortLink=s=>location.href.split('#')[0]+'#'+s;
/* Código: impressão digital do texto completo da proposta, sem a assinatura do cliente */
const code=async d=>{const{k,...r}=d,{ui,...txt}=tx(d);
 const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([r,txt])));
 return [...new Uint8Array(h)].slice(0,8).map(b=>b.toString(16).padStart(2,'0')).join('').toUpperCase().replace(/(.{4})(?=.)/g,'$1-')};

/* Documento */
const ink=s=>{if(!s)return'';if(!Array.isArray(s.s)||!s.s.length)return`<i>${esc(s.n)}</i>`;
 const p=s.s.map(l=>{let x=0,y=0,o='';for(let i=0;i<l.length-1;i+=2){x+=+l[i]||0;y+=+l[i+1]||0;o+=(i?'L':'M')+x+' '+y}return o+(l.length===2?'h.1':'')}).join('');
 return`<svg viewBox="0 0 300 100" role="img" aria-label="${esc(s.n)}"><path d="${p}" fill="none" stroke="#1b1216" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`};
const items=d=>(d.s||[]).map(x=>{const b=tx(d).s[x.i]||['',[],''];return{id:x.i,p:num(x.p),m:x.m,t:x.t??b[0],d:x.d??b[1],w:x.w??b[2]}});
function paper(d,cd){
 const t=tx(d),it=items(d),one=it.filter(x=>!x.m).reduce((a,x)=>a+x.p,0),mon=it.filter(x=>x.m).reduce((a,x)=>a+x.p,0),
 ads=it.some(x=>x.id==='ads'||x.id==='mgmt'),c=d.c||{},T1=t.terms,
 sig=(who,s,sub)=>`<div class="sig"><div class="ink">${ink(s)}</div><b>${esc(s?.n||who)}</b><span class="mute">${esc(sub)}<br>${s?t.signed+' '+esc(stamp(s.t,t)):t.wait}</span></div>`,
 term=([h,b],x='')=>`<p class="term"><b>${h}.</b> ${b}${x}</p>`;
 return`<article class="paper" lang="${t.lang}"><div class="head"><b>${ME}</b><span>${t.num} ${esc(d.n)}</span></div>
<h1>${t.forr} ${esc(c.e||t.noclient)}</h1>
<div class="par"><div><span>${t.client}</span><b>${esc(c.e||'–')}</b>${[c.n,c.m,c.a].filter(Boolean).map(esc).join('<br>')}</div>
<div><span>${t.prov}</span><b>${ME}</b>${d.me?esc(d.me)+'<br>':''}WhatsApp +55 11 94935-7300<br>luiznepo.com</div>
<div><span>${t.date}</span><br>${day(d.dt,t)}</div><div><span>${t.valid}</span><br>${day(d.x,t)}</div></div>
<h2>${t.services}</h2>
${it.map(x=>`<section class="item"><div><h3>${esc(x.t||'–')}</h3>${x.d.length?`<p class="mute" style="margin-top:10px">${t.deliv}</p><ul style="margin-top:2px">${x.d.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`:''}</div>
<dl><div><dt>${t.price}</dt><dd>${x.p?`${cash(x.p,d)} ${x.m?t.month:t.once}`:t.inc}</dd></div><div><dt>${t.due}</dt><dd>${esc(x.w||'–')}</dd></div></dl></section>`).join('')||'<p class="mute">–</p>'}
${one||mon?`<div class="sum">${one?`<div>${t.tot1}<b>${cash(one,d)}</b></div>`:''}${mon?`<div>${t.totm}<b>${cash(mon,d)}</b></div>`:''}</div>`:''}
<h2>${t.payh}</h2>${d.pay==='x'?`<p class="pre">${esc(d.px)}</p>`:one?`<p>${t.pays[d.pay]||t.pays.half}</p>`:''}${mon?`<p>${t.paym}</p>`:''}${d.met?`<p>${t.met}: ${esc(d.met)}</p>`:''}
<h2>${t.needh}</h2><ul class="need">${[...t.need,...(ads?[t.needads]:[])].map(x=>`<li>${x}</li>`).join('')}</ul>
<h2>${t.termsh}</h2>${term(T1.start)}${ads?term(T1.ads,`${num(d.b)?` ${T1.budget}: ${cash(num(d.b),d)} ${t.month}.`:''} <a href="https://support.google.com/adspolicy/answer/9457109" target="_blank" rel="noopener">${t.guide}</a>.`):''}${term(T1.res)}${term(T1.own)}${it.some(x=>x.m)?term(T1.cancel):''}${term(T1.extra)}${d.pf?term(T1.port):''}${term(T1.esign)}
${d.nt?`<h2>${t.notes}</h2><p class="pre">${esc(d.nt)}</p>`:''}
<h2>${t.signh}</h2><div class="sigs">${sig(ME,d.o,t.prov)}${sig(c.n||c.e||'–',d.k,t.client+(c.e?', '+c.e:''))}</div>
${cd?`<p class="code">${t.code}: ${cd}</p>`:''}</article>`}

/* Quadro de assinatura: guarda traços em uma grade de 300 x 100 */
const padHTML=(label,t)=>`<div><span class="note">${label}</span><div class="pad"><canvas width="900" height="300" role="img" aria-label="${label}"></canvas></div><div class="row" style="margin-top:10px"><button type="button" data-clear>${t.clear}</button><button type="button" data-type>${t.type}</button></div></div>`;
function pad(root,name,init,change=()=>{}){
 const cv=root.querySelector('canvas'),g=cv.getContext('2d');let S=init||null,cur=null,lx,ly;
 const draw=()=>{g.clearRect(0,0,900,300);g.lineWidth=6;g.lineCap=g.lineJoin='round';g.strokeStyle=g.fillStyle='#1b1216';
  if(S==='type'){g.font='italic 300 84px Newsreader,serif';g.fillText(name(),54,220,792);return}
  for(const l of S||[]){let x=0,y=0;g.beginPath();for(let i=0;i<l.length;i+=2){x+=l[i];y+=l[i+1];i?g.lineTo(x*3,y*3):g.moveTo(x*3,y*3)}if(l.length===2)g.lineTo(x*3+.5,y*3);g.stroke()}};
 const at=e=>{const r=cv.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*300),Math.round((e.clientY-r.top)/r.height*100)]};
 cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);if(!Array.isArray(S))S=[];[lx,ly]=at(e);cur=[lx,ly];S.push(cur);draw()};
 cv.onpointermove=e=>{if(!cur)return;for(const v of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const[x,y]=at(v);if(Math.hypot(x-lx,y-ly)>=3){cur.push(x-lx,y-ly);lx=x;ly=y}}draw()};
 cv.onpointerup=cv.onpointercancel=()=>{if(cur){cur=null;change(S)}};
 root.querySelector('[data-clear]').onclick=()=>{S=null;draw();change(S)};
 root.querySelector('[data-type]').onclick=()=>{S='type';draw();change(S)};
 draw();document.fonts?.ready.then(draw);
 return{get:()=>S==='type'?[]:S?.length?S:null,draw,typed:()=>S==='type'}}
const copy=async(b,v,ok)=>{const was=b.textContent;try{await navigator.clipboard.writeText(v);b.textContent=ok}catch{const i=document.createElement('input');i.value=v;i.readOnly=true;b.parentNode.after(i);i.select();return}setTimeout(()=>b.textContent=was,2500)};
const wa=(msg,to='')=>`https://wa.me/${to}?text=${encodeURIComponent(msg)}`;
const pdf=d=>{const w=document.title;document.title=`${tx(d).num} ${d.n} ${d.c.e}`.replace(/[\\/:*?"<>|]/g,'-');window.print();document.title=w};

/* Tela de montagem */
const fresh=()=>({l:'pt',u:'USD',n:`${new Date().getFullYear()}-${String(store.get('hist',[]).length+1).padStart(3,'0')}`,dt:iso(),x:iso(15),c:{},on:{},cs:[],pay:'half',me:store.get('me','')});
let S;
const compact=s=>{const t=T[VERSION][s.l],keep=(v,b)=>v!==undefined&&v!==b;
 const list=ORDER.filter(i=>s.on[i]&&!s.on[i].off).map(i=>{const o=s.on[i],b=t.s[i],r={i,p:num(o.p),m:o.m?1:0};if(keep(o.w,b[2]))r.w=o.w;if(o.d!==undefined&&o.d.join('\n')!==b[1].join('\n'))r.d=o.d;return r});
 for(const o of s.cs)list.push({i:'x',p:num(o.p),m:o.m?1:0,t:o.t||'',w:o.w||'',d:o.d||[]});
 const r={v:VERSION,l:s.l,u:s.u,n:s.n,dt:s.dt,x:s.x,c:s.c,s:list,pay:s.pay};for(const k of['px','met','nt','me','b'])if(s[k])r[k]=s[k];if(s.pf)r.pf=1;return r};
function svcFields(id,o,b){const f=(k,l,v,a='')=>`<label class="f">${l}<input id="${id}-${k}" data-k="${k}" value="${esc(v)}" ${a}></label>`;
 return`<div class="two">${f('p','Preço','p' in o?o.p:'','type="number" min="0" step="0.01" inputmode="decimal" placeholder="Vazio = incluído"')}
<label class="f">Cobrança<select id="${id}-m" data-k="m"><option value="">Uma vez</option><option value="1" ${o.m?'selected':''}>Por mês</option></select></label>
<div class="full">${f('w','Prazo',o.w??b[2])}</div>
<label class="f full">Entregáveis, um por linha<textarea id="${id}-d" data-k="d" rows="${Math.max(3,(o.d??b[1]).length+1)}">${esc((o.d??b[1]).join('\n'))}</textarea></label></div>`}
function services(){const t=T[VERSION][S.l];
 $('#svcs').innerHTML=ORDER.map(i=>{const o=S.on[i],on=o&&!o.off;return`<div class="svc ${on?'on':''}" data-i="${i}"><label class="check"><input type="checkbox" id="on-${i}" ${on?'checked':''}>${esc(t.s[i][0])}</label>${on?svcFields(i,o,t.s[i]):''}</div>`}).join('')
 +S.cs.map((o,i)=>`<div class="svc on" data-c="${i}"><label class="f" style="padding-top:10px">Nome do serviço<input id="c${i}-t" data-k="t" value="${esc(o.t)}"></label><div style="height:12px"></div>${svcFields('c'+i,o,['',[],''])}<button type="button" data-del style="margin-top:12px">Remover</button></div>`).join('')}
let own;
const paint=()=>{const d=compact(S);if(own?.get())d.o={n:ME,t:Date.now(),s:own.get()};$('#doc').innerHTML=paper(d);store.set('draft',S)};
function builder(v='form'){
 document.documentElement.lang='pt-BR';document.title='Proposta de serviços';
 const f=(k,l,a='')=>`<label class="f">${l}<input id="f-${k}" data-f="${k}" value="${esc(k.startsWith('c.')?S.c[k.slice(2)]:S[k])}" ${a}></label>`,
 hist=store.get('hist',[]);
 app.innerHTML=`${PREVIEW?'<p class="ex">Prévia com cliente de exemplo e preços sugeridos.</p>':''}<div class="build" data-v="${v}"><form autocomplete="off" novalidate>
<h1>Nova proposta</h1><p>Marque os serviços, confira o documento e envie para o cliente assinar.</p>
<fieldset><legend>Cliente</legend><div class="two"><div class="full">${f('c.e','Empresa')}</div>${f('c.n','Quem assina')}${f('c.m','Email','type="email"')}<div class="full">${f('c.a','Cidade ou endereço')}</div>
<label class="f">Idioma da proposta<select id="f-l" data-f="l">${Object.entries(T[VERSION]).map(([k,t])=>`<option value="${k}" ${S.l===k?'selected':''}>${t.name}</option>`).join('')}</select></label>
<label class="f">Moeda<select id="f-u" data-f="u"><option value="USD">Dólar (US$)</option><option value="BRL" ${S.u==='BRL'?'selected':''}>Real (R$)</option></select></label></div></fieldset>
<fieldset><legend>Serviços</legend><div id="svcs"></div><button type="button" id="add" style="margin-top:12px">Adicionar outro serviço</button></fieldset>
<fieldset><legend>Pagamento e validade</legend><div class="two"><label class="f full">Pagamento da parte cobrada uma vez<select id="f-pay" data-f="pay">${[['half','Metade no início, metade na entrega'],['full','Tudo antes de começar'],['end','Tudo na entrega'],['x','Escrever outra condição']].map(([k,l])=>`<option value="${k}" ${S.pay===k?'selected':''}>${l}</option>`).join('')}</select></label>
<div class="full" id="px" ${S.pay==='x'?'':'hidden'}><label class="f">Condição de pagamento<textarea id="f-px" data-f="px" rows="2">${esc(S.px)}</textarea></label></div>
${f('met','Forma de pagamento','placeholder="Zelle, transferência"')}${f('b','Verba mensal de anúncios','type="number" min="0" inputmode="decimal"')}${f('n','Número da proposta')}${f('x','Válida até','type="date"')}</div></fieldset>
<fieldset><legend>Condições extras</legend><label class="f">Texto livre, no idioma da proposta<textarea id="f-nt" data-f="nt" rows="3">${esc(S.nt)}</textarea></label>
<label class="check" style="margin-top:8px"><input type="checkbox" id="f-pf" ${S.pf?'checked':''}>Cliente autoriza mostrar o trabalho no meu portfólio</label></fieldset>
<fieldset id="own"><legend>Sua assinatura</legend>${f('me','Seu documento ou empresa (opcional)')}<div style="height:12px"></div>${padHTML('Assine aqui',T[VERSION].pt.ui)}</fieldset>
<p class="err" role="alert"></p><div class="row" style="margin-top:20px"><button type="submit" class="main">Gerar proposta para assinar</button><button type="button" id="new">Começar outra</button></div><div id="out"></div>
${hist.length?`<fieldset><legend>Geradas neste aparelho</legend><ul class="hist">${hist.map((h,i)=>`<li><span>${esc(h.d.n)}, ${esc(h.d.c.e)}<br><span class="note">${h.d.k?'Assinada pelas duas partes':'Aguardando o cliente'}</span></span><button type="button" data-h="${i}">Abrir</button></li>`).join('')}</ul></fieldset>`:''}
</form><div class="side" id="doc"></div></div>
<div class="tabs"><button type="button" data-v="form" aria-pressed="${v==='form'}">Preencher</button><button type="button" data-v="doc" aria-pressed="${v==='doc'}">Ver proposta</button></div>`;
 services();own=pad($('#own'),()=>ME,store.get('sig',null),s=>{store.set('sig',s);paint()});paint();
 const form=$('form');
 form.oninput=e=>{const el=e.target,k=el.dataset.k,box=el.closest('.svc');$('#out').innerHTML='';$('.err').textContent='';
  if(el.id==='f-pf')S.pf=el.checked;
  else if(el.id.startsWith('on-')){const i=box.dataset.i,o=S.on[i]||={p:'',m:i==='mgmt'?1:0};o.off=!el.checked;services();$('#on-'+i).focus()}
  else if(k){const o=box.dataset.i?S.on[box.dataset.i]:S.cs[box.dataset.c];o[k]=k==='d'?el.value.split('\n').map(x=>x.trim()).filter(Boolean):k==='m'?(el.value?1:0):el.value}
  else if(el.dataset.f){const n=el.dataset.f;if(n.startsWith('c.'))S.c[n.slice(2)]=el.value.trim();else S[n]=el.value;if(n==='l')services();if(n==='pay')$('#px').hidden=S.pay!=='x';if(n==='me')store.set('me',S.me)}
  paint()};
 form.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='add'){S.cs.push({t:'',p:'',w:'',d:[]});services();paint();$(`#c${S.cs.length-1}-t`).focus()}
  if('del' in b.dataset){S.cs.splice(b.closest('.svc').dataset.c,1);services();paint()}
  if(b.id==='new'){S=fresh();builder();scrollTo(0,0)}
  if(b.dataset.h){const x=store.get('hist',[])[b.dataset.h];view(x.d,true,false,x.s)}};
 form.onsubmit=async e=>{e.preventDefault();const d=compact(S),it=items(d),bad=(m,s)=>{$('.err').textContent=m;s&&$(s)?.focus()};
  if(!d.c.e)return bad('Escreva o nome da empresa.','#f-c\\.e');
  if(!it.length)return bad('Marque pelo menos um serviço.','#on-diag');
  if(it.some(x=>!x.t))return bad('Dê um nome ao serviço que você adicionou.');
  if(!it.some(x=>x.p))return bad('Preencha o preço de pelo menos um serviço.');
  if(it.some(x=>!x.w||!x.d.length))return bad('Todo serviço precisa de prazo e entregáveis.');
  if(!d.x)return bad('Escolha até quando a proposta vale.','#f-x');
  if(d.pay==='x'&&!d.px)return bad('Escreva a condição de pagamento.','#f-px');
  if(!own.get())return bad('Faça a sua assinatura no quadro.');
  if(store.get('hist',[]).some(h=>h.d.n===d.n&&h.d.k))return bad('Já existe uma proposta assinada com este número. Troque o número.','#f-n');
  d.dt=S.dt=iso();d.o={n:ME,t:Date.now(),s:own.get()};const cd=await code(d);let s='';
  const main=$('form .main');main.disabled=true;
  if(!PREVIEW&&store.get('own',''))try{const k=newKey();if((await api(k,await seal(k,d),store.get('own',''))).ok)s=k}catch{}
  main.disabled=false;
  const h=store.get('hist',[]).filter(x=>x.d.n!==d.n);h.unshift({cd,d,s});store.set('hist',h);
  const url=PREVIEW?'':s?shortLink(s):await link(d),msg={pt:'Oi! Segue a proposta para você ler e assinar:',en:'Hi! Here is the proposal for you to read and sign:',es:'¡Hola! Aquí está la propuesta para que la leas y la firmes:'}[d.l];
  $('#out').innerHTML=`<div class="out" role="status"><p><b>Proposta ${esc(d.n)} pronta.</b> ${PREVIEW?'Na versão publicada, aqui aparecem o link para o cliente e o botão do WhatsApp. Veja agora como o cliente assina.':'Envie o link. Ele abre a proposta com o quadro para o cliente assinar.'}${PREVIEW||s?'':store.get('own','')?' O link curto falhou agora, então este é o link longo. Ele funciona do mesmo jeito.':' Este aparelho ainda não foi ativado para links curtos, então este é o link longo.'}</p><div class="row">${PREVIEW?'':`<a class="btn main" href="${esc(wa(msg+' '+url))}" target="_blank" rel="noopener">Enviar no WhatsApp</a><button type="button" id="cp">Copiar link</button>`}<button type="button" id="see" ${PREVIEW?'class="main"':''}>Ver como cliente</button></div></div>`;
  $('#see').onclick=()=>view(d,true,false,s);if($('#cp'))$('#cp').onclick=ev=>copy(ev.target,url,'Link copiado');$('#out').scrollIntoView({block:'nearest'})};
 app.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{$('.build').dataset.v=b.dataset.v;app.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));scrollTo(0,0)})}

/* Tela do cliente e proposta assinada */
async function view(d,mine,justSigned,s=''){
 const t=tx(d),u=t.ui,cd=await code(d),kept=store.get('ok-'+cd,null);if(!d.k&&kept){d={...d,k:kept};justSigned=true}
 const done=!!d.k,h=store.get('hist',[]),hit=h.find(x=>x.cd===cd);
 document.documentElement.lang=t.lang;document.title=`${t.doc} ${d.n}`;
 if(done&&hit&&!hit.d.k){hit.d=d;store.set('hist',h)}
 // A conferência só aparece no aparelho de quem gera propostas
 const check=done&&h.length&&!justSigned?`<p class="note" style="flex-basis:100%">${hit?'O código confere com a proposta gerada neste aparelho.':'Atenção: este código não está entre as propostas geradas neste aparelho. Compare com a original antes de aceitar.'}</p>`:'';
 const late=d.x&&d.x<iso(),url=done&&!PREVIEW?s?shortLink(s):await link(d):'';
 app.innerHTML=`${PREVIEW?'<p class="ex">Prévia: é assim que o cliente vê.</p>':''}<div class="client"><div class="bar"><p>${done?`<b>${u.both}</b>`:`<b>${ME}</b> ${u.from} ${u.hello}`}</p><div class="row">${mine?'<button type="button" id="back">Voltar à montagem</button>':''}${done?(PREVIEW?'':`<button type="button" class="pdf">${u.pdf}</button>`):`<a class="btn" href="#sign" id="go">${u.go}</a>`}</div>${check}</div>
${paper(d,cd)}
<section class="sign" id="sign">${done?`<h2>${u.done}</h2>${mine&&!justSigned?'':`<p>${s?u.saved:u.last}</p>`}<div class="row">${PREVIEW?`<p class="note">Na versão publicada, o cliente toca em “${u.send}” para devolver a proposta assinada e pode salvar o PDF.</p>`:`${mine&&!justSigned?'':`<a class="btn main" href="${esc(wa(`${u.msg} ${d.n}: ${url}`,PHONE))}" target="_blank" rel="noopener">${s?u.tell:u.send}</a>`}<button type="button" id="cp">${u.copy}</button><button type="button" class="pdf">${u.pdf}</button>`}${justSigned&&!s?`<button type="button" id="redo">${u.redo}</button>`:''}</div>`
 :late?`<h2>${u.h}</h2><p>${u.exp}</p><a class="btn main" href="${wa('',PHONE)}" target="_blank" rel="noopener">WhatsApp</a>`
 :`<h2>${u.h}</h2><label class="f">${u.nm}<input id="nm" autocomplete="name" value="${esc(d.c.n)}"></label>${padHTML(u.draw,u)}<label class="check"><input type="checkbox" id="ok"><span>${u.ok}</span></label><p class="err" role="alert"></p><div class="row"><button type="button" class="main" id="do">${u.btn}</button><a class="btn" href="${wa('',PHONE)}" target="_blank" rel="noopener">${u.talk}</a></div>`}</section></div>`;
 const on=(s,f)=>{const e=$(s);if(e)e.onclick=f};
 on('#back',()=>{if(!PREVIEW)history.replaceState(null,'',location.pathname);builder();scrollTo(0,0)});
 on('#go',e=>{e.preventDefault();$('#sign').scrollIntoView({block:'start'})});
 on('#cp',e=>copy(e.target,url,u.copied));app.querySelectorAll('.pdf').forEach(b=>b.onclick=()=>pdf(d));
 on('#redo',()=>{const{k,...r}=d;const g=store.get('hist',[]);for(const x of g)if(x.cd===cd)delete x.d.k;store.set('hist',g);store.set('ok-'+cd,null);view(r,mine).then(()=>$('#sign').scrollIntoView())});
 if($('#do')){const nm=$('#nm'),p=pad($('#sign'),()=>nm.value.trim());nm.oninput=()=>p.typed()&&p.draw();
  on('#do',async()=>{const n=nm.value.trim(),er=$('.err');er.textContent=n.length<3?u.e1:!p.get()?u.e2:!$('#ok').checked?u.e3:'';if(er.textContent)return;
   const k={n,t:Date.now(),s:p.get()};
   if(s){$('#do').disabled=true;try{const r=await api(s,await seal(s,k));if(r.status===409)return view(await load(s),mine,false,s);if(!r.ok)s=''}catch{s=''}}
   store.set('ok-'+cd,k);await view({...d,k},mine,true,s);$('#sign').scrollIntoView({block:'center'})})}}

/* Atualiza a lista de quem gera: busca as assinaturas das propostas enviadas por link curto */
async function sync(){const wait=store.get('hist',[]).filter(x=>x.s&&!x.d.k).slice(0,20);if(PREVIEW||!wait.length)return;
 const got=(await Promise.all(wait.map(async x=>{try{const d=await load(x.s);return d.k&&[x.cd,d.k]}catch{}}))).filter(Boolean);if(!got.length)return;
 const h=store.get('hist',[]);for(const[cd,k]of got){const x=h.find(x=>x.cd===cd);if(x)x.d.k=k}store.set('hist',h);
 app.querySelectorAll('[data-h]').forEach(b=>{const x=h[b.dataset.h];if(x?.d.k)b.closest('li').querySelector('.note').textContent='Assinada pelas duas partes'})}

async function start(){
 S={...fresh(),...store.get('draft',PREVIEW?EXAMPLE:{})};S.dt=iso();if(S.x&&S.x<S.dt)S.x=iso(15);
 const on=/^#ativar-([a-z2-9]{20})$/.exec(location.hash),sh=SHORT.exec(location.hash);
 if(on){store.set('own',on[1]);history.replaceState(null,'',location.pathname);builder();$('form>p').textContent='Links curtos ativados neste aparelho. Marque os serviços, confira o documento e envie para o cliente assinar.';return}
 const fail=k=>{app.innerHTML=`<div class="client">${Object.values(T[VERSION]).map(x=>`<p style="margin-top:16px" lang="${x.lang}">${x.ui[k]}</p>`).join('')}</div>`};
 if(sh){try{const d=await load(sh[1]);if(!T[d.v]?.[d.l]||!Array.isArray(d.s))throw 0;d.c||={};await view(d,store.get('hist',[]).length>0,false,sh[1])}catch(e){fail(e===404?'bad':'net')}return}
 const m=/^#p=([\w-]+)$/.exec(location.hash);
 if(m){try{const d=await unpack(m[1]);if(!d||!T[d.v]||!T[d.v][d.l]||!Array.isArray(d.s))throw 0;d.c||={};await view(d,store.get('hist',[]).length>0);return}
  catch{fail('bad');return}}
 builder();sync()}
addEventListener('hashchange',()=>{if(/^#p=|^#ativar-/.test(location.hash)||SHORT.test(location.hash))start()});
start();
}
