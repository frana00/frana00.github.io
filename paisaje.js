const fondo = document.querySelector('.paisaje')
const pausa = document.querySelector('#pausa')
const reducido = matchMedia('(prefers-reduced-motion: reduce)')
const capas = []
const tema = document.body.className
const paletas = {
  inicio: [
    ['#766d70','#515762','#384655','#243946','#152e39','#0b222b'],
    ['#cc9681','#a7867d','#7c7170','#515560','#32434b','#0b222b']
  ],
  datos: [
    ['#405879','#2c4766','#203b58','#182f4a','#11263e','#09192c'],
    ['#7894b2','#637b99','#4a6686','#324e6e','#263e57','#09192c']
  ],
  desarrollo: [
    ['#667c75','#475f5e','#35524d','#23453f','#153633','#0d2625'],
    ['#ddc495','#abb299','#829c8d','#638279','#395956','#0d2625']
  ]
}
let quieto = reducido.matches, visible = true, frame, ancho, alto
let objetivoX=0, objetivoY=0, x=0, y=0, tiempo=0, ultimo=0
const puntos = document.querySelectorAll('.serie button')
for(const punto of puntos){
  function elegir(){
    puntos.forEach(p=>p.setAttribute('aria-pressed',p===punto))
    document.querySelector('output').value=punto.dataset.mes+' — '+punto.textContent+' días'
  }
  for(const e of ['pointerenter','focus','click']) punto.addEventListener(e,elegir)
}

