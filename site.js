(() => {
  const $ = id => document.getElementById(id);
  const projects = SITE.projects;
  const index = $('index-view'), content = $('content-view'), menu = $('menu'), menuButton = $('menu-button');
  const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
  const link = (text, href, cls) => {const a=el('a',text,cls); a.href=href; return a;};
  $('year').textContent = new Date().getFullYear();
  if (SITE.email) { $('contact-link').textContent=SITE.email; $('contact-link').href='mailto:'+SITE.email; }
  const gallery=$('gallery');
  for(let row=0; row<3; row++){
    const strip=el('div',null,'gallery-row');
    for(let i=0;i<projects.length*3;i++){
      const p=projects[(i+row)%projects.length], pic=p.images[row%p.images.length];
      const tile=link('', '#projet/'+encodeURIComponent(p.id),'tile');
      tile.setAttribute('aria-label',p.title+' — '+pic.label);
      if(i>=projects.length){tile.tabIndex=-1;tile.setAttribute('aria-hidden','true');}
      const img=el('img',null,'art '+(pic.shape||'square')); img.src=pic.src;img.alt='';img.draggable=false;
      const cap=el('span',p.title+' / '+pic.label,'caption');
      tile.append(img,cap);strip.append(tile);
    }
    gallery.append(strip);
  }
  projects.forEach(p=>$('project-list').append(link(p.title,'#projet/'+encodeURIComponent(p.id))));
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function updateMotion(){gallery.classList.toggle('paused',paused);$('motion').textContent=paused?'Reprendre l’animation':'Pause animation';$('motion').setAttribute('aria-pressed',String(paused));}
  updateMotion(); $('motion').addEventListener('click',()=>{paused=!paused;updateMotion();});
  function closeMenu(){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');}
  menuButton.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));});
  menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu();menuButton.focus();}});
  document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu();});
  const dialog=el('dialog'); const zoomImg=el('img'); const bar=el('div',null,'dialog-bar'); const zoomLabel=el('span');const close=el('button','Fermer');close.type='button';bar.append(zoomLabel,close);dialog.append(zoomImg,bar);document.body.append(dialog);
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  function zoom(pic){zoomImg.src=pic.src;zoomImg.alt=pic.label;zoomLabel.textContent=pic.label;dialog.showModal();}
  function render(){
    const hash=location.hash.slice(1)||'index';closeMenu();
    document.querySelectorAll('#menu a').forEach(a=>{if(a.hash==='#'+hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    index.hidden=hash!=='index';content.hidden=hash==='index';content.replaceChildren();
    if(hash==='index'){document.title='Erik Sosyan — Projets';return;}
    content.append(link('← Retour à l’index','#index','back'));
    if(hash==='apropos'||hash==='mentions'){
      const about=hash==='apropos';content.append(el('h1',about?'À propos':'Mentions'),el('p',about?SITE.about:SITE.mentions));
      if(about&&SITE.email)content.append(link(SITE.email,'mailto:'+SITE.email));
      document.title=(about?'À propos':'Mentions')+' — Erik Sosyan';
    }else if(hash.startsWith('projet/')){
      let id;try{id=decodeURIComponent(hash.slice(7));}catch{id='';}
      const p=projects.find(p=>p.id===id);
      if(!p){content.append(el('h1','Projet introuvable'));return;}
      content.append(el('div',p.type,'eyebrow'),el('h1',p.title),el('p',p.description));
      const grid=el('div',null,'detail-grid');
      p.images.forEach(pic=>{const fig=el('figure');const btn=el('button');btn.type='button';btn.setAttribute('aria-label','Agrandir : '+pic.label);const img=el('img',null,'detail-image');img.src=pic.src;img.alt=pic.label;btn.append(img);btn.addEventListener('click',()=>zoom(pic));fig.append(btn,el('figcaption',pic.label));grid.append(fig);});content.append(grid);
      document.title=p.title+' — Erik Sosyan';
    }else{content.append(el('h1','Page introuvable'));}
  }
  window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
  render();
})();
