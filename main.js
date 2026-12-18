'use strict';
const $=id=>document.getElementById(id);
let timer;
function notice(message){
 $('notice').textContent=message;
 $('notice').hidden=false;
 clearTimeout(timer);
 timer=setTimeout(()=>$('notice').hidden=true,2700);
}
function setTab(phone){
 $('first').setAttribute('aria-pressed',String(!phone));
 $('has').setAttribute('aria-pressed',String(phone));
 $('fresh').hidden=phone;
 $('phone').hidden=!phone;
}
$('first').onclick=()=>setTab(false);
$('has').onclick=()=>setTab(true);
function route(){
 if(location.hash==='#phone'){setTab(true);$('app').scrollIntoView();}
 if(location.hash==='#pair')$('pair').open=true;
}
$('pairlink').onclick=()=>{$('pair').open=true};
window.addEventListener('hashchange',route);
route();
async function copy(value){
 try{await navigator.clipboard.writeText(value);notice('已复制到剪贴板');}
 catch(e){window.prompt('长按复制',value);}
}
document.querySelectorAll('[data-copy]').forEach(el=>el.onclick=()=>copy(el.dataset.copy));
$('share').onclick=async()=>{
 const url=$('copy').dataset.copy;
 if(navigator.share){
   try{await navigator.share({title:'定点助手 · iPhone 下载与配对',url});return;}
   catch(e){if(e.name==='AbortError')return;}
 }
 await copy(url);
};
[['pc','pcTip'],['alt','phoneTip'],['ss','phoneTip'],['installVPN','vpnTip']].forEach(([id,tip])=>{
  $(id).addEventListener('click',()=>$(tip).hidden=false);
});
function chooseSigner(canInstall){
 $('onlyvpn').setAttribute('aria-pressed',String(!canInstall));
 $('ready').setAttribute('aria-pressed',String(canInstall));
 $('intro').hidden=canInstall;
 $('handoff').hidden=!canInstall;
}
$('onlyvpn').onclick=()=>chooseSigner(false);
$('ready').onclick=()=>chooseSigner(true);
$('guide').onclick=()=>setTab(false);
$('betaInstall').onclick=()=>{$('btip').hidden=false;};
function showBeta(){
 if(location.hash==='#sidestore'){
   chooseSigner(true); $('beta').scrollIntoView();
 }
 if(location.hash==='#renew')$('renew').open=true;
}
window.addEventListener('hashchange',showBeta);
showBeta();
