const productName=decodeURIComponent(location.pathname.split('/').filter(Boolean).pop()||'');
const polish=document.createElement('style');polish.textContent='.product-real-gallery .proof-grid:has(figure:only-child){grid-template-columns:minmax(0,1fr)}.product-real-gallery .proof-grid:has(figure:only-child) img{aspect-ratio:16/8}.footer-in a{color:#abd5ff}.footer-in a:hover{color:white}@media(max-width:768px){.product-real-gallery .proof-grid{grid-template-columns:minmax(0,1fr)!important}.product-real-gallery img{aspect-ratio:16/10!important}}';document.head.appendChild(polish);
const mediaByProduct={
  syncmaster:{title:'Flujos reales de SyncMaster',items:[['../../assets/products/syncmaster/flujo-real.png','Editor de flujos: órdenes de Mercado Libre hacia Protheus']]},
  'conciliador-bancario':{title:'Conciliación en funcionamiento',items:[['../../assets/products/conciliador/dashboard-real.png','Dashboard por período y banco'],['../../assets/products/conciliador/conciliacion-real.png','Coincidencias y revisión entre extracto y ERP']]},
  'pdf-contratos':{title:'Editor visual de documentos',items:[['../../assets/products/documentos/editor-real.png','Capas, propiedades y vista del documento PDF']]}
};
const productMedia=mediaByProduct[productName];
if(productMedia){
  const visual=document.querySelector('.hero-media img');
  if(visual){visual.src=productMedia.items[0][0];visual.alt=productMedia.items[0][1];visual.parentElement.classList.remove('contain')}
  const gallery=document.createElement('section');gallery.className='proof product-real-gallery';
  gallery.innerHTML=`<div class="wrap"><div class="section-head"><span class="kicker">Capturas del producto</span><h2>${productMedia.title}</h2><p>Imágenes de la aplicación en uso.</p></div><div class="proof-grid">${productMedia.items.map(([src,alt])=>`<figure><img src="${src}" alt="${alt}" loading="lazy"><figcaption>${alt}</figcaption></figure>`).join('')}</div></div>`;
  document.querySelector('.hero')?.after(gallery);
}
const productHints={
  flulia:'Flulia reúne la operación y permite sumar asistencia contextual sobre información autorizada.',
  totvs:'También desarrollamos agentes de IA para consultas y procesos sobre TOTVS Protheus.',
  odoo:'Podemos sumar agentes de IA a los flujos y módulos de Odoo.',
  metabase:'Un agente puede ayudar a encontrar métricas y explicar indicadores con permisos definidos.',
  syncmaster:'Los agentes pueden ayudar a revisar excepciones y entender flujos de integración.',
  'portal-clientes':'La asistencia contextual puede acompañar a clientes dentro del portal.',
  'pdf-contratos':'La IA puede ayudar a clasificar y revisar documentos antes de generar una versión final.',
  'conciliador-bancario':'La IA asiste la búsqueda de coincidencias; el equipo conserva el control.',
  'desarrollo-software':'Diseñamos agentes para procesos propios, conectados a los sistemas que ya usás.'
};
const hint=productHints[productName];
if(hint){
  const helper=document.createElement('button');helper.className='product-helper';helper.type='button';helper.setAttribute('aria-expanded','false');helper.setAttribute('aria-label','Conocer el aporte de la inteligencia artificial');helper.innerHTML='<span class="helper-face" aria-hidden="true">••</span><span class="helper-text">¿Y la IA? Tocame</span>';
  helper.addEventListener('click',()=>{const open=helper.getAttribute('aria-expanded')==='true';helper.setAttribute('aria-expanded',String(!open));helper.querySelector('.helper-text').textContent=open?'¿Y la IA? Tocame':hint});
  document.querySelector('.hero-media')?.appendChild(helper);
}
if(['totvs','odoo','flulia'].includes(productName)){
  const name={totvs:'TOTVS Protheus',odoo:'Odoo',flulia:'Flulia'}[productName];
  const section=document.createElement('section');section.className='agent-product-section';section.innerHTML=`<div class="wrap agent-product-layout"><div><span class="kicker">Agentes de IA</span><h2>Un asistente que conoce ${name}.</h2><p>Diseñamos agentes para acompañar consultas, orientar tareas y automatizar pasos concretos sobre información autorizada. Definimos el alcance, los permisos y las validaciones con cada equipo.</p><a class="btn primary" href="#contacto">Explorar un agente para mi empresa</a></div><div class="agent-product-illustration" aria-hidden="true"><span class="agent-product-bot"><i>••</i></span><span class="agent-orbit one">Datos</span><span class="agent-orbit two">Contexto</span><span class="agent-orbit three">Control</span></div></div>`;
  document.querySelector('.hero')?.after(section);
}
document.querySelectorAll('.footer-in').forEach(footer=>{const social=document.createElement('span');social.innerHTML='<a href="https://www.instagram.com/bymtech.ar/" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="https://www.tiktok.com/@bymtech.ar" target="_blank" rel="noopener noreferrer">TikTok</a> · <a href="https://www.linkedin.com/company/bym-tech" target="_blank" rel="noopener noreferrer">LinkedIn ByM Tech</a> · <a href="https://www.linkedin.com/in/alanleonelmedina" target="_blank" rel="noopener noreferrer">Alan Medina</a>';footer.appendChild(social)});
