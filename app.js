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
