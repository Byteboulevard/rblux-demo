// Lightweight 2D block-avatar preview. It samples classic-clothing atlas panels
// and intentionally does not pretend to dress the supplied FBX rigs.
(()=>{
 const $=s=>document.querySelector(s),host=$('#mappedPreview'),source=$('#artCanvas');
 if(!host||!source)return;
 const view=document.createElement('canvas'),ctx=view.getContext('2d');host.replaceChildren(view);
 let angle=0,drag=false,lastX=0;
 const regions={
  shirt:{torsoFront:[231,74,128,128],torsoBack:[427,74,128,128],armR:[217,355,64,128],armL:[307,355,64,128]},
  pants:{torsoFront:[231,74,128,128],torsoBack:[427,74,128,128],legR:[217,355,64,128],legL:[307,355,64,128]}
 };
 function fit(){const r=host.getBoundingClientRect();if(!r.width||!r.height)return;const d=Math.min(devicePixelRatio||1,2);view.width=Math.round(r.width*d);view.height=Math.round(r.height*d);view.style.width=r.width+'px';view.style.height=r.height+'px';draw()}
 function draw(){const w=view.width,h=view.height;if(!w||!h)return;ctx.clearRect(0,0,w,h);const g=ctx.createRadialGradient(w*.5,h*.35,2,w*.5,h*.55,Math.max(w,h)*.7);g.addColorStop(0,'#332c31');g.addColorStop(1,'#17161b');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);const s=Math.min(w/270,h/205),cx=w/2,cy=h*.51;ctx.save();ctx.translate(cx,cy);ctx.scale(s*Math.max(.45,Math.abs(Math.cos(angle))),s);const type=$('.type-tab.selected')?.dataset.type||'shirt',back=Math.cos(angle)<0,skin='#a99083',edge='#17171c';
  const rect=(x,y,ww,hh,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,ww,hh);ctx.strokeStyle=edge;ctx.lineWidth=2;ctx.strokeRect(x,y,ww,hh)};
  const patch=(key,x,y,ww,hh)=>{const r=regions[type][key];if(!r)return;ctx.save();ctx.beginPath();ctx.rect(x,y,ww,hh);ctx.clip();ctx.imageSmoothingEnabled=false;ctx.drawImage(source,...r,x,y,ww,hh);ctx.restore();ctx.strokeStyle=edge;ctx.lineWidth=2;ctx.strokeRect(x,y,ww,hh)};
  // Head, base body, arms and legs are a clear visual approximation only.
  rect(-20,-83,40,40,skin);ctx.fillStyle='#282126';ctx.fillRect(-20,-86,40,9);ctx.fillStyle='#38272a';ctx.fillRect(-11,-65,4,3);ctx.fillRect(7,-65,4,3);ctx.fillStyle='#68414a';ctx.fillRect(-5,-55,10,2);
  if(type==='shirt'){
   rect(-53,-36,22,76,skin);rect(31,-36,22,76,skin);rect(-30,-39,60,78,skin);patch(back?'torsoBack':'torsoFront',-30,-39,60,78);patch('armR',-53,-36,22,76);patch('armL',31,-36,22,76);
   rect(-27,39,25,76,skin);rect(2,39,25,76,skin);ctx.fillStyle='#232127';ctx.fillRect(-29,110,29,9);ctx.fillRect(0,110,29,9);
  } else {
   rect(-29,-39,58,78,skin);rect(-28,38,27,78,skin);rect(1,38,27,78,skin);patch(back?'torsoBack':'torsoFront',-29,-39,58,78);patch('legR',-28,38,27,78);patch('legL',1,38,27,78);ctx.fillStyle='#232127';ctx.fillRect(-30,110,30,9);ctx.fillRect(0,110,30,9);
  }
  // Gentle front-facing highlights, kept independent of export.
  ctx.globalAlpha=.16;ctx.fillStyle='#fff';ctx.fillRect(-29,-39,4,78);ctx.restore();
 }
 view.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;view.setPointerCapture(e.pointerId)});view.addEventListener('pointermove',e=>{if(drag){angle+=(e.clientX-lastX)*.018;lastX=e.clientX;draw()}});view.addEventListener('pointerup',()=>drag=false);view.addEventListener('pointercancel',()=>drag=false);
 $('#resetView')?.addEventListener('click',()=>{angle=0;draw()});
 window.updateMappedTexture=draw;document.querySelectorAll('.type-tab').forEach(b=>b.addEventListener('click',()=>setTimeout(draw,0)));new ResizeObserver(fit).observe(host);window.addEventListener('resize',fit);fit();
})();
