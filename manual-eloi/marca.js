/* Kit da marca ELOI Studio: logo em duas camadas, sol com mola, disco Abrir/Chegar, botões e ícones. */
const Marca={};
const R=300;
function poe(g,t){const a=t*Math.PI/180;g.setAttribute('transform','translate('+(R*Math.sin(a)).toFixed(1)+' '+(R*(1-Math.cos(a))).toFixed(1)+')');g._t=t}
function mola(set,k,c){let x=0,v=0,a=0,r=0,t;const f=n=>{const dt=Math.min(.032,(n-t)/1000);t=n;v+=(-k*(x-a)-c*v)*dt;x+=v*dt;if(Math.abs(v)<.002&&Math.abs(x-a)<.002){x=a;v=0;r=0}else r=requestAnimationFrame(f);set(x)};
  return{ir(n,kk=k,cc=c){a=n;k=kk;c=cc;if(!r){t=performance.now();r=requestAnimationFrame(f)}},ja(n){cancelAnimationFrame(r);r=0;x=a=n;v=0;set(n)}}}
const solM=g=>g._m||(g._m=mola(t=>poe(g,t),40,8));
const inclina=el=>{const p=(k)=>mola(v=>el.style.setProperty(k,v.toFixed(2)),150,19),rx=p('--rx'),ry=p('--ry');return{ir(x,y,k,c){rx.ir(x,k,c);ry.ir(y,k,c)}}};
const circ=(r,x,y)=>'circle('+r.toFixed(1)+'px at '+x.toFixed(1)+'px '+y.toFixed(1)+'px)',cobre=(x,y,w,h)=>Math.hypot(Math.max(x,w-x),Math.max(y,h-y))+2;
const centro=(el,ref)=>{const r=el.getBoundingClientRect(),b=ref.getBoundingClientRect();return[r.left+r.width/2-b.left-ref.clientLeft,r.top+r.height/2-b.top-ref.clientTop,r.width/2]};
const parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
const BASE=document.currentScript.src;
fetch(new URL('eloi.svg',BASE)).then(r=>r.text()).then(t=>{const d=new DOMParser().parseFromString(t,'image/svg+xml').documentElement,vb=d.getAttribute('viewBox'),p=d.querySelectorAll('path');
  document.querySelectorAll('.eloi').forEach(e=>{e.innerHTML='<svg viewBox="'+vb+'" role="img" aria-label="eloi">'+p[0].outerHTML+'</svg><svg class="eloi-sol" viewBox="'+vb+'" aria-hidden="true"><g>'+p[1].outerHTML+'</g></svg>'});
  const palco=document.querySelector('.palco'),pa=palco&&palco.querySelector('.assina'),pg=pa&&pa.querySelector('.eloi-sol g');
  if(palco){
  const nascer=()=>{palco.classList.add('antes');if(parado){poe(pg,0);palco.classList.remove('antes');return}solM(pg).ja(80);solM(pg).ir(0,38,7.5);setTimeout(()=>palco.classList.remove('antes'),900)};
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){nascer();o.disconnect()}}),{threshold:.5}).observe(palco);
  palco.querySelector('[data-repetir]').addEventListener('click',nascer);
  const pi=inclina(pa);
  pa.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||parado)return;const r=pa.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    pi.ir(-y*10,x*14,90,16);solM(pg).ir(x<0?x*16:x*140,26,9)});
  pa.addEventListener('pointerleave',()=>{pi.ir(0,0,120,12);solM(pg).ir(0,38,7.5)});
  }
  const rol=[...document.querySelectorAll('[data-sol="rolar"]')].map(a=>a.querySelector('.eloi-sol g'));let tm,pend=0;
  if(pg&&matchMedia('(hover:none)').matches)rol.push(pg);
  const mar=document.querySelector('.mar');if(mar){const ceu=mar.querySelector('.mar-ceu'),msol=mar.querySelector('.mar-sol'),me=mar.querySelector('.eloi'),mdot=me.querySelector('.eloi-sol');
  const nascerMar=()=>{const b=mar.getBoundingClientRect(),e=me.getBoundingClientRect(),d=mdot.querySelector('g').getBoundingClientRect();
    const hz=e.bottom-b.top+e.width*.02,cx=e.left-b.left+e.width*.5,R=e.width*.5,dx=d.left-b.left+d.width/2,dy=d.top-b.top+d.height/2,r=d.width/2;
    ceu.style.height=hz+'px';msol.style.width=msol.style.height=2*R+'px';msol.getAnimations().forEach(a=>a.cancel());
    if(parado){mdot.style.opacity=1;return}
    const T=(x,y,k)=>'translate('+(x-R).toFixed(1)+'px,'+(y-R).toFixed(1)+'px) scale('+k.toFixed(4)+')';mdot.style.opacity=0;
    msol.animate([{transform:T(cx,hz+R,1),easing:'cubic-bezier(.25,.6,.3,1)'},{transform:T(cx,hz,1),offset:.46},{transform:T(cx,hz,1),offset:.54,easing:'cubic-bezier(.65,0,.2,1)'},{transform:T(dx,dy,r/R)}],{duration:3600,fill:'forwards'})
      .finished.then(a=>{mdot.style.opacity=1;a.cancel()}).catch(()=>{})};
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){nascerMar();o.disconnect()}}),{threshold:.6}).observe(mar);
  mar.querySelector('[data-mar]').addEventListener('click',nascerMar);Marca.nascerMar=nascerMar}
  const ab=document.querySelector('.abertura');if(ab){
  // ponytail: alvo = primeiro ponto do i visível na tela; sem nenhum, fecha no centro
  if(parado)ab.remove();else{const vis=[...document.querySelectorAll('.eloi-sol g')].map(g=>g.getBoundingClientRect()).find(r=>r.width>4&&r.top>0&&r.bottom<innerHeight&&r.left>0&&r.right<innerWidth);
    const x=vis?vis.left+vis.width/2:innerWidth/2,y=vis?vis.top+vis.height/2:innerHeight/2,r=vis?vis.width/2:0;
    ab.animate([{clipPath:circ(cobre(x,y,innerWidth,innerHeight),x,y),easing:'cubic-bezier(.7,0,.25,1)'},{clipPath:circ(r*.86,x,y),offset:.84,easing:'ease-out'},{clipPath:circ(r,x,y)}],{duration:1400,fill:'forwards'}).finished.then(()=>ab.remove())}}
  addEventListener('scroll',()=>{if(parado||pend)return;pend=requestAnimationFrame(()=>{pend=0;rol.forEach(g=>{const r=g.ownerSVGElement.getBoundingClientRect(),c=(r.top+r.height/2)/innerHeight-.5;solM(g).ir(Math.max(-8,Math.min(60,-c*90)),140,24)})});
    clearTimeout(tm);tm=setTimeout(()=>rol.forEach(g=>solM(g).ir(0,38,7.5)),180)},{passive:true});
});
const tela=document.querySelector('.tela');if(tela){const disco=tela.querySelector('.disco'),pgx=tela.querySelector('.pg'),btx=tela.querySelector('[data-trocar]'),nomes=['Projetos','Serviços','Contato'];let ni=0,ocup=0;
btx.addEventListener('click',async()=>{if(ocup)return;ocup=1;const W=tela.clientWidth,H=tela.clientHeight,troca=()=>{ni=(ni+1)%3;pgx.textContent=nomes[ni];btx.querySelector('span').textContent='Ver '+nomes[(ni+1)%3].toLowerCase()};
  if(parado){troca();ocup=0;return}
  const[ax,ay,ar]=centro(btx.querySelector('circle'),tela);
  const um=disco.animate([{clipPath:circ(ar,ax,ay)},{clipPath:circ(cobre(ax,ay,W,H),ax,ay)}],{duration:750,easing:'cubic-bezier(.65,0,.35,1)',fill:'forwards'});
  await um.finished;troca();
  const[bx,by,br]=centro(tela.querySelector('.eloi-sol g'),tela);
  const dois=disco.animate([{clipPath:circ(cobre(bx,by,W,H),bx,by),easing:'cubic-bezier(.7,0,.25,1)'},{clipPath:circ(br*.8,bx,by),offset:.84,easing:'ease-out'},{clipPath:circ(br,bx,by)}],{duration:1200,delay:150,fill:'forwards'});
  await dois.finished;um.cancel();dois.cancel();ocup=0})}
