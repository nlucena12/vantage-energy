const menu=document.querySelector('#menu'), nav=document.querySelector('#links');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const bill=document.querySelector('#bill'),cut=document.querySelector('#cut');
if(bill){
  const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2,minimumFractionDigits:0});
  function estimate(){
    const saved=Number(bill.value)*cut.value/100;
    const valid=bill.value!==''&&bill.validity.valid;
    document.querySelector('#percent').textContent=cut.value+'%';
    document.querySelector('#annual').textContent=valid?money(saved*12):'—';
    document.querySelector('#monthly').textContent=valid?money(saved)+' per month':'Enter a bill between $0 and $99,999,999.';
  }
  bill.oninput=cut.oninput=estimate;
  estimate();
}
const filter=document.querySelector('.filter');
if(filter)filter.onclick=e=>{
  const button=e.target.closest('button');
  if(!button)return;
  filter.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===button));
  document.querySelectorAll('.cs').forEach(card=>card.hidden=button.dataset.f!=='all'&&card.dataset.type!==button.dataset.f);
};

// Scroll-driven dusk simulation. Window coordinates use the photograph's perspective.
async function initDusk(story){
  const hero=story.querySelector('.hero'), canvas=hero.querySelector('canvas');
  const ctx=canvas.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(!ctx)return;
  const photo=new Image();
  photo.src='/assets/office.webp';
  await photo.decode();
  const clock=hero.querySelector('.twilight'), time=clock.querySelector('span'), cue=clock.querySelector('.cue');
  const W=canvas.width,H=canvas.height;
  const layer=()=>{
    const c=document.createElement('canvas'); c.width=W;c.height=H;
    return c.getContext('2d');
  };
  const night=layer();
  night.drawImage(photo,0,0,W,H);
  // Cool glass reflections while retaining architectural details and mullions.
  const pixels=night.getImageData(0,0,W,H), rgb=pixels.data;
  for(let i=0;i<rgb.length;i+=4){
    const l=.28*rgb[i]+.5*rgb[i+1]+.22*rgb[i+2];
    rgb[i]=2+l*.084;
    rgb[i+1]=6+l*.215;
    rgb[i+2]=13+l*.345;
  }
  night.putImageData(pixels,0,0);
  night.scale(W/1200,H/510);
  night.save();
  night.clip(new Path2D('M0 0H1200V147L914 4 377 420V428L400 432V454L377 466V472L400 473V490L0 435Z'));
  const sky=night.createLinearGradient(0,0,0,485);
  sky.addColorStop(0,'#01091ed9');sky.addColorStop(.55,'#13245a8a');sky.addColorStop(1,'#80426b33');
  night.fillStyle=sky;night.fillRect(0,0,1200,510);
  let seed=48;
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  for(let i=0;i<490;i++){
    const x=rand()*1200,y=rand()*390;
    night.fillStyle='rgba(210,237,255,'+rand()*(1-y/410)+')';
    night.beginPath();night.arc(x,y,.24+.74*rand(),0,Math.PI*2);night.fill();
  }
  night.restore();
  // Each room has a separate switch time. Top floor switches first.
  const rooms=[];
  function facade(x0,x1,rows,edges){
    rows.forEach(([top,base,endTop,endBase],floor)=>{
      const at=(x,a,b)=>a+(b-a)*(x-x0)/(x1-x0);
      for(let j=1;j<edges.length;j++){
        const a=edges[j-1],b=edges[j];
        const path=new Path2D();
        path.moveTo(a,at(a,top,endTop));path.lineTo(b,at(b,top,endTop));
        path.lineTo(b,at(b,base,endBase));path.lineTo(a,at(a,base,endBase));path.closePath();
        rooms.push({path,off:.36+floor*.205+rand()*.19});
      }
    });
  }
  facade(402,920,[[429,451,106,182],[473,494,235,323],[511,523,364,480]],[402,513,586,651,693,739,784,824,853,884,920]);
  facade(920,1200,[[106,182,222,284],[235,323,324,388],[364,480,429,503]],[920,958,1004,1043,1093,1126,1156,1186,1200]);
  const clamp=x=>Math.max(0,Math.min(1,x));
  function draw(p){
    ctx.globalAlpha=1;
    if(p<.62)ctx.drawImage(photo,0,0,W,H);
    ctx.globalAlpha=clamp(p/.62);
    ctx.drawImage(night.canvas,0,0);
    if(p>0 && p<.99){
      ctx.save();ctx.scale(W/1200,H/510);
      for(const room of rooms){
        if(p>=room.off+.018)continue;
        ctx.save();ctx.clip(room.path);
        ctx.globalAlpha=clamp(p/.46)*clamp((room.off+.018-p)/.036);
        ctx.drawImage(photo,0,0,1200,510);
        ctx.globalCompositeOperation='screen';
        ctx.globalAlpha*=.23;
        ctx.fillStyle='#ffac50';ctx.fillRect(0,0,1200,510);
        ctx.restore();
      }
      ctx.restore();
    }
    const t=330+Math.round(p*360);
    time.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+' PM';
    cue.textContent=p>.98?'Back to sunset':p>.05?'Lights out':'Scroll to night';
    clock.setAttribute('aria-label',p>.98?'Back to sunset':'Play sunset');
    clock.style.setProperty('--fraction',p);
    clock.lastElementChild.style.transform=p>.98?'rotate(180deg)':'';
  }
  let start,distance,frame=0,previous=-1,play=0;
  function render(){
    frame=0;
    const p=clamp((scrollY-start)/distance);
    if(p!==previous){draw(p);previous=p}
  }
  function schedule(){if(!frame&&!reduced.matches)frame=requestAnimationFrame(render)}
  function layout(){
    story.classList.toggle('active',!reduced.matches);
    clock.hidden=reduced.matches;
    if(reduced.matches){cancelAnimationFrame(play);return}
    const hold=Math.min(document.querySelector('.top').offsetHeight,innerHeight-hero.offsetHeight-8);
    story.style.setProperty('--hold',hold+'px');
    start=story.getBoundingClientRect().top+scrollY-hold;
    distance=story.offsetHeight-story.querySelector('.pin').offsetHeight;
    render();
  }
  function stop(){cancelAnimationFrame(play);play=0}
  clock.addEventListener('click',()=>{
    if(play){stop();if(previous<.98)return}
    const from=scrollY, target=previous>.98?0:start+distance;
    const t0=performance.now(),duration=target?2900:1200;
    function tick(t){
      const v=clamp((t-t0)/duration);
      window.scrollTo({top:from+(target-from)*v*v*(3-2*v),behavior:'instant'});
      if(v<1)play=requestAnimationFrame(tick);else play=0;
    }
    play=requestAnimationFrame(tick);
  });
  for(const e of ['wheel','touchstart','keydown'])addEventListener(e,stop,{passive:true});
  addEventListener('scroll',schedule,{passive:true});
  new ResizeObserver(layout).observe(hero);
  addEventListener('resize',layout);
  reduced.addEventListener('change',layout);
  layout();
}
const story=document.querySelector('.story');
if(story)initDusk(story).catch(()=>story.classList.remove('active'));

