// Blocos de marca (logo na canga, cores na toalha, letra, baixar e copiar). Usados pela Área do cliente e pela página Marca.
// M = manifest da marca; U = endereços assinados; MINHA = a marca do eloi, com os arquivos em portal/exemplo/ e sem servidor.
let M=null,U={},hora=0;
const PASTA=new URL('portal/exemplo/',document.currentScript.src).href;
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
// arquivos: o endereço assinado vence em 10 minutos, então renova antes de baixar
const ender=f=>!f?'':MINHA?PASTA+f:U[f]||'';
async function fresco(){if(!MINHA&&Date.now()-hora>8*6e4){U=(await chama('marca.manifest')).urls||{};hora=Date.now()}}
const leva=(url,nome)=>{const a=document.createElement('a');a.href=url;a.download=nome||'';document.body.append(a);a.click();a.remove()};
const fala=(b,t)=>{const v=b.dataset.v??=b.innerHTML;b.textContent=t;$('fala').textContent=t;clearTimeout(b.t);b.t=setTimeout(()=>b.innerHTML=v,1800)};
// sem https (prévia pelo Wi-Fi) o navegador não libera a área de transferência: copia pelo jeito antigo
const copia=async t=>{if(navigator.clipboard)return navigator.clipboard.writeText(t);const x=document.createElement('textarea');x.value=t;x.readOnly=true;x.style.cssText='position:fixed;opacity:0';document.body.append(x);x.select();const ok=document.execCommand('copy');x.remove();if(!ok)throw 0};
async function baixa(b){const f=b.dataset.arq;b.disabled=true;
 try{let u;if(b.dataset.tipo==='mat')u=(await chama('entregas.view_url',{path:f})).url;else{await fresco();u=ender(f)}if(!u)throw 0;leva(MINHA?u:u+'&download=',f.split('/').pop());fala(b,'Baixando')}
 catch(x){if(x?.message!=='sessao')fala(b,'Não baixou')}finally{b.disabled=false}}

// contraste entre duas cores: fundo que esconde a logo nem aparece na lista
const lum=h=>{const v=[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]},ctr=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return(x+.05)/(y+.05)},nomeCor=h=>M.paleta.find(p=>p.hex.toLowerCase()===h.toLowerCase())?.nome||h,sobre=h=>ctr(h,'#FFFFFF')>=ctr(h,'#060727')?'#FFFFFF':'#060727';
const secLogo=()=>`<section class="sec bloco tela" id="logo"><h2>A ${MINHA?'':'sua '}logo</h2><div class="estende"><div class="pano"><div id="tela"><img alt="" width="800" height="640"></div></div>
 <div class="escolhe">${M.variacoes.length>1?`<div><p class="rotulo">Versão</p><div class="abas" id="vs">${M.variacoes.map((v,i)=>`<button type="button" data-i="${i}">${esc(v.nome)}</button>`).join('')}</div></div>`:''}
 <div id="gc"><p class="rotulo">Cor da logo: <span id="nc"></span></p><div class="bolas" id="cs"></div></div><div><p class="rotulo">Fundo: <span id="nf"></span></p><div class="bolas" id="fs"></div></div>
 <div class="leva"><button type="button" class="bt on" id="b1">PNG sem fundo</button><button type="button" class="bt" id="b2">PNG com este fundo</button><button type="button" class="bt" id="b3">SVG para gráfica</button></div></div></div></section>`;