document.querySelectorAll('.grade-ic li').forEach(el=>{const i=inclina(el.querySelector('.cena'));el._inc=i;el._viv=[14,-22];
  el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||parado)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;i.ir(-y*36,x*44,110,15)});
  el.addEventListener('pointerleave',()=>i.ir(0,0,120,11))});
document.querySelectorAll('.bt:not([disabled]),.bt-lk').forEach(el=>{const i=inclina(el),s=mola(v=>el.style.setProperty('--s',v.toFixed(3)),300,12);s.ja(1);let preso=0,px=0,py=0;el._inc=i;el._viv=[5,-8];
  const pos=e=>{const r=el.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5};
  el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||parado||preso)return;pos(e);i.ir(-py*10,px*14)});
  el.addEventListener('pointerdown',e=>{if(parado)return;pos(e);preso=1;i.ir(-py*12,px*16,260,26);s.ir(.96,520,34)});
  const solta=()=>{if(!preso)return;preso=0;s.ir(1,320,16);i.ir(-py*10,px*14,140,13)};
  el.addEventListener('pointerup',solta);
  el.addEventListener('pointerleave',()=>{solta();i.ir(0,0,120,11)});
  el.addEventListener('click',e=>{if(el.getAttribute('href')==='#')e.preventDefault();
    if(parado||!el.classList.contains('bt')||el.hasAttribute('data-trocar'))return;
    const c=el.querySelector('.bt-ic circle'),cor=c&&getComputedStyle(c).fill;if(!c||!/\d/.test(cor))return;const[x,y,r]=centro(c,el),R=cobre(x,y,el.clientWidth,el.clientHeight);
    el.querySelectorAll('.bt-disco').forEach(d=>d.remove());clearTimeout(el._tv);const d=document.createElement('i');d.className='bt-disco';d.style.background=cor;el.prepend(d);const m=cor.match(/[\d.]+/g).map(v=>v/255),L=.2126*m[0]**2.2+.7152*m[1]**2.2+.0722*m[2]**2.2;const tc=L>.18?'var(--noite)':'var(--areia)';clearTimeout(el._tc);el._tc=setTimeout(()=>{el.style.color=tc;el.style.setProperty('--sol-ic','currentColor')},180);
    d.animate([{clipPath:circ(r,x,y),easing:'cubic-bezier(.5,0,.2,1)'},{clipPath:circ(R,x,y),offset:.4},{clipPath:circ(R,x,y),offset:.55,easing:'cubic-bezier(.6,0,.25,1)'},{clipPath:circ(r,x,y)}],{duration:1150}).finished.then(()=>d.remove()).catch(()=>{});
    el._tv=setTimeout(()=>{el.style.removeProperty('color');el.style.removeProperty('--sol-ic')},640)})});