// Show the same part of the building in the model and the service list.
document.querySelectorAll('.tour').forEach(tour=>{
  const pins=[...tour.querySelectorAll('.mini button')];
  const rows=[...tour.querySelectorAll('details')];
  const select=index=>{
    rows.forEach((row,i)=>{
      row.open=i===index;
      pins[i].setAttribute('aria-pressed',String(row.open));
    });
  };
  rows.forEach((row,i)=>{
    row.querySelector('summary').addEventListener('click',event=>{
      event.preventDefault();
      select(row.open ? -1 : i);
    });
    pins[i].addEventListener('click',()=>{
      select(i);
      if(row.getBoundingClientRect().bottom>innerHeight && matchMedia('(max-width: 820px)').matches)
        row.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
  });
  tour.classList.add('ready');
});
document.querySelectorAll('.tour').forEach(tour=>{
 const pins=[...tour.querySelectorAll('.mini button')];
 function caption(){
   const idx=pins.findIndex(p=>p.getAttribute('aria-pressed')==='true');
   tour.querySelector('.figure-n').textContent=idx<0?'01 – 04':'0'+(idx+1)+' / 04';
   tour.querySelector('.figure-name').textContent=idx<0?'Select a building system':tour.querySelectorAll('summary')[idx].textContent.slice(2);
 }
 tour.addEventListener('click',caption);
});

// Preserve direct links from the building cutaway, including links in the offline preview.
const directory=document.querySelector('.directory');
if(directory){
  const links=[...directory.querySelectorAll('.system-menu a')];
  const groups=[...directory.querySelectorAll('.system')];
  const select=directory.querySelector('select');
  const preview=location.protocol==='about:'&&window!==parent;
  function showService(hash,move){
    const key=hash==='#controls'?'hvac':hash.slice(1);
    const active=groups.find(group=>group.id===key)||groups[0];
    groups.forEach((group,i)=>{
      group.hidden=group!==active;
      if(!group.hidden)links[i].setAttribute('aria-current','true');
      else links[i].removeAttribute('aria-current');
    });
    select.value=active.id;
    if(move&&key&&groups.some(group=>group.id===key)){
      directory.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function choose(id){
    if(!preview&&location.hash!=='#'+id)history.pushState(null,'','#'+id);
    showService('#'+id,true);
  }
  links.forEach(link=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    event.stopPropagation();
    choose(link.hash.slice(1));
  }));
  select.onchange=()=>choose(select.value);
  const initial=preview?parent.location.hash.split('#')[2]:location.hash.slice(1);
  showService('#'+(initial||''),!!initial);
  directory.classList.add('enhanced');
  addEventListener('hashchange',()=>showService(location.hash,true));
}
const stages=[...document.querySelectorAll('.stages details')];
const illustrations=document.querySelectorAll('.stage-art img');
stages.forEach((stage,i)=>stage.addEventListener('toggle',()=>{
  if(stage.open)illustrations.forEach((img,j)=>img.hidden=i!==j);
}));
