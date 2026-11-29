// ==UserScript==
// @name TikTok Filter Glass
// @namespace https://github.com/hpuglia/tiktok-keyword-automator
// @version 1.0.1
// @description Bulk keyword filtering with a glass interface
// @match https://www.tiktok.com/setting/keyword-filtering*
// @grant none
// @run-at document-idle
// @license MIT
// @updateURL https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/tiktok-filter-glass.user.js
// @downloadURL https://raw.githubusercontent.com/hpuglia/tiktok-keyword-automator/main/tiktok-filter-glass.user.js
// ==/UserScript==
(()=>{
'use strict';
const route='/setting/keyword-filtering',allowed=()=>[route,route+'/add-edit'].includes(location.pathname.replace(/\/+$/, ''));
if(!allowed()||document.getElementById('tkf-glass'))return;
const S={add:'[data-testid="add-keyword-button"]',input:'[data-testid="keyword-input"]',all:'[data-testid="scenes-header"] button',save:'[data-testid="save-keyword-button"]',list:'[data-testid="keyword-list-page"]',alert:'[data-testid="add-edit-page"] [data-testid="tux-web-text"]'};
const KEY='tkf-palavras-pendentes-v3',HISTORY='tkf-rejeitadas-v4',POS='tkf-posicao-v41';
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
let history=read(HISTORY,[]);if(!Array.isArray(history))history=[];
let running=false,busy=false,ok=0,bad=0,dup=0,streak=0;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const host=document.createElement('div');host.id='tkf-glass';host.style.cssText='position:fixed;top:70px;right:20px;width:340px;max-width:calc(100vw - 16px);z-index:2147483647';document.body.append(host);
const shadow=host.attachShadow({mode:'open'});
shadow.innerHTML='<style>*{box-sizing:border-box}.glass{font:13px -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:white;background:linear-gradient(145deg,rgba(80,88,112,.78),rgba(22,26,38,.84));backdrop-filter:blur(32px) saturate(190%);border:1px solid #ffffff40;border-radius:26px;box-shadow:0 20px 60px #0007,inset 0 1px 0 #ffffff40;overflow:hidden}header{display:flex;align-items:center;justify-content:space-between;padding:16px;cursor:grab;user-select:none;touch-action:none}h2{margin:4px 0 0;font-size:21px}.eyebrow{font-size:9px;letter-spacing:2px;color:#bdc9e2}.body{padding:0 14px 14px;max-height:calc(100vh - 90px);overflow:auto}button,input,textarea{font:inherit}button{border:0;border-radius:13px;background:#ffffff20;color:white;padding:11px;cursor:pointer}button:hover{filter:brightness(1.15)}button:disabled{opacity:.45;cursor:not-allowed}textarea{width:100%;height:140px;resize:vertical;border:1px solid #ffffff26;border-radius:17px;padding:12px;background:#0004;color:white;line-height:1.5}.settings,.actions,.small{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0}.settings{font-size:12px;color:#c1c8d8}input{width:50px;background:#ffffff20;color:white;border:0;border-radius:9px;padding:6px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.stat{text-align:center;background:#ffffff17;border:1px solid #ffffff14;border-radius:15px;padding:12px 3px}.number{font-size:26px;font-weight:700}.label{font-size:10px;color:#ccd3e0}.green{color:#63e69b}.red{color:#ff808b}.start{background:#0a84ff;flex:3}.stop{flex:1}progress{width:100%;height:6px;accent-color:#0a84ff}.status{margin:10px 0;font-weight:600;overflow-wrap:anywhere}.log{height:110px;overflow:auto;background:#0004;border-radius:13px;padding:10px;font:10px/1.6 monospace;color:#bbc6db;white-space:pre-wrap}details{margin-top:12px;padding:10px;border-radius:14px;background:#ffffff12}summary{cursor:pointer}.history{margin:10px 0;color:#ff9da5;overflow-wrap:anywhere;max-height:100px;overflow:auto}.small button{flex:1;font-size:10px}.min{border-radius:50%;width:32px;height:32px;padding:0;font-size:20px}</style><div class="glass"><header id="header"><div><div class="eyebrow">GLASS EDITION · 1.0.1</div><h2>Filtro TikTok</h2></div><button id="min" class="min" aria-label="Minimizar">−</button></header><div class="body" id="body"><textarea id="words" aria-label="Palavras-chave" placeholder="Palavras separadas por espaços ou vírgulas"></textarea><div class="settings"><span id="pending"></span><label>Intervalo <input id="delay" type="number" min="2" max="30" value="3"> s</label></div><div class="stats"><div class="stat"><div class="number green" id="ok">0</div><div class="label">Cadastradas</div></div><div class="stat"><div class="number red" id="bad">0</div><div class="label">Rejeitadas</div></div><div class="stat"><div class="number" id="dup">0</div><div class="label">Duplicadas</div></div></div><div class="actions"><button class="start" id="start">Iniciar cadastro</button><button class="stop" id="stop">Parar</button></div><progress id="progress" value="0" max="1"></progress><div class="status" id="status" role="status"></div><div class="log" id="log"></div><details><summary>Histórico de rejeições</summary><div class="history" id="history"></div><div class="small"><button id="clear">Limpar histórico</button><button id="copy">Copiar histórico</button></div></details></div></div>';
const $=id=>shadow.getElementById(id),box=$('words');
box.value=localStorage.getItem(KEY)??'fofoca, treta, exposed, polêmica, barraco, celebridades, dancinha, pegadinha, tigrinho, cassino, apostas, redpill, ostentação, bbb, fortunetiger';
const words=()=>[...new Set(box.value.split(/[\s,;]+/).map(x=>x.trim().toLowerCase()).filter(Boolean))];
function render(){localStorage.setItem(KEY,box.value);$('pending').textContent=words().length+' pendentes';$('ok').textContent=ok;$('bad').textContent=bad;$('dup').textContent=dup;$('history').textContent=history.join(', ')||'Nenhuma rejeição registrada.'}
function log(s){$('status').textContent=s;$('log').textContent+='['+new Date().toLocaleTimeString()+'] '+s+'\n';$('log').scrollTop=$('log').scrollHeight;console.log('[TikTok Glass]',s)}
box.addEventListener('input',render);
$('clear').onclick=()=>{history=[];localStorage.removeItem(HISTORY);render()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(history.join(', '));log('Histórico copiado.')}catch{log('Falha ao copiar.')}};
function position(x,y){host.style.right='auto';host.style.left=Math.max(0,Math.min(x,innerWidth-host.offsetWidth))+'px';host.style.top=Math.max(0,Math.min(y,innerHeight-host.offsetHeight))+'px'}
const stored=read(POS,null);if(stored&&Number.isFinite(stored.x)&&Number.isFinite(stored.y))position(stored.x,stored.y);
let drag=null;const header=$('header');
header.onpointerdown=e=>{if(e.target.closest('button'))return;const r=host.getBoundingClientRect();drag=[e.clientX-r.left,e.clientY-r.top];header.setPointerCapture(e.pointerId);e.preventDefault()};
header.onpointermove=e=>{if(drag)position(e.clientX-drag[0],e.clientY-drag[1])};
header.onpointerup=header.onpointercancel=header.onlostpointercapture=()=>{if(!drag)return;drag=null;const r=host.getBoundingClientRect();localStorage.setItem(POS,JSON.stringify({x:r.left,y:r.top}))};
const clamp=()=>{const r=host.getBoundingClientRect();position(r.left,r.top)};
window.addEventListener('resize',clamp);
$('min').onclick=()=>{const hidden=$('body').hidden;$('body').hidden=!hidden;$('body').style.display=hidden?'':'none';$('min').textContent=hidden?'−':'+';clamp()};
const visible=e=>!!(e&&e.isConnected&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
const find=s=>[...document.querySelectorAll(s)].find(visible);
const enabled=e=>visible(e)&&!e.disabled&&e.getAttribute('aria-disabled')!=='true';
const rejected=()=>[...document.querySelectorAll(S.alert)].some(e=>visible(e)&&/não foi possível adicionar esta palavra-chave|couldn.t add this keyword|could not add this keyword/i.test(e.textContent));
const exists=w=>{const l=find(S.list);return !!l&&[...l.querySelectorAll('*')].some(e=>!e.children.length&&visible(e)&&e.textContent.trim().toLowerCase()===w)};
function check(){if(!running)throw Error('Interrompido pelo usuário');if(!allowed())throw Error('URL não permitida')}
async function wait(fn,label,timeout=15000){const end=Date.now()+timeout;while(Date.now()<end){check();const r=fn();if(r)return r;await sleep(150)}throw Error('Tempo excedido: '+label)}
function fill(e,w){check();e.focus();const prev=e.value;Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,w);if(e._valueTracker)e._valueTracker.setValue(prev);e.dispatchEvent(new InputEvent('input',{bubbles:true,composed:true,inputType:w?'insertText':'deleteContentBackward',data:w||null}));e.dispatchEvent(new Event('change',{bubbles:true}))}
async function clearInput(){const e=find(S.input);if(e)fill(e,'');await wait(()=>!rejected()&&(!find(S.input)||find(S.input).value===''),'Limpar alerta anterior',5000)}
async function pause(){const end=Date.now()+1000*Math.max(2,Math.min(30,Number($('delay').value)||3));while(Date.now()<end){check();await sleep(100)}}
const outcome=fn=>rejected()?'rejected':fn();
const allSelected=e=>/limpar tudo|clear all|deselect all/i.test(e?.textContent||'');
$('stop').onclick=()=>{running=false;log('Interrupção solicitada.')};
$('start').onclick=async()=>{
if(busy)return;const queue=words();if(!queue.length){log('Nenhuma palavra pendente.');return}
running=busy=true;ok=bad=dup=streak=0;box.disabled=$('start').disabled=true;$('log').textContent='';$('progress').max=queue.length;$('progress').value=0;let done=0;render();
const advance=()=>{done++;box.value=queue.slice(done).join(',\n');$('progress').value=done;render()};
async function reject(w){bad++;streak++;if(!history.includes(w))history.push(w);localStorage.setItem(HISTORY,JSON.stringify(history));log('REJEITADA: '+w);advance();if(streak>=3&&done<queue.length)throw Error('Três rejeições consecutivas; possível limite temporário.');if(done<queue.length){await clearInput();await pause()}}
try{for(const w of queue){
check();log((done+1)+'/'+queue.length+': '+w);
if(w.length>200){bad++;log('Inválida: mais de 200 caracteres');advance();continue}
if(exists(w)){dup++;log('Já cadastrada: '+w);advance();continue}
if(!find(S.input)){const b=await wait(()=>{const e=find(S.add);return enabled(e)&&e},'Adicionar');check();b.click()}
await wait(()=>find(S.input),'Campo');
if(rejected()||find(S.input).value!=='')await clearInput();
const e=await wait(()=>{const x=find(S.input);return enabled(x)&&x},'Campo habilitado');fill(e,w);log('Digitando: '+w);await sleep(1500);
if(rejected()){await reject(w);continue}
if(find(S.input)?.value!==w)throw Error('TikTok não reconheceu: '+w);
const all=await wait(()=>outcome(()=>{const x=find(S.all);return enabled(x)&&x}),'Validação antes de salvar');
if(all==='rejected'){await reject(w);continue}
if(/selecionar tudo|select all/i.test(all.textContent)){check();all.click()}else if(!allSelected(all))throw Error('Botão de feeds desconhecido');
const selected=await wait(()=>outcome(()=>allSelected(find(S.all))),'Seleção dos feeds');
if(selected==='rejected'){await reject(w);continue}
const save=await wait(()=>outcome(()=>{const x=find(S.save);return enabled(x)&&x}),'Salvar');
if(save==='rejected'){await reject(w);continue}
if(find(S.input)?.value!==w)throw Error('Campo alterado antes de salvar');
check();log('Salvando: '+w);save.click();
const result=await wait(()=>outcome(()=>find(S.list)&&!find(S.input)&&'saved'),'Resposta do TikTok');
if(result==='rejected'){await reject(w);continue}
await wait(()=>exists(w),'Confirmação de cadastro: '+w);ok++;streak=0;advance();log('Cadastrada: '+w);if(done<queue.length)await pause()
}log('Finalizado: '+ok+' cadastradas, '+bad+' rejeitadas, '+dup+' duplicadas.')}
catch(e){log('PAUSADO: '+e.message)}
finally{running=busy=false;box.disabled=$('start').disabled=false;render()}
};
setInterval(()=>{host.style.display=allowed()?'':'none';if(!allowed())running=false},500);render();log('Glass Edition 1.0.1 carregado.');
})();