if(matchMedia('(hover:none)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target,on=e.isIntersecting&&!parado;t.classList.toggle('vivo',on);t._inc&&t._inc.ir(on?t._viv[0]:0,on?t._viv[1]:0,90,13)}),{rootMargin:'-42% 0px -42% 0px'});document.querySelectorAll('.grade-ic li,.bt:not([disabled]),.bt-lk').forEach(li=>io.observe(li))}

// Abrir: link com data-abrir. O sol (o ponto marcado com data-sol-de, ou o clique) cresce até cobrir a tela e a página troca; a outra página chega com a .abertura.
function abrir(x,y,href){if(parado){location.href=href;return}const o=document.createElement('i');o.className='troca';document.body.append(o);
  o.animate([{clipPath:circ(0,x,y)},{clipPath:circ(cobre(x,y,innerWidth,innerHeight),x,y)}],{duration:620,easing:'cubic-bezier(.7,0,.25,1)',fill:'forwards'}).finished.then(()=>{location.href=href;setTimeout(()=>o.remove(),900)})}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-abrir]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();
  const p=a.querySelector('[data-sol-de]'),r=p&&p.getBoundingClientRect();abrir(r&&r.width?r.left+r.width/2:e.clientX,r&&r.width?r.top+r.height/2:e.clientY,a.href)});
addEventListener('pageshow',e=>{if(e.persisted)document.querySelectorAll('.troca').forEach(o=>o.remove())});
Object.assign(Marca,{mola,inclina,circ,cobre,centro,parado,solM,poe,abrir});