const secCores=()=>{const n=M.paleta.length;return`<section class="sec bloco tela" id="cores"><h2>As cores</h2><p class="ab">Toque numa cor para copiar o código dela.</p><div class="pano toalha${n>5?' muitas':''}"><div style="--c:${n>6?Math.ceil(n/2):n};--u:${n>6&&n%2?2:1}">${M.paleta.map(c=>`<button type="button" data-hex="${esc(c.hex)}" style="background:${esc(c.hex)};color:${sobre(c.hex)}"><b>${esc(c.nome)}</b><span>${esc(c.hex.toUpperCase())}</span></button>`).join('')}</div></div></section>`};
const secLetras=()=>{const t=M.tipografia||[];if(!t.length)return'';for(const f of t){const h=f.css||(f.origem==='Google Fonts'?`https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.nome)}:wght@400;500;600;700&display=swap`:FONTES_MARCA[f.nome]);if(h&&!document.querySelector(`link[href="${h}"]`))document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="${esc(h)}">`)}
 return`<section class="sec bloco tela" id="letras"><h2>${t.length>1?'As letras':'A letra'}</h2><ul class="letras">${t.map(f=>`<li><i aria-hidden="true" style="font-family:${esc(f.cssFamily)}">Aa</i><div><b style="font-family:${esc(f.cssFamily)}">${esc(f.nome)}</b><span>${esc([f.papel,f.licenca].filter(Boolean).join('. '))}.</span>${f.link?`<br><a href="${esc(f.link)}" target="_blank" rel="noopener">${esc(f.acao||'Ver a fonte')}</a>`:''}</div></li>`).join('')}</ul></section>`};
const secArquivos=arq=>`<section class="sec bloco tela" id="arquivos"><h2>Os arquivos</h2><ul class="partes arq">${arq.map(a=>`<li><img src="../img/${a[0]}.svg" alt="" width="200" height="200"><div><b>${esc(a[1])}</b><span>${esc(a[2])}</span></div>${a[3]==='ver'?`<a class="bt" href="${esc(a[4])}" target="_blank" rel="noopener">Abrir<span class="so"> ${esc(a[1])}</span></a>`:`<button type="button" class="bt" data-tipo="${a[3]}" data-arq="${esc(a[4])}">Baixar<span class="so"> ${esc(a[1])}</span></button>`}</li>`).join('')}</ul></section>`;
function liga(){let i=0,cor,fundo;const img=$('tela').firstElementChild;
 const pinta=()=>{const v=M.variacoes[i],cs=Object.keys(v.arquivos);if(!cs.includes(cor))cor=cs[0];
  const fs=M.paleta.map(p=>p.hex).filter(h=>ctr(h,cor)>=2.6&&!(M.semFundo||[]).includes(h));if(!fs.length)fs.push(sobre(cor));if(!fs.includes(fundo))fundo=[...fs].sort((a,b)=>ctr(b,cor)-ctr(a,cor))[0];
  document.querySelectorAll('#vs button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));$('gc').hidden=cs.length<2;
  const bolas=(el,l,at,fn)=>{el.innerHTML=l.map(h=>`<button type="button" style="background:${esc(h)}" aria-label="${esc(nomeCor(h))}" aria-pressed="${h===at}"></button>`).join('');[...el.children].forEach((b,n)=>b.onclick=()=>{fn(l[n]);pinta();el.children[n]?.focus()})};
  bolas($('cs'),cs,cor,h=>cor=h);bolas($('fs'),fs,fundo,h=>fundo=h);$('nc').textContent=nomeCor(cor);$('nf').textContent=nomeCor(fundo);
  const a=v.arquivos[cor];$('tela').style.backgroundColor=fundo;img.src=ender(a.preview)||ender(a.png)||ender(a.svg);img.alt=`Logo, versão ${v.nome}, em ${nomeCor(cor)} sobre ${nomeCor(fundo)}`;
  $('b1').hidden=$('b2').hidden=!a.png;$('b3').hidden=!a.svg};
 const atual=()=>M.variacoes[i].arquivos[cor],nome=x=>`${M.slug}-${M.variacoes[i].id}-${x}`.toLowerCase().normalize('NFD').replace(/[^a-z0-9.-]/g,'');
 const tenta=async(b,fn)=>{b.disabled=true;try{await fresco();await fn();fala(b,'Baixando')}catch(x){if(x?.message!=='sessao')fala(b,'Não baixou')}finally{b.disabled=false}};
 document.querySelectorAll('#vs button').forEach((b,n)=>b.onclick=()=>{i=n;pinta()});
 $('b1').onclick=e=>tenta(e.currentTarget,()=>leva(ender(atual().png)+(MINHA?'':'&download='),nome(nomeCor(cor)+'.png')));
 $('b3').onclick=e=>tenta(e.currentTarget,()=>leva(ender(atual().svg)+(MINHA?'':'&download='),nome(nomeCor(cor)+'.svg')));
 $('b2').onclick=e=>tenta(e.currentTarget,async()=>{const r=await fetch(ender(atual().png));if(!r.ok)throw 0;const m=await createImageBitmap(await r.blob()),g=Math.round(Math.max(m.width,m.height)*.12),c=document.createElement('canvas');c.width=m.width+2*g;c.height=m.height+2*g;const x=c.getContext('2d');x.fillStyle=fundo;x.fillRect(0,0,c.width,c.height);x.drawImage(m,g,g);const u=URL.createObjectURL(await new Promise(k=>c.toBlob(k,'image/png')));leva(u,nome(nomeCor(cor)+'-no-'+nomeCor(fundo)+'.png'));setTimeout(()=>URL.revokeObjectURL(u),4000)});
 document.querySelectorAll('[data-hex]').forEach(b=>b.onclick=()=>{const s=b.lastElementChild;copia(b.dataset.hex).then(()=>fala(s,'Copiado'),()=>fala(s,'Não copiou'))});pinta()}
