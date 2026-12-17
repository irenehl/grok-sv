(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
if(reduced.matches)return
const svg=(name,parent,attrs={})=>{
 const node=document.createElementNS('http://www.w3.org/2000/svg',name)
 for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v)
 parent.append(node)
 return node
}
const cast=[...document.querySelectorAll('.art .bot')].map((root,i)=>{
 const pose=svg('g',root)
 for(const child of [...root.children])if(child!==pose)pose.append(child)
 const face=svg('g',pose)
 const eyes=[...pose.querySelectorAll('.eye')].map(el=>{
  const x=+(el.getAttribute('cx')||+el.getAttribute('x')+el.getAttribute('width')/2)
  const y=+(el.getAttribute('cy')||+el.getAttribute('y')+el.getAttribute('height')/2)
  const w=+(el.getAttribute('width')||2*el.getAttribute('rx')||2*el.getAttribute('r'))
  const h=+(el.getAttribute('height')||2*el.getAttribute('ry')||2*el.getAttribute('r'))
  el.remove()
  const arc=svg('path',face,{fill:'none',stroke:'black','stroke-linecap':'round'})
  return {x,y,w,h,arc}
 })
 const size=[145,54,32,85,61,145][i]
 const stars=[0,1,2].map(()=>svg('path',pose,{fill:['#ffeb76','#fff','#ffeb76'][i%3],d:'M0 -1 Q.1 -.1 .8 0 Q.1 .1 0 1 Q-.1 .1 -.8 0 Q-.1 -.1 0 -1'}))
 return {pose,face,eyes,size,stars}
})
let cursor=null,entry=-100,result=-100,success=false,prev=-1
const clock=()=>performance.now()/1000
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const pulse=(t,a,b,r=.25)=>smooth((t-a)/r)*smooth((b-t)/r)
document.addEventListener('pointermove',e=>{cursor={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1,t:clock()}})
document.addEventListener('input',()=>{entry=clock()})
new MutationObserver(()=>{result=clock();success=document.body.dataset.result==='ok'}).observe(document.body,{attributes:true,attributeFilter:['data-result']})
function render(ms){
 if(reduced.matches)return
 requestAnimationFrame(render)
 const t=ms/1000
 if(t-prev<.032)return
 prev=t
 const scene=t%17
 const typing=pulse(t-entry,0,1.45,.14)
 const elapsed=t-result
 cast.forEach(({pose,face,eyes,size:s,stars},i)=>{
 const left=i<3,dir=left?1:-1
 // The little square crosses the gap, the triangle turns, then the cloud responds.
 const peek=pulse(scene,.3,4.9,.85),turn=pulse(scene,2.2,5.6,.34)
 const cloud=pulse(scene,5,9.3,.8),roll=pulse(scene,8.3,11.5,.7)
 const green=pulse(scene,10.8,15.8,.95),listen=pulse(scene,12.3,16.6,.63)
 const win=pulse(elapsed-i*.075,0,2.7,.33)*(success?1:0)
 const rest=Math.sin(t*1.5+i*1.9)
 let x=0,y=0,angle=0,squash=.014*rest,joy=win,wink=0
 switch(i){
 case 0:x=45*listen-17;y=30-72*listen;angle=16*listen;joy+=pulse(scene,14,16);break
 case 1:angle=-23*turn+11*listen;x=-13*turn;y=12*turn;wink=pulse(scene,3.45,4.1,.1);break
 case 2:x=37*peek;y=10*peek;angle=90*smooth((scene-.42)/.75)-90*smooth((scene-4.05)/.72);squash+=.17*pulse(scene,.21,.68,.2);break
 case 3:x=-42*cloud+14;y=19*Math.sin(t*.85)+14*cloud;angle=-15*cloud;joy+=pulse(scene,6.4,8.1);break
 case 4:angle=26*roll-10*cloud;x=22*roll;y=-29*roll;squash+=.14*pulse(scene,8.15,8.72);wink=pulse(scene,9.6,10.1,.12);break
 case 5:x=25-38*green;y=27-57*green;angle=-12*green;joy+=pulse(scene,11.8,14.3);break
 }
 joy=clamp(joy)
 angle+=dir*(rest*2+typing*9+win*8)
 pose.setAttribute('transform',`translate(${x} ${y-s*.12*win}) rotate(${angle}) scale(${1+squash} ${1-squash})`)
 let dx=dir*.7,dy=.15
 if(i===1){dx-=1.6*turn;dy+=.7*turn}
 if(i===0||i===5)dy-=.85*pulse(scene,1,6)
 if(i===3)dy+=.72*roll
 if(i===4)dy-=1.1*cloud
 if(cursor&&t-cursor.t<1.6){dx=(cursor.x+dir)*.5;dy=cursor.y}
 if(typing){dy=.72;dx=dir*(.45+.45*typing)}
 face.setAttribute('transform',`translate(${s*.145*dx} ${s*.125*dy})`)
 const phase=(t+i*1.33)%(4.6+i*.37)
 const blink=pulse(phase,.3,.52,.10)+(i%2?pulse(phase,.65,.84,.09):0)
 eyes.forEach(({x,y,w,h,arc},j)=>{
 const shut=clamp(blink+(j===1?wink:0))
 const round=Math.max(shut,joy)
 const width=w*(1-.48*round)
 const height=(h-w)*.5*(1-round)
 const side=w*.69*round
 const bend=w*1.1*joy*(1-shut)
 arc.setAttribute('stroke-width',width)
 arc.setAttribute('d',`M${x-side} ${y-height} Q${x} ${y-bend} ${x+side} ${y+height}`)
 })
 const burst=success?elapsed-i*.08:scene-[14,3.45,1.2,6.4,9.6,11.8][i]
 stars.forEach((star,j)=>{
 const f=clamp((burst-j*.12)/.87)
 const a=-1.54+dir*(j*.61+.13)
 const r=s*(1.06+.56*f)
 star.setAttribute('transform',`translate(${r*Math.cos(a)} ${r*Math.sin(a)}) rotate(${80*f}) scale(${Math.sin(f*Math.PI)*s*.16})`)
 })
 })
}
requestAnimationFrame(render)
})()
