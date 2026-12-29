// Área do cliente. Conversa com a edge function portal-cliente; ?ver=minha abre o exemplo, sem servidor. Logo, cores e letra: ../blocos.js.
const FN='https://hisechdcsmekbjctiijl.supabase.co/functions/v1/portal-cliente',CHAVE='eloi-portal',MINHA=new URLSearchParams(location.search).get('ver')==='minha';
const PRONTO={site:'pronto',sistemas:'prontos',ativacao:'pronta',marca:'pronta',apresentacao:'pronta',motion:'pronto',conteudo:'pronto',evento:'pronto'};
const manda=(action,extra)=>fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token:sessionStorage.getItem(CHAVE),...extra})});
async function chama(action,extra={}){const r=await manda(action,extra),d=await r.json().catch(()=>({}));
 if(r.status===401&&action!=='login'){sessionStorage.removeItem(CHAVE);porta('O seu acesso venceu. Entre de novo.');throw new Error('sessao')}
 if(!r.ok)throw new Error(d.error||'erro');return d}
function porta(msg=''){$('painel').hidden=true;$('painel').innerHTML='';$('entrar').hidden=false;$('entrar').classList.remove('abrindo');$('espera').hidden=true;$('porta').hidden=false;$('erro').textContent=msg}
function espera(){$('porta').hidden=true;$('espera').hidden=false;$('entrar').classList.add('abrindo')}
function sai(){if(MINHA){location.href='./';return}manda('logout').catch(()=>{});sessionStorage.removeItem(CHAVE);$('form').reset();M=null;porta();scrollTo(0,0)}

$('olho').onclick=e=>{const v=$('senha').type==='password';$('senha').type=v?'text':'password';e.target.textContent=v?'Esconder':'Mostrar';e.target.setAttribute('aria-pressed',v)};
$('form').oninput=e=>{e.target.removeAttribute('aria-invalid');$('erro').textContent=''};
$('form').onsubmit=async e=>{e.preventDefault();const l=$('login').value.trim(),s=$('senha').value.trim(),b=$('vai'),falta=!l?'login':!s?'senha':'';
 if(falta){$('erro').textContent=falta==='login'?'Digite o seu login.':'Digite a sua senha.';$(falta).setAttribute('aria-invalid',true);$(falta).focus();return}
 $('erro').textContent='';b.disabled=true;b.textContent='Entrando…';
 try{const d=await chama('login',{login:l,senha:s});sessionStorage.setItem(CHAVE,d.token);await abre()}
 catch(x){if(sessionStorage.getItem(CHAVE)){naoAbriu();return}
  $('erro').textContent=/invalida/.test(x.message)?'Login ou senha não confere. Confira e tente de novo.':/tentativas/.test(x.message)?'Foram muitas tentativas. Espere 15 minutos e tente de novo.':x.message==='sessao'?$('erro').textContent:'Não deu para entrar agora. Tente de novo em instantes.'}
 finally{b.disabled=false;b.textContent='Entrar'}};

async function abre(){
 if(MINHA){M=EXEMPLO.manifest;monta({nome:EXEMPLO.nome,partes:EXEMPLO.partes,mats:[]});return}
 const [{cliente:c},man,mat]=await Promise.all([chama('me'),chama('marca.manifest').catch(()=>({})),chama('materiais.list').catch(()=>({}))]);
 let p=null;try{p=CLIENTES[new URL(c.projeto_link).searchParams.get('p')]}catch(_){}
 M=c.marca_slug&&c.marca_publicada&&man.manifest?.variacoes?.length?man.manifest:null;U=man.urls||{};hora=Date.now();
 let partes=p?p.partes.map(x=>[...x]):[];
 if(M){const m=partes.find(x=>x[0]==='marca');m?m.splice(1,3,'pronto'):partes.unshift(['marca','pronto'])}
 monta({nome:p?p.nome:c.nome,partes,mats:mat.materiais||[]})}
function naoAbriu(){espera();$('entrar').classList.remove('abrindo');$('espera').innerHTML='<h1>Não abriu agora</h1><button class="bt on" type="button">Tentar de novo</button>';$('espera').querySelector('button').onclick=()=>location.reload()}

const botao=(t,h)=>h?`<a class="bt" href="${esc(h)}"${h[0]==='#'?'':' target="_blank" rel="noopener"'}>${esc(t)}</a>`:'';
function monta({nome,partes,mats}){
 const nomes=Object.fromEntries(FRENTES.map(f=>[f[0],f[1]])),zip=M&&`${M.slug}-marca-completa.zip`,pdf=M?.apresentacao?.arquivo;
 partes=partes.map(([k,e,t,h])=>k==='marca'&&M?[k,e,'Baixar a logo','#logo']:[k,e,t,h]);
 const arq=[...(MINHA?EXEMPLO.arquivos:[]),pdf&&U[pdf]&&['ic-pdf','Manual da marca','As regras de uso, em PDF.','pdf',pdf],M&&U[zip]&&['ic-marca','Marca completa','Todas as versões da logo num arquivo só.','zip',zip],...mats.map(m=>[/\.(png|jpe?g|webp|gif)$/i.test(m.path)?'ic-foto':'ic-pdf',m.titulo,[m.descricao,m.versao&&'versão '+String(m.versao).replace(/^v/i,'')].filter(Boolean).join(' · '),'mat',m.path])].filter(Boolean);
 $('painel').innerHTML=`<section class="casa tela"><div><button type="button" class="sai" data-sai>${MINHA?'Voltar':'Sair'}</button>
  <h1${nome.length>14||MINHA&&0?' class="longo"':''} tabindex="-1">${MINHA?'A minha, por dentro':`Oi, ${esc(nome)}`}</h1>
  <p class="ab">${MINHA?'É assim que a sua fica. Os arquivos aqui são os da minha marca.':partes.length?'É assim que o seu projeto está hoje.':'Ainda não tem nenhuma parte pronta para mostrar. Quando tiver, ela aparece aqui.'}</p>${partes.length?'':'<div class="acoes" style="margin-top:26px"><a class="bt on" href="https://wa.me/5584991150600">Falar comigo</a></div>'}</div>
  ${partes.length?`<ul class="partes">${partes.map(([k,e,t,h])=>`<li><img src="../img/ic-${k}.svg" alt="" width="200" height="200"><div><b>${nomes[k]}</b><span>${e==='pronto'?PRONTO[k]:'fazendo agora'}</span><i class="anda1${e==='pronto'?' foi':''}" aria-hidden="true"></i></div>${botao(t,h)}</li>`).join('')}</ul>`:'<img class="vz" src="../img/gs-fechado.svg" alt="" width="640" height="208">'}</section>`
  +(M?secLogo()+secCores()+secLetras():'')
  +(arq.length?secArquivos(arq):'');
 if(M)liga();
 document.querySelector('[data-sai]').onclick=sai;document.querySelectorAll('[data-arq]').forEach(b=>b.onclick=()=>baixa(b));
 $('entrar').hidden=true;$('painel').hidden=false;scrollTo(0,0);document.querySelector('.casa h1').focus({preventScroll:true});dispatchEvent(new Event('resize'))}

if(MINHA||sessionStorage.getItem(CHAVE)){espera();abre().catch(x=>{if(x.message!=='sessao')naoAbriu()})}
