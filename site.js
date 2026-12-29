(() => {
  const $ = id => document.getElementById(id);
  const projects = SITE.projects;
  const index = $('index-view'), content = $('content-view'), menu = $('menu'), menuButton = $('menu-button');
  const el = (tag, text, cls) => { const n = document.createElement(tag); if (text) n.textContent = text; if (cls) n.className = cls; return n; };
  const link = (text, href, cls) => {const a=el('a',text,cls); a.href=href; return a;};
  const welcome=$('welcome-screen');
  $('welcome-enter').addEventListener('click',()=>{
    welcome.classList.add('is-leaving');
    window.setTimeout(()=>{welcome.remove();document.body.classList.remove('welcome-pending');},600);
  });
  $('year').textContent = new Date().getFullYear();
  if (SITE.email) { $('contact-link').textContent=SITE.email; $('contact-link').href='mailto:'+SITE.email; }
  const gallery=$('gallery');
  const citeCarouselLead={src:'assets/cite-apprentissage/IMG_4104.jpg',label:'Programme et usages',shape:'square'};
  const cards=projects.flatMap(project=>{
    const images=project.id==='tissage'
      ? [project.images[1],project.images[3]]
      : project.id==='panorama'
        ? [project.images[0],project.images[5]]
        : project.id==='62-logements'
          ? [project.images[0],project.images[10]]
          : project.id==='centre-culturel-des-arts'
          ? [project.images[0],project.images[10]]
          : project.id==='cite-de-l-aprentissage'
            ? [citeCarouselLead,project.images.find(pic=>pic.src.endsWith('/S6_1.jpg'))]
            : project.id==='rapport-etudes-licence'
              ? project.carouselImages
            : project.id==='photographies'
              ? project.homeCarouselImages
            : project.id==='croquis'
              ? project.homeCarouselImages
            : project.images.slice(0,2);
    return images.map(pic=>({project,pic}));
  });
  let orderedCards;
  for(let attempt=0;attempt<1000;attempt++){
    const candidate=cards.slice();
    for(let i=candidate.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [candidate[i],candidate[j]]=[candidate[j],candidate[i]];
    }
    const separated=candidate.every((card,i)=>
      card.project.id!==candidate[(i+1)%candidate.length].project.id);
    if(separated){orderedCards=candidate;break;}
  }
  if(!orderedCards){
    const randomizedProjects=projects.slice().sort(()=>Math.random()-.5);
    orderedCards=[
      ...randomizedProjects.map(project=>({project,pic:project.id==='tissage'?project.images[4]:project.id==='cite-de-l-aprentissage'?citeCarouselLead:project.id==='rapport-etudes-licence'?project.carouselImages[0]:project.id==='photographies'||project.id==='croquis'?project.homeCarouselImages[0]:project.images[0]})),
      ...randomizedProjects.map(project=>({project,pic:project.id==='tissage'?project.images[3]:project.id==='panorama'?project.images[5]:project.id==='centre-culturel-des-arts'?project.images[10]:project.id==='62-logements'?project.images[10]:project.id==='cite-de-l-aprentissage'?project.images.find(pic=>pic.src.endsWith('/S6_1.jpg')):project.id==='rapport-etudes-licence'?project.carouselImages[1]:project.id==='photographies'||project.id==='croquis'?project.homeCarouselImages[1]:project.images[1]}))
    ];
  }
  const rowSizes=[6,5,5];
  let offset=0;
  rowSizes.forEach((rowSize)=>{
    const rowItems=orderedCards.slice(offset,offset+rowSize);
    offset+=rowSize;
    const strip=el('div',null,'gallery-row');
    for(let copy=0;copy<2;copy++){
      const sequence=el('div',null,'gallery-sequence');
      rowItems.forEach(({project,pic})=>{
        const destination=project.id==='photographies'?'#photographies':project.id==='croquis'?'#croquis':'#projet/'+encodeURIComponent(project.id);
        const tile=link('', destination,'tile');
        if(project.id==='rapport-etudes-licence')tile.classList.add('circle-title-tile');
        if(pic.focus==='bottom')tile.classList.add('home-corsica-tile');
        if(project.id==='croquis')tile.classList.add('home-sketch-tile');
        tile.setAttribute('aria-label',pic.label?project.title+' — '+pic.label:project.title);
        if(copy){tile.tabIndex=-1;tile.setAttribute('aria-hidden','true');}
        const img=el('img',null,'art '+(pic.shape||'square')); img.src=pic.src;img.alt='';img.draggable=false;
        const title=el("span",project.title,"tile-title");
        tile.append(img,title);
        sequence.append(tile);
      });
      strip.append(sequence);
    }
    gallery.append(strip);
  });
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
    document.querySelectorAll('#menu a, #desktop-menu a').forEach(a=>{if(a.hash==='#'+hash)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    index.hidden=hash!=='index';content.hidden=hash==='index';content.replaceChildren();
    if(hash==='index'){document.title='Erik Sosyan — Projets';return;}
    if(hash==='projets'){
      content.append(el('h1','Projets'));
      const list=el('div',null,'index-list');
      const groups=[
        {label:'L3',ids:['rapport-etudes-licence','cite-de-l-aprentissage','62-logements']},
        {label:'L2',ids:['centre-culturel-des-arts','panorama','tissage']}
      ];
      groups.forEach(group=>{
        list.append(el('h2',group.label,'project-year'));
        group.ids.map(id=>projects.find(project=>project.id===id)).filter(Boolean).forEach(project=>list.append(link(project.title,'#projet/'+encodeURIComponent(project.id))));
      });
      content.append(list);document.title='Projets — Erik Sosyan';return;
    }
    if(hash==='photographies'||hash==='croquis'){
      const photoSection=hash==='photographies';
      const collection=projects.find(project=>project.id===(photoSection?'photographies':'croquis'));
      content.append(el('h1',photoSection?'Photographies':'Croquis'));
      if(photoSection){
        const intro=el('div',null,'photography-intro');
        intro.append(el('p',"La photographie est pour moi bien plus qu’un simple passe-temps : c’est une véritable manière d’observer, de comprendre et d’interpréter le monde qui m’entoure. Que ce soit à travers mon téléphone ou un appareil photo, le plaisir de capturer un instant reste le même. J’aime saisir des scènes éphémères, immortaliser des atmosphères particulières et conserver une trace de moments qui, sans l’image, finiraient par disparaître. Les paysages constituent ma principale source d’inspiration, notamment à travers les jeux de lumière, les contrastes, les symétries, les perspectives et les variations d’atmosphère. J’accorde une attention particulière aux détails, aux lignes et aux compositions qui donnent à chaque image son caractère singulier. Cette pratique m’apprend à prendre le temps d’observer, à porter un regard plus attentif sur mon environnement et à percevoir la beauté de situations parfois ordinaires."));
        intro.append(el('p',"Pour moi, la photographie est un moyen d’expression à part entière, capable de traduire une émotion, de révéler une ambiance et de partager une vision personnelle du monde. Chaque image constitue une trace intemporelle d’un moment unique, mais aussi une interprétation de la réalité à travers le cadrage, la lumière et le choix du point de vue. À travers cette pratique, je développe mon regard, ma créativité et ma manière de raconter le monde, en accordant une place essentielle à l’atmosphère, à la composition et aux émotions que chaque image peut transmettre."));
        content.append(intro);
      }
      const makeFigure=pic=>{const fig=el('figure');const btn=el('button');btn.type='button';btn.setAttribute('aria-label','Agrandir : '+pic.label);const img=el('img',null,'detail-image');img.src=pic.src;img.alt=pic.label;btn.append(img);btn.addEventListener('click',()=>zoom(pic));fig.append(btn);return fig;};
      const appendGrid=(images,title)=>{if(title)content.append(el('h2',title,'collection-heading'));const grid=el('div',null,'detail-grid project-gallery-grid');images.forEach(pic=>grid.append(makeFigure(pic)));content.append(grid);};
      if(photoSection){
        const cities=new Map();
        collection.images.filter(pic=>pic.city).forEach(pic=>{if(!cities.has(pic.city))cities.set(pic.city,[]);cities.get(pic.city).push(pic);});
        const appendCarousel=(images,city)=>{
          content.append(el('h2',city,'collection-heading'));
          const carousel=el('div',null,'gallery photo-carousel');
          const shuffled=images.slice();
          for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
          const rowCount=Math.ceil(shuffled.length/8);
          const baseCount=Math.floor(shuffled.length/rowCount);
          const extraCount=shuffled.length%rowCount;
          let cursor=0;
          for(let row=0;row<rowCount;row++){
            const itemCount=baseCount+(row<extraCount?1:0);
            const rowItems=shuffled.slice(cursor,cursor+itemCount);cursor+=itemCount;
            const strip=el('div',null,'gallery-row photo-gallery-row');
            if(row%2)strip.style.animationDirection='reverse';
            for(let copy=0;copy<2;copy++){
              const sequence=el('div',null,'gallery-sequence');
              rowItems.forEach(pic=>{
                const button=el('button',null,'tile photo-tile');button.type='button';button.setAttribute('aria-label','Agrandir : '+pic.label);
                const img=el('img',null,'photo-art');img.src=pic.src;img.alt=pic.label;img.draggable=false;
                button.append(img);button.addEventListener('click',()=>zoom(pic));sequence.append(button);
              });
              strip.append(sequence);
            }
            const setScrollDuration=()=>{
              const sequence=strip.firstElementChild;
              if(!sequence)return;
              const speed=window.matchMedia('(max-width: 600px)').matches?34:42;
              strip.style.setProperty('--scroll-duration',`${sequence.getBoundingClientRect().width/speed}s`);
            };
            requestAnimationFrame(setScrollDuration);
            window.addEventListener('resize',setScrollDuration,{passive:true});
            carousel.append(strip);
          }
          content.append(carousel);
        };
        if(cities.size){cities.forEach((images,city)=>appendCarousel(images,city));}
        else appendGrid(collection.images);
      }else{
        const carousel=el('div',null,'gallery photo-carousel sketch-carousel');
        const rowSize=Math.ceil(collection.images.length/3);
        for(let row=0;row<3;row++){
          const rowImages=collection.images.slice(row*rowSize,(row+1)*rowSize);
          const strip=el('div',null,'gallery-row photo-gallery-row');
          if(row%2)strip.style.animationDirection='reverse';
          for(let copy=0;copy<2;copy++){
            const sequence=el('div',null,'gallery-sequence');
            rowImages.forEach((pic,index)=>{
              const button=el('button',null,'tile photo-tile');button.type='button';button.setAttribute('aria-label',`Agrandir le dessin ${row*rowSize+index+1}`);
              const img=el('img',null,'photo-art');img.src=pic.src;img.alt='';img.draggable=false;
              button.append(img);button.addEventListener('click',()=>zoom(pic));sequence.append(button);
            });
            strip.append(sequence);
          }
          const setScrollDuration=()=>{
            const sequence=strip.firstElementChild;
            if(!sequence)return;
            const speed=window.matchMedia('(max-width: 600px)').matches?34:42;
            strip.style.setProperty('--scroll-duration',`${sequence.getBoundingClientRect().width/speed}s`);
          };
          requestAnimationFrame(setScrollDuration);
          window.addEventListener('resize',setScrollDuration,{passive:true});
          carousel.append(strip);
        }
        content.append(carousel);
      }
      document.title=(photoSection?'Photographies':'Croquis')+' — Erik Sosyan';return;
    }
    if(hash!=='apropos')content.append(link('← Retour aux projets','#projets','back'));
    if(hash==='apropos'){
      const about=true;content.append(el('h1','À propos'));
      if(about){
        const profile=el('section',null,'about-profile');
        const portraitFrame=el('div',null,'about-portrait-frame');
        const portrait=el('img',null,'about-portrait');portrait.src='assets/about/portrait.jpg';portrait.alt='Portrait d’Erik Sosyan à Marseille';portraitFrame.append(portrait);
        const introduction=el('div',null,'about-introduction');
        introduction.append(el('h2','Étudiant en architecture - ENSA Marseille','about-lead'));
        introduction.append(el('p',"Actuellement en première année de master à l'École nationale supérieure d’architecture de Marseille, je développe une approche du projet architectural centrée sur les ressources, les matériaux et leur mise en œuvre. Je porte un intérêt particulier aux matériaux biosourcés et géosourcés, tels que le bois, la terre et la pierre, ainsi qu'aux possibilités constructives, structurelles et spatiales qu'ils offrent. Sensible aux enjeux environnementaux actuels, je m'intéresse à une architecture attentive à son contexte, à la disponibilité des ressources et aux spécificités des matériaux employés."));
        introduction.append(el('p',"Curieux et rigoureux, j'aborde le projet comme un processus de recherche et d'expérimentation, dans lequel la réflexion sur la matière et les systèmes constructifs participe pleinement à la conception des espaces. J'accorde une importance particulière aux relations entre structure, usage et mise en œuvre, ainsi qu'à la manière dont les choix constructifs peuvent influencer l'expérience architecturale. Le dessin, la maquette physique et la modélisation 3D constituent pour moi des outils complémentaires permettant d'explorer, de représenter et de développer les intentions du projet, depuis les premières esquisses jusqu'à une réflexion plus précise sur sa matérialité et sa construction."));
        profile.append(portraitFrame,introduction);content.append(profile);
        const cv=el('div',null,'about-cv');
        const addSection=(title,entries)=>{const section=el('section',null,'cv-section');section.append(el('h2',title,'cv-heading'));entries.forEach(entry=>section.append(entry));cv.append(section);};
        const addEntry=(title,place,dates,items=[])=>{const entry=el('article',null,'cv-entry');entry.append(el('h3',title,'cv-title'));if(place)entry.append(el('p',place,'cv-place'));if(dates)entry.append(el('p',dates,'cv-dates'));if(items.length){const list=el('ul',null,'cv-list');items.forEach(item=>list.append(el('li',item)));entry.append(list);}return entry;};
        addSection('Formations',[
          addEntry('Baccalauréat général - 2023','Ensemble scolaire La Salle Saint-Louis, Saint-Étienne','',['Obtenu avec la Mention Bien','Spécialité Maths/Physique-Chimie','Option arts plastiques']),
          addEntry('DEEA (Diplôme d’études en architecture)','École nationale supérieure d’architecture de Marseille','Septembre 2023 - Juin 2026'),
          addEntry('Master 1 préparant au DEA (Diplôme d’État d’architecte)','École nationale supérieure d’architecture de Marseille','Septembre 2026 - Présent')
        ]);
        addSection('Expériences',[
          addEntry('Stage d’agence - Octobre-Novembre 2022','Ingénierie Bâtiment Services (IBS), Sorbiers','',['Initiation aux normes PMR et à l’agencement intérieur','Utilisation des logiciels ArchiCAD et AutoCAD','Visites de chantiers']),
          addEntry('Stage de chantier - Juillet 2024','SARL Professo, Saint-Étienne','',['Participation aux différents chantiers','Apprentissage de diverses techniques de maçonnerie','Port de charges et endurance physique','Travail en équipe']),
          addEntry('Stage d’agence - Juillet 2025','331 Corniche Architectes, Marseille','',['Travail en équipe','Gestion du temps et respect des délais','Sens des responsabilités'])
        ]);
        const software=addEntry('AutoCAD · ArchiCAD · QGIS · SketchUp · Affinity · Procreate · Lightroom · Canva','','');software.querySelector('.cv-title').classList.add('cv-regular');
        addSection('Logiciels',[software]);
        const languages=addEntry('Français (langue maternelle) · Arménien (langue maternelle) · Anglais (niveau B1) · Espagnol (niveau A2)','','');languages.querySelector('.cv-title').classList.add('cv-regular');
        addSection('Langues',[languages]);
        content.append(cv);
      }
      document.title='À propos — Erik Sosyan';
    }else if(hash.startsWith('projet/')){
      let id;try{id=decodeURIComponent(hash.slice(7));}catch{id='';}
      const p=projects.find(p=>p.id===id);
      if(!p){content.append(el('h1','Projet introuvable'));return;}
      if(!p.reportTitle)content.append(el('h1',p.title));
      if(p.reportTitle){content.append(el('h2',p.reportTitle,'report-title'),el('p',p.subtitle,'report-subtitle'));}
      if(p.description)content.append(el('p',p.description,'project-description'));
      if(p.credits)content.append(el('p',p.credits,'credits'));
      if(p.reportUrl){const reportLink=link('Lien vers la version complète de ce rapport d’études',p.reportUrl,'report-link');reportLink.target='_blank';reportLink.rel='noopener noreferrer';content.append(reportLink);}
      const grid=el('div',null,'detail-grid');
      const makeFigure=pic=>{const fig=el('figure');const btn=el('button');btn.type='button';btn.setAttribute('aria-label','Agrandir : '+pic.label);const img=el('img',null,'detail-image');img.src=pic.src;img.alt=pic.label;btn.append(img);btn.addEventListener('click',()=>zoom(pic));fig.append(btn);return fig;};
      if(p.id==='62-logements'){
        grid.classList.add('project-gallery-grid');
        const detailOrder=['s5-2.jpg','s5-3.jpg','s5-4.jpg','s5-5-crop.jpg','s5-6.jpg','s5-7.jpg','s5-8.jpg','s5-9-crop.jpg','photo-01.jpg','photo-02.jpg','photo-03.jpg','photo-04.jpg'];
        detailOrder.map(name=>p.images.find(pic=>pic.src.endsWith('/'+name))).filter(Boolean).forEach(pic=>grid.append(makeFigure(pic)));
      }else if(p.id==='panorama'){
        grid.classList.add('project-gallery-grid');
        p.images.slice(1).forEach(pic=>grid.append(makeFigure(pic)));
      }else if(p.id==='cite-de-l-aprentissage'){
        grid.classList.add('project-gallery-grid');
        p.images.forEach(pic=>grid.append(makeFigure(pic)));
      }else if(p.id==='rapport-etudes-licence'){
        grid.classList.add('project-gallery-grid');
        p.images.forEach(pic=>grid.append(makeFigure(pic)));
      }else if(p.type==='Projet d’architecture'){
        grid.classList.add('project-gallery-grid');
        if(p.id==='tissage'){
          grid.classList.add('three-column-grid');
          p.images.slice(0,-1).forEach(pic=>grid.append(makeFigure(pic)));
        }else if(p.id==='centre-culturel-des-arts'){
          p.images.filter(pic=>!['s4-1.jpg','s4-6.jpg','photo-02.jpg','photo-05.jpg'].some(name=>pic.src.endsWith('/'+name))).forEach(pic=>grid.append(makeFigure(pic)));
        }else p.images.forEach(pic=>grid.append(makeFigure(pic)));
      }else p.images.forEach(pic=>grid.append(makeFigure(pic)));
      content.append(grid);
      document.title=p.title+' — Erik Sosyan';
    }else{content.append(el('h1','Page introuvable'));}
  }
  window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
  render();
})();
