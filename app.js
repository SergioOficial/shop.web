import { firebaseConfig } from './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

const projects=[
{id:'grovebound',name:'Grovebound',category:'Juegos',version:'1.4.x',creator:'Sergio-Dev',description:'Explora, construye y sobrevive en un mundo lleno de criaturas y aventuras. Juega solo o con amigos.',symbol:'🌲',art:'art-game',status:'Destacado'},
{id:'cubalife',name:'CubaLife',category:'Juegos',version:'2.x',creator:'Sergio-Dev',description:'Construye tu historia en una simulación de vida inspirada en Cuba, con decisiones, eventos y muchas posibilidades.',symbol:'🌴',art:'art-cuba',status:'Destacado'},
{id:'ant-empire',name:'Ant Empire',category:'Juegos',version:'2.x',creator:'Sergio-Dev',description:'Desarrolla una colonia de hormigas, explora el entorno y protege a tu hormiguero.',symbol:'🐜',art:'art-ants',status:'Popular'},
{id:'ado-ia',name:'ADO IA',category:'Aplicaciones',version:'Beta',creator:'Sergio-Dev',description:'Un espacio de inteligencia artificial pensado para ayudarte a crear, explorar ideas y trabajar.',symbol:'✳',art:'art-app',status:'Nuevo'},
{id:'duelistas-cuba',name:'Duelistas Cuba',category:'Juegos',version:'Beta',creator:'Sergio-Dev',description:'Duelo de cartas y estrategia para compartir partidas con tus amigos.',symbol:'♠',art:'art-music',status:'Nuevo'},
{id:'pixel-studios',name:'Pixel Studios',category:'Herramientas',version:'En desarrollo',creator:'Sergio-Dev',description:'Herramientas creativas para diseñar y experimentar con arte pixelado.',symbol:'▦',art:'art-tool',status:'En desarrollo'}];

let activeCategory='Todos';
let auth=null;
let currentUser=null;
const grid=document.querySelector('#productGrid');
const search=document.querySelector('#searchInput');
const accountDialog=document.querySelector('#accountDialog');
const googleButton=document.querySelector('#googleLogin');
const accountTitle=accountDialog.querySelector('h2');
const accountDescription=accountDialog.querySelector('p');
const accountNote=accountDialog.querySelector('small');
const logoutButton=document.createElement('button');
logoutButton.className='google-login';
logoutButton.textContent='Cerrar sesión';
logoutButton.hidden=true;
googleButton.insertAdjacentElement('afterend',logoutButton);

