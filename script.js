const $=s=>document.querySelector(s),nav=$('nav'),menu=$('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
const kind=$('#kind');(kind.onchange=()=>$('#out').textContent=kind.value)();
$('form').onsubmit=e=>{e.preventDefault();const f=e.target,bad=[...f.querySelectorAll('input,textarea')].filter(el=>{const no=!el.value.trim()||!el.validity.valid;el.setAttribute('aria-invalid',no);return no});
if(bad.length){bad[0].focus();$('#msg').textContent='Please fill in the highlighted fields with valid details.'}else{f.reset();$('#msg').textContent='Thanks! Your details look good. Connect this form to a backend or email hello@maventra.com to go live.'}};

try{
const R=new THREE.WebGLRenderer({canvas:$('#bg'),antialias:true,alpha:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(35,1,.1,100);C.position.z=16;
R.setPixelRatio(Math.min(devicePixelRatio,2));R.toneMapping=THREE.ACESFilmicToneMapping;R.outputEncoding=THREE.sRGBEncoding;
const E=new THREE.Scene();[[0,8,0,10,1,4],[-9,1,3,1,9,3],[9,-2,-2,1,7,6],[2,3,10,3,1,1]].forEach(a=>{const l=new THREE.Mesh(new THREE.BoxGeometry(a[3],a[4],a[5]),new THREE.MeshBasicMaterial({color:0xffffff}));l.position.set(a[0],a[1],a[2]);E.add(l)});
S.environment=new THREE.PMREMGenerator(R).fromScene(E,.04).texture;
const mat=new THREE.MeshStandardMaterial({color:0xd8dade,metalness:1,roughness:.22}),disc=new THREE.CylinderGeometry(1,1,.18,64),rim=new THREE.TorusGeometry(.93,.075,12,64),all=new THREE.Group();S.add(all);
for(let i=0;i<22;i++){const c=new THREE.Group(),d=new THREE.Mesh(disc,mat),r=new THREE.Mesh(rim,mat),r2=r.clone();r.rotation.x=r2.rotation.x=Math.PI/2;r.position.y=.09;r2.position.y=-.09;c.add(d,r,r2);
const a=i*2.4,h=1-i/10.5,w=Math.sqrt(Math.max(0,1-h*h));c.userData={a:new THREE.Vector3(Math.cos(a)*w*4,h*4,Math.sin(a)*w*4),b:new THREE.Vector3((i-10.5)*1.25,Math.sin(i*.7)*1.2-2.5,Math.cos(i)*2)};c.scale.setScalar(.5+(i%4)*.14);c.rotation.set(i,i*1.7,i*.6);all.add(c)}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let m=0,mx=0;
function size(){R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}
function paint(){const goal=Math.min(1,scrollY/innerHeight);m+=(goal-m)*(still?1:.06);
all.children.forEach(c=>{c.position.lerpVectors(c.userData.a,c.userData.b,m);if(!still){c.rotation.x+=.004;c.rotation.z+=.002}});
const phone=innerWidth<760;all.position.set(phone?0:3.5*(1-m),phone?2.5:0,0);all.scale.setScalar(phone?.6:1);all.rotation.y=still?0:Math.sin(Date.now()/6000)*.4*(1-m)+mx;
$('#bg').style.opacity=1-m*.65;R.render(S,C);if(!still)requestAnimationFrame(paint)}
addEventListener('resize',()=>{size();still&&paint()});addEventListener('pointermove',e=>mx=(e.clientX/innerWidth-.5)*.5);still&&addEventListener('scroll',paint);size();paint();
}catch(e){$('#bg').hidden=true}
