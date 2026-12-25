{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],src=n=>`img/${n}.webp`;
const num=n=>lang==='en'?String(n):String(n).replace('.',',');

// Idioma: no endereço, #es/catalogo ou /es#catalogo. Sem indicação, português.
const LANGS=['pt','es','en'],HTML={pt:'pt-BR',es:'es',en:'en'};
const pathLang=(location.pathname.match(/^\/(pt|es|en)(?=\/|$)/)||[])[1];
const read=()=>{const p=location.hash.slice(1).split('/'),l=LANGS.includes(p[0])?p.shift():pathLang||'pt';return{l,id:p[0]||''}};
let lang='';
const link=(id,l=lang)=>pathLang?(l===pathLang?'':'/'+l)+'#'+id:'#'+(l==='pt'?'':l+'/')+id;
const T=x=>typeof x==='string'?(lang!=='pt'&&DICT[x]?DICT[x][lang==='es'?0:1]:x):Array.isArray(x)?x.map(T):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,T(v)])):x;
// Textos fixos do index.html: guarda o original em português para poder trocar de idioma
const fixed=[document.querySelector('title'),...$$('#intro h1,#intro p,.tabs a,h2,.about p,blockquote p,blockquote footer')].map(e=>[e,e.textContent]);
const attrs=$$('nav[aria-label],main[aria-label],.about img').map(e=>{const k=e.alt?'alt':'aria-label';return[e,k,e.getAttribute(k)]});
const BEAT=3400; // ritmo comum: a cada batida, todas as telas avançam um passo

// Cartões em movimento
const im=(n,x='')=>`<img src="${src(n)}" alt="" ${x}>`;
const CUR='<i class="cur"><svg viewBox="0 0 22 26"><path d="M3 2v19l5-4.6 3.3 7.4 3.6-1.6-3.3-7.2H19z" fill="#111" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg></i>';
const inner=t=>({
  flow:()=>{const s=`<div class="stage" style="--ar:${t.ar||1.876}">${t.f.map((f,i)=>im(f[0],i?'':'class="on"')).join('')}${CUR}</div>`;return t.device||t.phone?`<div class="${t.phone?'device phone':'device'}">${s}</div>`:s},
  line:()=>`<div class="line${t.phone?' phones':''}">${t.f.map(f=>im(f)).join('')}</div>`,
  wall:()=>`<div class="wall">${t.f.map(c=>`<div>${[...c,...c].map(f=>im(f)).join('')}</div>`).join('')}</div>`,
  wipe:()=>`<div class="wipe">${t.f.map(f=>im(f)).join('')}</div>`,
  video:()=>`<video class="full" src="img/${t.f[0]}.mp4" poster="${src(t.f[0])}" muted loop playsinline preload="metadata"></video>`,
  full:()=>im(t.f[0],'class="full"')}[t.k])();
const tile=(id,r=1.62,m=1.5,tag='a')=>{const t=FLOWS[id];return `<${tag} class="tile" data-f="${id}" ${tag==='a'?`href="${link(t.to)}" aria-label="${T(t.label)}"`:'aria-hidden="true"'} style="--r:${r};--m:${m};--c:${t.c}">${inner(t)}${tag==='a'?`<span class="tag">${T(t.label)}</span>`:''}</${tag}>`};

const flows=new Map(),seen=new IntersectionObserver(es=>es.forEach(e=>{const s=flows.get(e.target);if(s)s.vis=e.isIntersecting}));
const aim=(s,i)=>{const [,x,y]=s.t.f[i];s.cur.style.left=x+'%';s.cur.style.top=y+'%'};
const wire=()=>{
  for(const el of flows.keys())if(!el.isConnected){seen.unobserve(el);flows.delete(el)}
  for(const v of vids.keys())if(!v.isConnected){seenVid.unobserve(v);vids.delete(v)}
  $$('video').forEach(v=>{if(!vids.has(v)){v.muted=true;vids.set(v,false);seenVid.observe(v)}});
  $$('.tile').forEach(el=>{const t=FLOWS[el.dataset.f];if(t.k!=='flow'||flows.has(el))return;
    flows.set(el,{t,i:0,vis:false,cur:el.querySelector('.cur'),im:[...el.querySelectorAll('.stage img')]});seen.observe(el)})};
// Vídeos: só tocam quando estão na tela e o movimento está ligado
const vids=new Map(),play=v=>on&&vids.get(v)?v.play().catch(()=>{}):v.pause();
const seenVid=new IntersectionObserver(es=>es.forEach(e=>{vids.set(e.target,e.isIntersecting);play(e.target)}),{threshold:.2});
let on=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const beat=()=>{if(!on||document.hidden)return;let k=0;
  for(const s of flows.values()){if(!s.vis)continue;const wait=(k++%4)*260;
    setTimeout(()=>aim(s,s.i),wait);
    setTimeout(()=>{s.cur.classList.remove('hit');void s.cur.offsetWidth;s.cur.classList.add('hit')},wait+1050);
    setTimeout(()=>{s.im[s.i].classList.remove('on');s.i=(s.i+1)%s.im.length;s.im[s.i].classList.add('on')},wait+1300)}};