function render(){
  const term=search.value.trim().toLocaleLowerCase('es');
  const filtered=projects.filter(p=>(activeCategory==='Todos'||p.category===activeCategory)&&[p.name,p.description,p.creator,p.category].some(v=>v.toLocaleLowerCase('es').includes(term)));
  grid.innerHTML=filtered.map(p=>`<article class="product-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Ver ${p.name}"><div class="product-art ${p.art}"><span class="art-symbol">${p.symbol}</span></div><div class="card-body"><div class="card-topline"><span class="category-tag">${p.category.toUpperCase()}</span><span class="version">${p.version}</span></div><h3>${p.name}</h3><p>${p.description}</p><div class="card-bottom"><span class="creator">por ${p.creator}</span><span class="card-link">Ver proyecto ↗</span></div></div></article>`).join('');
  document.querySelector('#resultCount').textContent=`${filtered.length} ${filtered.length===1?'proyecto':'proyectos'}`;
  document.querySelector('#gameCount').textContent=String(projects.length).padStart(2,'0');
  document.querySelector('#emptyState').classList.toggle('hidden',filtered.length!==0);
}
function openProject(id){
  const p=projects.find(x=>x.id===id);if(!p)return;
  document.querySelector('#detailContent').innerHTML=`<div class="detail-visual ${p.art}">${p.symbol}</div><span class="category-tag">${p.category.toUpperCase()}</span><h2>${p.name}</h2><p>${p.description}</p><div class="detail-meta"><span>Versión: ${p.version}</span><span>Creado por: ${p.creator}</span><span>${p.status}</span></div><p>Esta ficha es una vista previa del catálogo. Los enlaces de descarga se añadirán cuando cada proyecto tenga una publicación configurada.</p>`;
  document.querySelector('#detailDialog').showModal();
}
function firebaseIsConfigured(){
  return Boolean(firebaseConfig.apiKey&&firebaseConfig.authDomain&&firebaseConfig.projectId&&firebaseConfig.appId);
}
function showAccount(){
  if(currentUser){
    accountTitle.textContent='¡Hola!';
    accountDescription.textContent=currentUser.displayName||currentUser.email||'Has iniciado sesión correctamente.';
    accountNote.textContent='Tu cuenta de Google está conectada a Sergio.dev.';
    googleButton.hidden=true;
    logoutButton.hidden=false;
  }else{
    accountTitle.textContent='Bienvenido a Sergio.dev';
    accountDescription.textContent='Inicia sesión con Google para acceder a tu cuenta.';
    accountNote.textContent='La autenticación utiliza Firebase. Tu sesión se mantendrá según la configuración del navegador.';
    googleButton.hidden=false;
    logoutButton.hidden=true;
  }
  if(!accountDialog.open)accountDialog.showModal();
}
async function loginWithGoogle(){
  if(!firebaseIsConfigured()){
    alert('Firebase todavía no está configurado. Completa firebase-config.js con los datos de tu aplicación web de Firebase y habilita Google en Authentication.');
    return;
  }
  if(!auth){alert('No se pudo inicializar Firebase. Revisa firebase-config.js.');return;}
  try{
    const provider=new GoogleAuthProvider();
    provider.setCustomParameters({prompt:'select_account'});
    await signInWithPopup(auth,provider);
  }catch(error){
    console.error('Error de inicio de sesión:',error);
    alert(error.code==='auth/unauthorized-domain'?'Este dominio aún no está autorizado en Firebase Authentication.':error.code==='auth/popup-closed-by-user'?'Se cerró la ventana de Google antes de terminar.':'No se pudo iniciar sesión. Comprueba la configuración de Firebase e inténtalo de nuevo.');
  }
}
grid.addEventListener('click',e=>{const card=e.target.closest('.product-card');if(card)openProject(card.dataset.id)});
grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.product-card')){e.preventDefault();openProject(e.target.dataset.id)}});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeCategory=btn.dataset.category;render()}));
search.addEventListener('input',render);
document.querySelector('#closeDialog').addEventListener('click',()=>document.querySelector('#detailDialog').close());
document.querySelector('#closeAccount').addEventListener('click',()=>accountDialog.close());
document.querySelector('#loginButton').addEventListener('click',showAccount);
googleButton.addEventListener('click',loginWithGoogle);
logoutButton.addEventListener('click',async()=>{try{if(auth)await signOut(auth)}catch(error){console.error(error);alert('No se pudo cerrar la sesión.')}});
document.querySelector('#publishButton').addEventListener('click',showAccount);
document.querySelector('#themeButton').addEventListener('click',()=>document.body.classList.toggle('light-mode'));
document.querySelector('#year').textContent=new Date().getFullYear();

if(firebaseIsConfigured()){
  try{
    const app=initializeApp(firebaseConfig);
    auth=getAuth(app);
    onAuthStateChanged(auth,user=>{
      currentUser=user;
      const loginLabel=document.querySelector('#loginButton span:last-child');
      loginLabel.textContent=user?(user.displayName||'Mi cuenta'):'Iniciar sesión';
      if(accountDialog.open)showAccount();
    });
  }catch(error){
    console.error('Firebase initialization error:',error);
    accountNote.textContent='No se pudo conectar Firebase. Revisa firebase-config.js.';
  }
}
render();
