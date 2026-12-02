import * as THREE from 'three';

// Independent classic-avatar preview: each cube face samples its own official atlas rectangle.
// This deliberately does not bind clothing to the supplied FBX meshes or their unrelated UVs.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const source=$('#artCanvas'), host=$('#mappedPreview'), W=585, H=559;
const atlas={
 torso:{front:[231,74,128,128],back:[427,74,128,128],right:[165,74,64,128],left:[361,74,64,128],up:[231,8,128,64],down:[231,204,128,64]},
 rightArm:{front:[217,355,64,128],back:[83,355,64,128],right:[147,355,64,128],left:[19,355,64,128],up:[217,289,64,64],down:[217,483,64,64]},
 leftArm:{front:[307,355,64,128],back:[435,355,64,128],right:[505,355,64,128],left:[371,355,64,128],up:[505,289,64,64],down:[307,483,64,64]},
 rightLeg:{front:[217,355,64,128],back:[83,355,64,128],right:[147,355,64,128],left:[19,355,64,128],up:[217,289,64,64],down:[217,483,64,64]},
 leftLeg:{front:[307,355,64,128],back:[435,355,64,128],right:[505,355,64,128],left:[371,355,64,128],up:[505,289,64,64],down:[307,483,64,64]}
};
const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(32,1,.1,100);
camera.position.set(0,.18,6.6);camera.lookAt(0,0,0);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe8e0e7,0x34242a,2.1));
const key=new THREE.DirectionalLight(0xffe5dd,2.6);key.position.set(3,5,5);scene.add(key);
const rim=new THREE.DirectionalLight(0xff3045,1.5);rim.position.set(-4,2,-4);scene.add(rim);
const floor=new THREE.GridHelper(8,20,0x55424a,0x302a31);floor.position.y=-1.55;floor.material.transparent=true;floor.material.opacity=.28;scene.add(floor);
const texture=new THREE.CanvasTexture(source);texture.colorSpace=THREE.SRGBColorSpace;texture.magFilter=THREE.NearestFilter;texture.minFilter=THREE.NearestFilter;texture.generateMipmaps=false;
function cube(w,h,d,regions){
 const p=[],uv=[],ix=[];
 const faces=[
  ['front',[-w/2,-h/2,d/2],[w/2,-h/2,d/2],[-w/2,h/2,d/2],[w/2,h/2,d/2]],
  ['back',[w/2,-h/2,-d/2],[-w/2,-h/2,-d/2],[w/2,h/2,-d/2],[-w/2,h/2,-d/2]],
  ['left',[w/2,-h/2,d/2],[w/2,-h/2,-d/2],[w/2,h/2,d/2],[w/2,h/2,-d/2]],
  ['right',[-w/2,-h/2,-d/2],[-w/2,-h/2,d/2],[-w/2,h/2,-d/2],[-w/2,h/2,d/2]],
  ['up',[w/2,h/2,d/2],[-w/2,h/2,d/2],[w/2,h/2,-d/2],[-w/2,h/2,-d/2]],
  ['down',[-w/2,-h/2,d/2],[w/2,-h/2,d/2],[-w/2,-h/2,-d/2],[w/2,-h/2,-d/2]]
 ];
 for(const [side,a,b,c,e] of faces){const [x,y,rw,rh]=regions[side],u0=x/W,u1=(x+rw)/W,vTop=1-y/H,vBottom=1-(y+rh)/H,n=p.length/3;for(const v of [a,b,c,e])p.push(...v);uv.push(u0,vBottom,u1,vBottom,u0,vTop,u1,vTop);ix.push(n,n+1,n+2,n+2,n+1,n+3);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;
}
const skinMat=new THREE.MeshStandardMaterial({color:0x9e8d86,roughness:.85});
const clothMat=new THREE.MeshStandardMaterial({map:texture,transparent:true,alphaTest:.01,roughness:.82,side:THREE.DoubleSide});
function addSolid(group,w,h,d,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),skinMat);m.position.set(x,y,z);m.userData.skin=true;group.add(m);return m;}
function addCloth(group,w,h,d,x,y,z,regions){const m=new THREE.Mesh(cube(w,h,d,regions),clothMat);m.position.set(x,y,z);m.userData.cloth=true;group.add(m);return m;}
const avatar=new THREE.Group();scene.add(avatar);const head=addSolid(avatar,.43,.43,.43,0,1.21,0);head.userData.head=true;
function updateOutfit(){const type=$('.type-tab.selected')?.dataset.type||'shirt';if(avatar.userData.type===type)return;avatar.userData.type=type;
 for(const m of [...avatar.children])if(m.userData.cloth||(m.userData.skin&&!m.userData.head)){avatar.remove(m);m.geometry.dispose();}
 if(type==='pants'){
  addSolid(avatar,.96,.96,.50,0,.43,0);addSolid(avatar,.42,1.12,.46,-.25,-.63,0);addSolid(avatar,.42,1.12,.46,.25,-.63,0);
  addCloth(avatar,.985,.985,.525,0,.43,0,atlas.torso);addCloth(avatar,.445,1.145,.485,-.25,-.63,0,atlas.rightLeg);addCloth(avatar,.445,1.145,.485,.25,-.63,0,atlas.leftLeg);
 }else{
  addSolid(avatar,.96,.96,.50,0,.43,0);addSolid(avatar,.34,1.14,.34,-.66,.43,0);addSolid(avatar,.34,1.14,.34,.66,.43,0);
  addCloth(avatar,.985,.985,.525,0,.43,0,atlas.torso);addCloth(avatar,.36,1.16,.36,-.66,.43,0,atlas.rightArm);addCloth(avatar,.36,1.16,.36,.66,.43,0,atlas.leftArm);
 }
}
function redraw(){texture.needsUpdate=true;updateOutfit();}
let rot=0,drag=false,lastX=0,zoom=1;
renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;renderer.domElement.setPointerCapture(e.pointerId)});
renderer.domElement.addEventListener('pointermove',e=>{if(drag){rot+=(e.clientX-lastX)*.012;lastX=e.clientX}});
renderer.domElement.addEventListener('pointerup',()=>drag=false);renderer.domElement.addEventListener('pointercancel',()=>drag=false);
renderer.domElement.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.75,Math.min(1.4,zoom+(e.deltaY>0?-.08:.08)));camera.position.z=6.6/zoom},{passive:false});
function resize(){const r=host.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}
resize();
function mode(m){const mapped=m==='mapped';host.classList.toggle('hidden',!mapped);$('#viewer')?.classList.toggle('hidden',mapped);$('#fitPreviewBtn')?.classList.toggle('selected',mapped);$('#fbxPreviewBtn')?.classList.toggle('selected',!mapped);if($('#previewHeading'))$('#previewHeading').textContent=mapped?'Avatar por paneles (aprox.)':'Rig base, sin prenda';if($('#previewLiveLabel'))$('#previewLiveLabel').textContent=mapped?'ATLAS POR CARAS':'FBX BASE';}
window.updateMappedTexture=redraw;
$('#fitPreviewBtn')?.addEventListener('click',()=>mode('mapped'));$('#fbxPreviewBtn')?.addEventListener('click',()=>mode('fbx'));
$$('.type-tab').forEach(b=>b.addEventListener('click',()=>setTimeout(redraw,0)));
$('#resetView')?.addEventListener('click',()=>{rot=0;zoom=1;camera.position.set(0,.18,6.6);camera.lookAt(0,0,0)});
$('#rigSelect')?.addEventListener('change',()=>{const r15=$('#rigSelect').value.includes('R15');avatar.scale.set(r15?.98:1,r15?1.04:1,r15?.98:1)});
new ResizeObserver(resize).observe(host);window.addEventListener('resize',resize);mode('mapped');redraw();
renderer.setAnimationLoop(()=>{avatar.rotation.y+=(rot-avatar.rotation.y)*.09;renderer.render(scene,camera)});
