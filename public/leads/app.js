{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Número do WhatsApp só com dígitos, com código do país (55 11 94935-7300)
const PHONE='5511949357300',LANGS=['en','pt','es'],CASE='rs-flooring',HTML={en:'en',pt:'pt-BR',es:'es'};
const im=(n,alt='',x='')=>`<img src="/leads/img/${n}.webp" alt="${alt}" ${x}>`;
const CUR='<i class="cur"><svg viewBox="0 0 22 26"><path d="M3 2v19l5-4.6 3.3 7.4 3.6-1.6-3.3-7.2H19z" fill="#111" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg></i>';
const LENS='<svg viewBox="0 0 20 20" fill="none" stroke="#6b5c63" stroke-width="2" stroke-linecap="round"><circle cx="8.5" cy="8.5" r="6"/><path d="m13 13 5 5"/></svg>';
const ARROW='<svg viewBox="0 0 20 20" width="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';
const TONES=[['#ffe600','#1b1216'],['#aeb6ff','#1b1216'],['#ffb59e','#1b1216'],['#a9c4ea','#1b1216'],['#ff6b42','#1b1216']];
const QUERY='bathroom tile installers near me';
let lang='',view='',t,on=!matchMedia('(prefers-reduced-motion:reduce)').matches,run=0;

const WPP='<svg viewBox="0 0 16 16" width="22" fill="currentColor" aria-hidden="true"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/></svg>';
const chat=()=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t.hello)}`;
const fig=([n,c])=>`<figure>${im(n,c,'loading="lazy"')}<figcaption>${c}</figcaption></figure>`;
const part=p=>`<section class="wide part"><h3>${p.h}</h3><div>${p.b.map(x=>`<p>${x}</p>`).join('')}${p.l?`<ul>${p.l.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>${
 p.pics?`<div class="pics" style="--n:${p.pics.length}">${p.pics.map(fig).join('')}</div>`:''}${
 p.phones?`<div class="pics phones" style="--n:${p.phones.length}">${p.phones.map(fig).join('')}</div>`:''}${
 p.ads?`<div class="pics" style="--n:3">${ADS.map(([h,c,k])=>`<div class="kw" style="--c:${c}" lang="en"><h4>${h}</h4>${k.map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}</div>`:''}</section>`;

const wipe=()=>`<div class="wipe">${im('rs-antes')}${im('rs-inicio')}</div>`;
const talk=()=>`<section class="talk" id="contact"><div><h2>${t.talkH}</h2><p>${t.talkB}</p><a class="cta" href="${chat()}" target="_blank" rel="noopener">${WPP}${t.wpp}</a></div>${im('sobre-banco',t.photo2,'loading="lazy"')}</section>`;
// Página inicial
const home=()=>`
<section class="show"><h2>${t.show.h}</h2><div class="tile" id="show" data-s="0" role="img" aria-label="${t.show.alt}"><div class="stage">
 <div class="scene mock" lang="en"><div class="q">${LENS}<span id="q">${QUERY}</span></div><div class="ad"><b>Sponsored</b> · rsflooringtile.com<span class="ti">Bathroom Tile Installers | Free Bathroom Estimate</span>Rated 4.9 from 97 Thumbtack reviews. See photos of real bathrooms we tiled, then ask us.</div></div>
 <picture class="scene"><source media="(max-width:560px)" srcset="/leads/img/rs-cel-inicio.webp">${im('rs-inicio')}</picture>
 <div class="scene mock inbox"><span>${t.show.tag}</span>${t.show.items.map((r,i)=>`<div class="msg" style="--i:${i}"><b>${t.show.msg}</b><span>${r[0]} · ${r[1]}</span></div>`).join('')}</div>${CUR}</div></div></section>
<section class="wide"><p class="who">${t.who}</p></section>
<section id="service"><div class="wide bar"><h2>${t.getH}</h2><div class="nav"><button type="button" id="prev" aria-label="${t.nav[0]}">${ARROW}</button><button type="button" id="next" aria-label="${t.nav[1]}">${ARROW}</button></div></div>
 <ul class="cards" id="cards" tabindex="0" aria-label="${t.getH}">${t.get.map((x,i)=>`<li style="--c:${TONES[i][0]};--t:${TONES[i][1]}"><h3>${x}</h3></li>`).join('')}</ul></section>
<section class="wide" id="process"><h2>${t.howH}</h2><p class="lead">${t.howB}</p><ol class="steps">${t.how.map(r=>`<li><h3>${r[0]}</h3><p>${r[1]}</p></li>`).join('')}</ol></section>
<section class="wide"><a class="call tile" href="#${CASE}" style="--c:#a9c4ea">${wipe()}<span>${t.see}</span></a></section>${talk()}`;
// Página do case
const casePage=()=>{const c=t.case;return `
<div class="wide top"><h1>${c.h}</h1><p class="lead">${c.intro}</p><div class="tile" style="--c:#a9c4ea" role="img" aria-label="${c.alt}">${wipe()}</div>
<div class="meta">${c.meta.map(m=>`<div><b>${m[0]}</b><span>${m[1]}</span></div>`).join('')}</div></div>
${c.parts.map(part).join('')}${talk()}<p class="wide back"><a href="#service">${c.back}</a></p>`};

const draw=()=>{
  t=TEXT[lang];document.documentElement.lang=HTML[lang];document.title=view?t.case.h:t.title;
  $$('.langs a').forEach(a=>{a.href='#'+(view?view+'-':'')+a.dataset.l;a.dataset.l===lang?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
  $('#intro').hidden=!!view;
  $('#intro').innerHTML=`<h1>${t.h1}</h1><p>${t.sub}</p><div class="go"><a class="cta" href="#contact">${im('sobre-parque')}${t.cta}</a></div>`;
  $('#wpp').href=chat();
  $('#tabs').innerHTML=TABS.map((id,i)=>`<a href="#${id}">${t.tabs[i]}</a>`).join('');
  $('#main').innerHTML=view?casePage():home();
  motion(on);watch();slide()};

// Animação da abertura: busca, clique no anúncio, pedido no site, pedidos chegando
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const play=async()=>{
  const id=++run,box=$('#show');if(!box||!on)return;
  const q=$('#q'),cur=box.querySelector('.cur'),live=()=>id===run;
  const go=async(ms)=>{await wait(ms);while(live()&&document.hidden)await wait(400);return live()};
  const move=(x,y)=>{cur.style.left=x+'%';cur.style.top=y+'%'};
  const click=()=>{cur.classList.remove('hit');void cur.offsetWidth;cur.classList.add('hit')};
  while(live()){
    const small=matchMedia('(max-width:560px)').matches;
    box.dataset.s=0;box.classList.add('typing');q.textContent='';move(80,88);
    if(!await go(700))return;
    for(let i=1;i<=QUERY.length;i++){q.textContent=QUERY.slice(0,i);if(!await go(42))return}
    if(!await go(350))return;box.classList.remove('typing');
    if(!await go(900))return;move(34,small?55:56);
    if(!await go(1050))return;click();if(!await go(300))return;
    box.dataset.s=1;if(!await go(1100))return;move(small?50:89.7,small?72:90);
    if(!await go(1050))return;click();if(!await go(300))return;
    box.dataset.s=2;if(!await go(4600))return}};
const motion=v=>{on=v;run++;document.body.classList.toggle('paused',!v);$('#motion').textContent=t.motion[v?0:1];
  if($('#show')){$('#show').classList.remove('typing');$('#q').textContent=QUERY}play()};
$('#motion').onclick=()=>motion(!on);

// Carrossel: rola de lado com o dedo, o teclado ou as setas
const slide=()=>{const c=$('#cards');if(!c)return;const p=$('#prev'),n=$('#next'),w=()=>c.children[1].offsetLeft-c.children[0].offsetLeft;
  const upd=()=>{p.disabled=c.scrollLeft<4;n.disabled=c.scrollLeft>c.scrollWidth-c.clientWidth-4};
  p.onclick=()=>c.scrollBy({left:-w(),behavior:on?'smooth':'instant'});n.onclick=()=>c.scrollBy({left:w(),behavior:on?'smooth':'instant'});
  c.onscroll=upd;new ResizeObserver(upd).observe(c);upd()};

// Aba ativa conforme a rolagem; na página do case, a aba do case
const TABS=['service','process',CASE];let io;
const mark=(id,v)=>{const a=$(`.tabs a[href="#${id}"]`);v?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')};
const watch=()=>{io?.disconnect();if(view)return mark(CASE,true);io=new IntersectionObserver(es=>es.forEach(e=>mark(e.target.id,e.isIntersecting)),{rootMargin:'-30% 0px -69% 0px'});['service','process'].forEach(id=>io.observe($('#'+id)))};

// Endereços: #pt (idioma), #process (seção), #rs-flooring e #rs-flooring-pt (case)
const route=()=>{const h=location.hash.slice(1),m=h.match(/^(?:(rs-flooring)(?:-|$))?(en|pt|es)?$/),
    l=m?.[2]||lang||'en',v=m?m[1]||'':h==='contact'?view:'',moved=v!==view,first=!lang,y=scrollY;
  if(l===lang&&!moved)return;
  lang=l;view=v;draw();
  const el=!m&&document.getElementById(h);
  if(el)el.scrollIntoView({behavior:'instant'});else scrollTo({top:moved||first?0:y,behavior:'instant'})};
$$('.langs a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();history.replaceState(null,'',a.hash);route()}));
addEventListener('hashchange',route);route();
}
