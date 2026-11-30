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
document.querySelectorAll('.footer-in').forEach(footer=>{const social=document.createElement('span');social.innerHTML='<a href="https://www.linkedin.com/company/bym-tech" target="_blank" rel="noopener noreferrer">LinkedIn ByM Tech</a> · <a href="https://www.linkedin.com/in/alanleonelmedina" target="_blank" rel="noopener noreferrer">Alan Medina</a>';footer.appendChild(social)});