function pintar(){
  ancho=fondo.clientWidth
  alto=fondo.clientHeight
  const movil=ancho<=740
  const escala=Math.min(2,devicePixelRatio,2200/ancho)
  const w=Math.round(ancho*escala), h=Math.round(alto*escala)
  let seed=1729
  function azar(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  function capa(){
    const c=document.createElement('canvas')
    c.width=w;c.height=h
    capas.push(c)
    return c.getContext('2d')
  }
  capas.length=0
  const cielo=capa()
  for(let i=0;i<w*h/1250;i++){
    const a=azar()*w,b=azar()*h*.58
    cielo.fillStyle='rgba(248,244,227,'+azar()*.65+')'
    cielo.beginPath();cielo.arc(a,b,azar()*escala*.8,0,7);cielo.fill()
  }
  if(tema==='inicio'){
    const r=Math.min(w*.043,h*.085), cx=w*.764, cy=h*(movil?.75:.432)
    const luz=cielo.createRadialGradient(cx,cy,r,cx,cy,r*4.5)
    luz.addColorStop(0,'#ffe1a961')
    luz.addColorStop(1,'#ffe1a900')
    cielo.fillStyle=luz
    cielo.fillRect(cx-r*5,cy-r*5,r*10,r*10)
    cielo.fillStyle='#ffdfb2'
    cielo.beginPath()
    cielo.arc(cx,cy,r,0,Math.PI*2)
    cielo.fill()
  }
  // Cada perfil parte de una silueta y se subdivide en crestas cada vez más pequeñas.
  const perfiles=[
    [64,61,56,59,53,58,52,61,53,56,51,57,48,56,58,53,51,54,47,50,48],
    [56,59,61,57,61,64,57,55,60,58,62,55,61,64,58,62,58,61,55,57,54],
    [67,61,56,51,57,61,62,65,68,65,64,70,68,63,67,69,66,63,61,57,62],
    [55,58,63,65,69,70,72,75,71,72,77,75,78,74,73,71,67,70,66,67,70],
    [61,67,68,73,78,81,80,83,86,85,83,80,82,84,79,77,76,73,70,69,66],
    [74,75,78,82,81,84,86,88,85,90,91,89,86,88,87,85,82,84,79,76,72]
  ]
  const [colores,bruma]=paletas[tema]
  perfiles.forEach((linea,k)=>{
    const g=capa()
    const base=movil?.57:0
    const unidad=h*(1-base)/100
    const offset=h*base
    const alturas=new Float32Array(w+1)
    function relieve(a,b,ya,yb,amplitud){
      if(b-a<2){alturas[a]=ya;return}
      const m=(a+b)>>1,medio=(ya+yb)/2+(azar()-.5)*amplitud
      relieve(a,m,ya,medio,amplitud*.64)
      relieve(m,b,medio,yb,amplitud*.64)
    }
    for(let i=0;i<20;i++)relieve(Math.floor(w*i/20),Math.floor(w*(i+1)/20),offset+linea[i]*unidad,offset+linea[i+1]*unidad,(k<3?5:2.4)*unidad)
    const grad=g.createLinearGradient(0,offset+(50+5*k)*unidad,0,offset+(68+6*k)*unidad)
    grad.addColorStop(0,colores[k]);grad.addColorStop(1,bruma[k])
    g.fillStyle=grad
    g.beginPath();g.moveTo(0,h)
    for(let i=0;i<w;i++)g.lineTo(i,alturas[i])
    g.lineTo(w,h);g.fill()
    if(k<4){
      // Estrías de luz y sombra siguiendo los flancos de cada cumbre.
      for(let i=3;i<w-3;i++){
        const lado=alturas[i+3]-alturas[i-3]
        const largo=(.8+azar()*1.7)*unidad*(1+Math.min(3,Math.abs(lado)*.26))
        g.strokeStyle=lado>0?(tema==='datos'?'#c9e2ff':'#ffd0a6'):'#122638'
        g.globalAlpha=(.03+azar()*.17)*(1-k*.16)
        g.beginPath();g.moveTo(i,alturas[i]+1)
        g.lineTo(i+largo*(.18+lado*.012),alturas[i]+largo);g.stroke()
      }
      g.globalAlpha=1
    }
    if(k===4){
      for(let i=0;i<1800;i++){
        const a=Math.floor(azar()*w),b=alturas[a]+azar()*unidad*8
        if(b<offset+unidad*80 || azar()<.42+.28*Math.cos(a*.039))continue
        g.fillStyle='rgba(255,201,127,'+(.1+.76*azar())+')'
        g.fillRect(a,b,azar()*escala*1.8,escala*.7)
      }
    }
  })
  const papel=capa()
  const tinta=papel.createImageData(w,h)
  for(let i=0;i<tinta.data.length;i+=4){
    const valor=azar()>.5?255:0
    tinta.data[i]=tinta.data[i+1]=tinta.data[i+2]=valor
    tinta.data[i+3]=azar()*15
  }
  papel.putImageData(tinta,0,0)
  fondo.replaceChildren(...capas)
  actualizar()
}
function actualizar(){
  cancelAnimationFrame(frame)
  const scroll=Math.min(1,Math.max(0,scrollY/alto))
  x+=(objetivoX-x)*.055
  y+=(objetivoY-y)*.055
  capas.slice(0,-1).forEach((c,i)=>{
    const dx=(x*1.3+Math.sin(tiempo*.00032+i*.45)*1.13)*i
    const dy=y*i*.62+scroll*(6-i)*alto*.005
    c.style.transform=quieto?'none':`translate3d(${dx}px,${dy}px,0)`
  })
  if(!quieto && visible)frame=requestAnimationFrame(andar)
}
function andar(ahora){
  tiempo+=Math.min(48,ahora-ultimo);ultimo=ahora
  actualizar()
}
function estado(){
  pausa.innerHTML=quieto?'<span>▷</span> Activar movimiento':'<span>Ⅱ</span> Pausar movimiento'
  pausa.setAttribute('aria-label',pausa.textContent.slice(1).trim())
  pausa.removeAttribute('aria-pressed')
  actualizar()
}
document.querySelector('.cielo').addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return
  objetivoX=(e.clientX/ancho-.5)*2
  objetivoY=(e.clientY/alto-.5)*2
})
pausa.onclick=()=>{quieto=!quieto;estado()}
reducido.onchange=()=>{quieto=reducido.matches;estado()}
new IntersectionObserver(([entrada])=>{visible=entrada.isIntersecting;actualizar()}).observe(fondo)
let demora
new ResizeObserver(()=>{
  if(ancho!==fondo.clientWidth||alto!==fondo.clientHeight){
    clearTimeout(demora);demora=setTimeout(pintar,100)
  }
}).observe(fondo)
pintar()
estado()
