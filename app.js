const photos=["IMG-20260213-WA0006.jpg", "IMG-20260303-WA0009.jpg", "IMG-20260305-WA0002.jpg", "IMG-20260305-WA0004.jpg", "IMG-20260318-WA0009.jpg", "IMG-20260318-WA0010.jpg", "IMG-20260318-WA0011.jpg", "IMG-20260318-WA0013.jpg", "IMG-20260318-WA0014.jpg", "IMG-20260417-WA0002.jpg", "IMG-20260513-WA0028.jpeg", "IMG-20260514-WA0033.jpg", "IMG-20260518-WA0000.jpg", "IMG-20260529-WA0003.jpeg", "IMG-20260605-WA0000.jpeg", "IMG-20260605-WA0006.jpeg", "IMG-20260605-WA0008.jpeg", "IMG-20260605-WA0010.jpeg", "IMG-20260605-WA0012.jpeg", "IMG-20260605-WA0014.jpeg", "IMG-20260605-WA0016.jpeg", "IMG-20260605-WA0018.jpeg", "IMG-20260605-WA0019.jpeg", "IMG-20260605-WA0020.jpeg", "IMG-20260605-WA0021.jpeg", "IMG-20260605-WA0026.jpeg", "IMG-20260612-WA0012.jpeg", "IMG-20260612-WA0014.jpeg", "IMG-20260916-WA0001.jpg", "IMG-20261103-WA0002.jpg", "IMG-20261103-WA0003.jpg", "IMG-20261103-WA0008.jpg", "IMG-20261117-WA0001.jpg", "IMG-20261118-WA0008.jpg", "IMG-20261119-WA0009.jpeg", "IMG_20260512_081057.jpg", "IMG_20260512_081103.jpg", "IMG_20260512_081220.jpg", "IMG_20260512_134431.jpg", "IMG_20260605_140604.jpg", "IMG_20260605_140640.jpg", "IMG_20260605_140644.jpg", "IMG_20260605_142039.jpg", "IMG_20260605_142046.jpg", "IMG_20260605_142337.jpg"];
const gallery=document.getElementById('gallery');let shown=0;const batch=16;
function addPhotos(){
 const end=Math.min(shown+batch,photos.length);
 for(let i=shown;i<end;i++){
  const name=photos[i],b=document.createElement('button');b.className='gallery-item';b.type='button';
  const im=document.createElement('img');im.src='media/'+name;im.loading='lazy';im.alt='Fotografía original de SAJOMA '+(i+1);
  b.appendChild(im);b.addEventListener('click',()=>openLightbox('media/'+name,'Registro fotográfico original · '+name));gallery.appendChild(b);
 }
 shown=end;document.getElementById('loadMore').style.display=shown>=photos.length?'none':'block';
}
addPhotos();document.getElementById('loadMore').addEventListener('click',addPhotos);
const lightbox=document.getElementById('lightbox');
function openLightbox(src,caption){document.getElementById('lightboxImg').src=src;document.getElementById('lightboxCaption').textContent=caption;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false')}
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true')}
document.getElementById('closeLightbox').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const progress=document.getElementById('progressBar');window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'},{passive:true});
const menu=document.querySelector('.menu');menu.addEventListener('click',()=>{const links=document.querySelector('.navlinks');const open=links.style.display==='flex';links.style.display=open?'none':'flex';links.style.position=open?'':'absolute';links.style.top=open?'':'64px';links.style.left='0';links.style.right='0';links.style.padding='22px';links.style.background='#071b2b';links.style.flexDirection='column';});
const canvas=document.getElementById('opticalCanvas'),ctx=canvas.getContext('2d'),range=document.getElementById('particleRange'),value=document.getElementById('particleValue');
let W=0,H=0,particles=[],tick=0;
function resizeCanvas(){const dpr=Math.min(devicePixelRatio||1,2),r=canvas.getBoundingClientRect();W=r.width;H=r.height;canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);particles=Array.from({length:130},()=>({x:.23+Math.random()*.48,y:.18+Math.random()*.64,r:1+Math.random()*2.1,p:Math.random()*6.28}))}
function draw(){if(!W)resizeCanvas();tick+=.012;ctx.clearRect(0,0,W,H);
 const cx=W*.49,cy=H*.5,scale=range.value/2;
 // sample chamber
 ctx.fillStyle='rgba(22,72,87,.22)';ctx.strokeStyle='rgba(116,177,181,.55)';ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(W*.22,H*.17,W*.55,H*.66,15);ctx.fill();ctx.stroke();
 // incident beam and transmitted ray
 ctx.strokeStyle='#f5cf73';ctx.lineWidth=3;ctx.shadowColor='#f5cf73';ctx.shadowBlur=10;ctx.beginPath();ctx.moveTo(W*.04,cy);ctx.lineTo(W*.94,cy);ctx.stroke();ctx.shadowBlur=0;
 // 90-degree detector
 ctx.fillStyle='#ff916f';ctx.fillRect(cx-7,H*.035,14,12);ctx.strokeStyle='#ff916f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx, H*.07);ctx.lineTo(cx,cy);ctx.stroke();
 // particles and scatter lines
 particles.forEach((p,i)=>{const x=p.x*W+Math.sin(tick+p.p)*2,y=p.y*H+Math.cos(tick*.8+p.p)*2;ctx.beginPath();ctx.fillStyle='rgba(189,224,218,'+(.35+.45*scale)+')';ctx.arc(x,y,p.r*(.8+scale*.35),0,Math.PI*2);ctx.fill();
 if(i%Math.max(2,Math.round(7/scale))===0){ctx.strokeStyle='rgba(72,211,196,'+(.14+.16*scale)+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);const a=(i%2?-.8:.8);ctx.lineTo(x+Math.cos(a)*34*scale,y+Math.sin(a)*34*scale);ctx.stroke()}
 });
 ctx.fillStyle='#9bb8bd';ctx.font='10px DM Mono';ctx.fillText('FUENTE IR',W*.025,cy-13);ctx.fillText('TRANSMISIÓN 180°',W*.73,cy-13);ctx.fillText('DETECCIÓN 90°',cx+13,H*.075);
 ctx.fillStyle='#f5cf73';ctx.beginPath();ctx.arc(W*.06,cy,4,0,Math.PI*2);ctx.fill();ctx.fillStyle='#ff916f';ctx.beginPath();ctx.arc(cx,H*.12,4,0,Math.PI*2);ctx.fill();
 requestAnimationFrame(draw);
}
range.addEventListener('input',()=>{value.textContent=['','Menor','Media','Mayor'][range.value]});window.addEventListener('resize',resizeCanvas);resizeCanvas();draw();
