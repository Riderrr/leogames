// The logo looks at the pointer or the scroll, and glances around when idle.
const pupil=document.querySelector('.pupil'),eye=document.querySelector('.eye'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(eye){
let last=0;
const put=(x,y)=>{pupil.style.transform=`translate(${x}px,${y}px)`};
const look=(x,y)=>{last=Date.now();const r=eye.getBoundingClientRect(),dx=x-r.left-r.width/2,dy=y-r.top-r.height/2,d=Math.hypot(dx,dy)||1,k=Math.min(22,d/8);put(dx/d*k,dy/d*k)};
put(13,-7);
if(!calm){
  for(const n of ['pointermove','pointerdown'])addEventListener(n,e=>look(e.clientX,e.clientY),{passive:true});
  addEventListener('scroll',()=>look(innerWidth/2,innerHeight*2),{passive:true});
  const spots=[[13,-7],[-20,2],[0,20],[19,6],[-12,-15]];let i=0;
  setInterval(()=>{if(Date.now()-last>2500)put(...spots[++i%spots.length])},1800);
}
}
const cubes=document.querySelector('.cubes');
if(cubes)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){cubes.classList.add('seen');o.disconnect()}},{threshold:.3}).observe(cubes);
document.querySelectorAll('.video').forEach(b=>b.addEventListener('click',()=>{
  const d=document.createElement('div');d.className='video';
  d.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0" title="${b.dataset.n} trailer" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  b.replaceWith(d)}));
