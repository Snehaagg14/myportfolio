
// Scroll reveal
const sections = document.querySelectorAll('section, header');
function revealSection() {
  const triggerBottom = window.innerHeight / 1.2;
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if(sectionTop < triggerBottom) section.classList.add('visible');
  });
}
window.addEventListener('scroll', revealSection);
window.addEventListener('load', revealSection);

// About Me toggle
const toggleBtn = document.getElementById("toggle-about");
const moreText = document.getElementById("about-more");
toggleBtn.addEventListener("click", () => {
  if(moreText.style.display === "none"){ 
    moreText.style.display = "block"; toggleBtn.textContent = "Show Less"; 
  } else { moreText.style.display = "none"; toggleBtn.textContent = "Read More"; }
});

// Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    tabPanes.forEach(p => p.classList.remove('active'));
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// Hero canvas lines
const heroCanvas = document.getElementById('heroCanvas');
const heroCtx = heroCanvas.getContext('2d');
heroCanvas.width = window.innerWidth;
heroCanvas.height = window.innerHeight/2;
let heroLines = [];
for(let i=0;i<50;i++){
  heroLines.push({x:Math.random()*heroCanvas.width, y:Math.random()*heroCanvas.height, l:Math.random()*100+50, xs:Math.random()*0.5-0.25, ys:Math.random()*0.5-0.25});
}
function animateLines(canvas, ctx, lines){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  lines.forEach(line=>{
    ctx.beginPath();
    ctx.moveTo(line.x,line.y);
    ctx.lineTo(line.x+line.l,line.y+line.l);
    ctx.stroke();
    line.x+=line.xs; line.y+=line.ys;
    if(line.x>canvas.width||line.x<-line.l) line.x=Math.random()*canvas.width;
    if(line.y>canvas.height||line.y<-line.l) line.y=Math.random()*canvas.height;
  });
  requestAnimationFrame(()=>animateLines(canvas,ctx,lines));
}
animateLines(heroCanvas, heroCtx, heroLines);

// Animated background for other sections
document.querySelectorAll('section').forEach(section => {
  const canvas = document.createElement('canvas');
  canvas.classList.add('section-bg');
  section.prepend(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = section.offsetWidth;
  canvas.height = section.offsetHeight;
  let lines = [];
  for(let i=0;i<30;i++){
    lines.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, l:Math.random()*80+30, xs:Math.random()*0.3-0.15, ys:Math.random()*0.3-0.15});
  }
  function animateSection(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    lines.forEach(line=>{
      ctx.beginPath();
      ctx.moveTo(line.x,line.y);
      ctx.lineTo(line.x+line.l,line.y+line.l);
      ctx.stroke();
      line.x+=line.xs; line.y+=line.ys;
      if(line.x>canvas.width||line.x<-line.l) line.x=Math.random()*canvas.width;
      if(line.y>canvas.height||line.y<-line.l) line.y=Math.random()*canvas.height;
    });
    requestAnimationFrame(animateSection);
  }
  animateSection();
  window.addEventListener('resize', ()=>{
    canvas.width = section.offsetWidth;
    canvas.height = section.offsetHeight;
  });
});
