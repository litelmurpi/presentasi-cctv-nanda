import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// Semua model dibuat dalam koordinat lokal, sumbu +Z mengarah ke ujung colokan.
const materials = new Map();
function mat(color, metalness = 0, roughness = .5, opacity = 1) {
  const id=[color,metalness,roughness,opacity].join(".");
  if (!materials.has(id)) materials.set(id, new T.MeshStandardMaterial({
    color, metalness, roughness, opacity, transparent: opacity < 1, side: T.DoubleSide,
    depthWrite: opacity===1
  }));
  return materials.get(id);
}
const silver=mat(0xb3bdc5,.91,.23), polished=mat(0xf1f5fa,.95,.15), gold=mat(0xecb249,.83,.21),
 dark=mat(0x171c24,.08,.39), rubber=mat(0x282d35,0,.48), white=mat(0xf5f4e9,.05,.48),
 red=mat(0x9e0715,0,.49), plastic=mat(0x80a1b3,.19,.22,.25), clear=mat(0x92b4c5,.29,.28,.54);
const make=(g,geo,m,x,y,z)=>{
  const obj=new T.Mesh(geo,m);obj.position.set(x,y,z);g.add(obj);return obj;
};
function cylinder(g,m,r,z,h,start=r,x=0,y=0) {
  const obj=make(g,new T.CylinderGeometry(r,start,h,64),m,x,y,z);
  obj.rotation.x=Math.PI/2;return obj;
}
function ring(g,m,r,z,d=.024) {
  return make(g,new T.TorusGeometry(r,d,12,72),m,0,0,z);
}
function box(g,m,w,h,d,x,y,z,r=.025) {
  return make(g,new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z);
}
function wireEnd(g,r,m){
  cylinder(g,m,r*.57,-1.73,1.08);
  cylinder(g,m,r*.88,-1.12,.7,r*.62);
  for(let i=0;i<6;i++)cylinder(g,m,r*(.7+i*.05),-1.46+i*.125,.084);
  cylinder(g,m,r,-.55,.64);
  ring(g,m,r*.95,-.29,.046);
}
function bnc(){
  const g=new T.Group();wireEnd(g,.58,dark);
  cylinder(g,silver,.54,-.15,.6);
  cylinder(g,polished,.7,.28,.73);
  const groove=new T.BoxGeometry(.036,.048,.52);
  for(let i=0;i<84;i++){
    const a=i*Math.PI/42;
    make(g,groove,silver,.7*Math.cos(a),.7*Math.sin(a),.26).rotation.z=a;
  }
  for(const z of [-.06,.57,.63])ring(g,polished,.692,z,.033);
  cylinder(g,dark,.644,.68,.06);
  cylinder(g,silver,.64,.77,.17);
  cylinder(g,polished,.63,.865,.08);
  // Hollow coupling shell and opposed bayonet slots.
  for(let i=0;i<2;i++){
    const shell=new T.CylinderGeometry(.663,.663,.59,64,1,true,i*Math.PI+.18,Math.PI-.36);
    make(g,shell,silver,0,0,1.18).rotation.x=Math.PI/2;
    const lip=new T.CylinderGeometry(.674,.674,.07,64,1,true,i*Math.PI+.18,Math.PI-.36);
    make(g,lip,polished,0,0,1.465).rotation.x=Math.PI/2;
  }
  cylinder(g,dark,.573,.96,.098);
  cylinder(g,silver,.495,1.12,.33);
  ring(g,polished,.462,1.288,.035);
  cylinder(g,white,.427,1.294,.028);
  ring(g,mat(0x303945,.75,.3),.415,1.306,.014);
  cylinder(g,gold,.095,1.395,.21);
  cylinder(g,gold,.048,1.551,.105,.095);
  return g;
}
function dc(){
  const g=new T.Group();wireEnd(g,.465,dark);
  cylinder(g,rubber,.51,-.1,.98);
  for(let i=0;i<18;i++){
    const a=i*Math.PI/9;
    box(g,dark,.032,.06,.59,.507*Math.cos(a),.507*Math.sin(a),-.06,.012).rotation.z=a;
  }
  for(const z of [-.53,.34])ring(g,dark,.483,z,.036);
  cylinder(g,dark,.414,.415,.12);
  cylinder(g,polished,.32,.994,1.05);
  ring(g,silver,.304,1.51,.018);
  cylinder(g,dark,.282,1.53,.035);
  cylinder(g,mat(0x080809),.171,1.551,.012);
  ring(g,mat(0x74583a,.7,.4),.169,1.558,.017);
  return g;
}
function rj(){
  const g=new T.Group();
  cylinder(g,red,.336,-1.71,1.11);
  for(let i=0;i<5;i++)box(g,red,.79+i*.1,.74+i*.048,.125,0,0,-1.37+i*.153,.052);
  box(g,red,1.37,.99,.79,0,0,-.478,.105);
  box(g,red,.59,.36,.78,0,-.525,-.6,.135).rotation.x=.33;
  box(g,plastic,1.45,1.05,1.74,0,0,.758,.04);
  box(g,clear,1.435,.32,.235,0,-.346,1.495);
  const colors=[0xf9f6df,0xf67816,0xf6f5ee,0x1e6dc0,0xcfe7fa,0x158141,0xf9f6df,0x854322];
  colors.forEach((c,i)=>{
    const x=(i-3.5)*.158;
    cylinder(g,mat(c),.077,.56,1.24,.077,x,.016);
    box(g,gold,.081,.3,.53,x,.253,1.305,.01);
    box(g,gold,.082,.058,.54,x,.486,1.302,.008);
    box(g,clear,.036,.28,.64,x-.079,.404,1.279,.006);
  });
  box(g,clear,1.41,.068,.24,0,.504,.772);
  for(let i of [-1,1])box(g,clear,.064,1.04,1.68,i*.707,0,.76);
  box(g,clear,.51,.135,1.49,0,-.738,.69,.038).rotation.x=-.28;
  box(g,clear,.57,.157,.262,0,-.799,.565,.02);
  return g;
}
const angles=[-.52,-1.44], area=document.querySelector(".models");
const initial=()=>area.dataset.side==="true"?1:0;
function init() {
  const canvas=area.querySelector("canvas"),renderer=new T.WebGLRenderer({
    canvas,alpha:true,antialias:true,preserveDrawingBuffer:true
  });
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-7.35,7.35,1.97,-1.97,.1,50);
  camera.position.z=12;
  const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
  scene.environment=pm.fromScene(room,.035).texture;
  scene.environmentIntensity=.72;room.dispose();pm.dispose();
  const sun=new T.DirectionalLight(0xffffff,1.25);
  sun.position.set(2,6,5);scene.add(sun);
  const models=[bnc(),dc(),rj()];
  models.forEach((g,i)=>{g.position.x=4.9*(i-1);g.rotation.order="YXZ";scene.add(g)});
  let yaw=angles[initial()],frame=0;
  function draw(){
    models.forEach(g=>g.rotation.set(.31,yaw,.035,"XYZ"));
    models[2].rotation.z=.32;
    renderer.render(scene,camera);
  }
  function resize(){
    const w=area.getBoundingClientRect().width;
    if(!w)return;
    const px=Math.min(2200,Math.round(w*Math.min(innerWidth<640?1.4:2,devicePixelRatio)));
    renderer.setSize(px,Math.round(px*3.94/14.7),false);draw();
  }
  function turn(idx,instant=false){
    cancelAnimationFrame(frame);
    const begin=yaw,end=angles[idx],start=performance.now();
    const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
    function step(now){
      const t=instant||reduce?1:Math.min(1,(now-start)/650);
      yaw=begin+(end-begin)*(t<.5?4*t**3:1-(-2*t+2)**3/2);draw();
      if(t<1)frame=requestAnimationFrame(step);
    }
    step(start);
  }
  new ResizeObserver(resize).observe(area);
  resize();area.dataset.ready="true";
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();delete area.dataset.ready});
  canvas.addEventListener("webglcontextrestored",()=>{resize();area.dataset.ready="true"});
  document.addEventListener("connector-angle",e=>turn(e.detail));
  document.addEventListener("slide-change",e=>{
    cancelAnimationFrame(frame);
    if(e.detail===5){resize();turn(initial(),true)}
  });
}
try{init()}catch{delete area.dataset.ready}
finally{area.removeAttribute("aria-busy")}
