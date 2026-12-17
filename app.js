const by=id=>document.getElementById(id)
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js')
let promptEvent
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;by('install').hidden=false})
by('install').onclick=()=>promptEvent.prompt()
async function stay(){try{await navigator.wakeLock.request('screen')}catch{}}
by('full').onclick=()=>{const root=document.documentElement
const full=root.requestFullscreen||root.webkitRequestFullscreen
if(full)full.call(root)
stay()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)stay()})
stay()
const code=by('code')
function clearSign(msg){code.hidden=true;by('message').textContent=msg}
let displayed=''
async function update(){
 if(!sessionStorage.screenKey){clearSign('Entrá en Equipo para activar el cartel');return}
 try{
 const data=await api('qr',{screen:sessionStorage.screenKey})
 if(!data.live){clearSign('Ingreso cerrado');return}
 if(displayed!==data.pass){await drawQR(code,new URL('./#'+data.pass,location.href).href);displayed=data.pass}
 code.hidden=false;by('message').textContent='Escaneá para ingresar'
 }catch{clearSign('Revisá la conexión o volvé a entrar en Equipo')}
}
update()
setInterval(update,25000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)update()})
