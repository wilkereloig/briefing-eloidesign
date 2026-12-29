// Página de projeto: abas do manual, a festa que se monta, as edições, o mapa e a busca. Cada parte só roda se existir na página.
const $$=(s,e=document)=>[...e.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('.pilha').forEach(p=>{const b=$$('.abas button',p),t=$$('picture',p);b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-pressed',i===j));t.forEach((y,j)=>y.classList.toggle('on',i===j))})});
const festa=document.getElementById('festa');
if(festa){const L=$$('#lista button'),st=document.getElementById('st');let auto=[];
 const diz=()=>{const n=L.filter(b=>b.getAttribute('aria-pressed')==='true').length;st.textContent=n===L.length?'46 peças. Festa montada.':n?'':'Nada separado ainda.'};
 const marca=(b,v)=>{b.setAttribute('aria-pressed',v);$$(`.it[data-t=${b.dataset.t}]`,festa).forEach(e=>e.classList.toggle('on',v));diz()};
 L.forEach(b=>b.onclick=()=>{auto.forEach(clearTimeout);marca(b,b.getAttribute('aria-pressed')!=='true')});
 fetch('img/festa.svg').then(r=>r.text()).then(t=>{festa.innerHTML=t;if(calmo){L.forEach(b=>marca(b,true));return}
  festa.classList.add('monta');diz();const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();if(L.some(b=>b.getAttribute('aria-pressed')==='true'))return;auto=L.map((b,i)=>setTimeout(()=>marca(b,true),500+[0,900,2700,3500][i]))},{threshold:.25});o.observe(festa)})}

// Sweet & Coffee Week: a edição escolhida mostra a sua cena; ao chegar, passam cinco e param na mais nova
const cena=document.getElementById('cena');
if(cena){const B=$$('.eds button'),im=cena.querySelector('.t'),q=s=>document.getElementById(s);let vez=0,passa=[];
 const url=e=>`img/scw/ed-${e}.webp`,pre=e=>new Promise(r=>{const i=new Image;i.onload=i.onerror=r;i.src=url(e)});
 const mostra=async b=>{const v=++vez,{e,n,c}=b.dataset;B.forEach(x=>x.setAttribute('aria-pressed',x===b));await pre(e);if(v!==vez)return;im.style.opacity=0;setTimeout(()=>{if(v!==vez)return;im.src=`img/scw/ed-${e}.webp`;im.alt=`Cena da edição ${n} no site do festival`;q('qn').textContent=n;q('qc').textContent=`${e.slice(0,4)}, ${c} casas`;q('ql').href='https://www.sweetcoffeeweek.com.br/edicoes/'+e;im.style.opacity=1},calmo?0:220)};
 B.forEach(b=>b.onclick=()=>{passa.forEach(clearTimeout);mostra(b)});
 if(!calmo){const o=new IntersectionObserver(async([e])=>{if(!e.isIntersecting)return;o.disconnect();const v=vez,l=[0,6,11,13,16];await Promise.all(l.map(i=>pre(B[i].dataset.e)));if(vez!==v)return;passa=l.map((i,k)=>setTimeout(()=>mostra(B[i]),400+k*1150))},{threshold:.6});o.observe(cena)}}
// Caça aos Carimbos: toque carimba e descarimba; as duas primeiras entram sozinhas
const cidade=document.getElementById('cidade');
if(cidade){const P=$$('.pin',cidade),C=['conta','conta2'].map(i=>document.getElementById(i));let auto=[];const bate=(p,v)=>{p.setAttribute('aria-pressed',v);const n=P.filter(x=>x.getAttribute('aria-pressed')==='true').length;const h=n===P.length?'<b>Mapa completo</b>':`<b>${n} de ${P.length}</b><span>${n===1?'casa carimbada':'casas carimbadas'}</span>`;C.forEach(c=>c.innerHTML=h)};
 C.forEach(c=>c.innerHTML=`<b>0 de ${P.length}</b><span>casas carimbadas</span>`);
 P.forEach(p=>p.onclick=()=>{auto.forEach(clearTimeout);bate(p,p.getAttribute('aria-pressed')!=='true')});
 if(!calmo){const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();auto=[0,2].map((i,k)=>setTimeout(()=>bate(P[i],true),900+k*800))},{threshold:.5});o.observe(cidade)}}

// Guia Viver Bem: o objeto vira busca; ao chegar, passa do dente para a falta de ar
const resp=document.getElementById('resp');
if(resp){const B=$$('.coisas button'),im=resp.querySelector('.t'),q=s=>document.getElementById(s);let vez=0,passa=[];
 const pre=k=>new Promise(r=>{const i=new Image;i.onload=i.onerror=r;i.src=`img/vb/b-${k}.webp`});
 const mostra=async b=>{const v=++vez,{k,t}=b.dataset,n=b.textContent.trim();B.forEach(x=>x.setAttribute('aria-pressed',x===b));q('vt').textContent=t;q('vl').href='https://guiaviverbem.com.br/buscar/?s='+encodeURIComponent(n);await pre(k);if(v!==vez)return;im.style.opacity=0;setTimeout(()=>{if(v!==vez)return;im.src=`img/vb/b-${k}.webp`;im.alt='Resposta do site para '+n;im.style.opacity=1},calmo?0:180)};
 B.forEach(b=>b.onclick=()=>{passa.forEach(clearTimeout);mostra(b)});
 if(!calmo){const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();if(vez)return;passa=[0,2,3].map((i,k)=>setTimeout(()=>mostra(B[i]),500+k*1500))},{threshold:.6});o.observe(document.querySelector('.coisas'))}}