const motion=v=>{on=v;document.body.classList.toggle('paused',!v);vids.forEach((_,x)=>play(x));$('#motion').textContent=T(v?'Pausar movimento':'Continuar movimento')};
$('#motion').onclick=()=>{motion(!on);beat()};

// Conteúdo, refeito a cada troca de idioma
const fill=()=>{
  document.documentElement.lang=HTML[lang];
  fixed.forEach(([e,t])=>e.textContent=T(t));attrs.forEach(([e,k,t])=>e.setAttribute(k,T(t)));
  $$('.tabs a').forEach((a,i)=>a.href=link(VIEWS[i]));$('.name').href=link('galeria');
  $('#v-galeria').innerHTML=GALLERY.map(r=>`<div class="row">${r.map(x=>tile(...x)).join('')}</div>`).join('');
  $('#cases').innerHTML=T(CASES).map(c=>`<a class="item" href="${link(c.id)}"><div><h2>${c.title}</h2><p>${c.meta[1][1]}</p><span>${T('Ver o caso')}</span></div><div>${c.tiles.map(t=>tile(t,1.6,1.6,'div')).join('')}</div></a>`).join('');
  $('#rows').innerHTML=T(BEFORE).map(r=>`<li><h3>${r[0]}</h3><span>${r[1]}</span><p>${r[2]}</p></li>`).join('');
  $('#jobs').innerHTML=T(JOBS).map(j=>`<li><h3>${j[0]}</h3><span>${j[1]}</span><span>${j[2]}</span></li>`).join('');
  $('#skills').innerHTML=T(SKILLS).map(s=>`<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join('');
  motion(on)};

// Página de cada caso
const pic=([n,t])=>`<figure><img loading="lazy" src="${src(n)}" alt="${t}"><figcaption>${t}</figcaption></figure>`;
const part=p=>`<section class="wide part"><h2>${p.h}</h2><div>${p.b.map(t=>`<p>${t}</p>`).join('')}${p.l?`<ul>${p.l.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}</div>${p.pics?`<div class="pics" style="--n:${p.n||1}">${p.pics.map(pic).join('')}</div>`:''}${p.pos?`<div class="pics keep${p.phone?' phones':''}" style="--n:${p.n||p.pos.length}">${p.pos.map(x=>pic(x).replace('<figure>','<figure class="pos">')).join('')}</div>`:''}</section>`;
const bar=(v,max,u,now)=>`<div class="bar ${now?'now':''}"><i style="--v:${v/max*100}"></i><span>${T(now?'Depois':'Antes')}: ${num(v)}${u}</span></div>`;
const res=r=>`<section class="wide part"><div><h2>${r.h}</h2><p style="margin-top:18px">${r.b}</p></div><div class="res">${r.bars.map(([t,a,b,m,u])=>`<div><h3>${t}</h3>${bar(a,m,u)}${bar(b,m,u,1)}</div>`).join('')}</div></section>`;
const draw=o=>{const c=T(o),n=T(CASES[(CASES.indexOf(o)+1)%CASES.length]);
  $('#case').innerHTML=`<section class="top"><h1>${c.name}</h1><p>${c.intro}</p>${tile(c.tiles[0],1.75,1.5,'div')}</section><div class="wide meta">${c.meta.map(m=>`<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div>${c.parts.map(part).join('')}${c.res?res(c.res):''}<a class="next" href="${link(n.id)}">${T('Próximo caso')}<b>${n.name}</b></a>`};

// Abas
const VIEWS=['galeria','casos','sobre'];let first=true,shown='';
const route=()=>{const {l,id:h}=read(),swap=l!==lang,y=scrollY,same=swap&&!first&&h===shown;lang=l;shown=h;if(swap)fill();
  const c=CASES.find(x=>x.id===h),v=c?'case':VIEWS.includes(h)?h:'galeria';
  if(c)draw(c);
  $$('main').forEach(m=>m.hidden=m.id!==(c?'case':'v-'+v));$('#intro').hidden=!!c;
  $$('.tabs a').forEach(a=>a.getAttribute('href')===link(c?'casos':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $$('.langs a').forEach(a=>{const k=a.dataset.l;a.href=link(h||'galeria',k);k===lang?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
  wire();
  if(!first||c)scrollTo({top:same?y:0,behavior:'instant'});
  if(c&&!first&&!same)$('#case').focus({preventScroll:true});first=false};
// Fotos da página Sobre: cada uma fica 30 s, contados só enquanto a página está à vista
const PHOTO=30,photos=$$('#fotos img');let shot=0,sec=0;
const nextPhoto=()=>{photos.forEach(p=>p.classList.remove('was'));photos[shot].classList.replace('on','was');
  shot=(shot+1)%photos.length;photos[shot].classList.add('on');sec=0};
setInterval(()=>{if(on&&!document.hidden&&!$('#v-sobre').hidden&&++sec>=PHOTO)nextPhoto()},1000);
addEventListener('hashchange',route);route();
setTimeout(beat,700);setInterval(beat,BEAT);
}
