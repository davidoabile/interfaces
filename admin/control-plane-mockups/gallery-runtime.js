/* Local SVG review behaviour. No infrastructure, authentication or network service calls. */
(()=>{
 const entries=window.reviewEntries,el=id=>document.getElementById(id),base=el('base'),overlay=el('overlay');
 const links=[...document.querySelectorAll('nav a')];
 let state={id:'dashboard',platform:'web',theme:'light',dialogs:[]},previous=[];
 function entry(id){return entries.find(e=>e.id===id&&e.platform===state.platform&&e.theme===state.theme);}
 function dispatch(action){previous.push(state);state=window.reviewNavigation.reduce(state,action,entries);render();}
 function decorate(object,popup){
  try{
   const doc=object.contentDocument;if(!doc)return;
   const root=doc.documentElement;root.setAttribute('width','100%');root.setAttribute('height','100%');
   if(popup)doc.getElementById('popup-background')?.setAttribute('display','none');
   doc.querySelectorAll('a[href]').forEach(a=>a.addEventListener('click',event=>{
    if(a.hasAttribute('data-review-close')){event.preventDefault();dispatch({type:'close'});return;}
    const url=new URL(a.getAttribute('href'),new URL(object.getAttribute('data'),location.href));
    const target=entries.find(e=>new URL(e.svg,location.href).href===url.href);
    if(!target){a.setAttribute('target','_blank');return;}
    event.preventDefault();
    if(target.theme!==state.theme){dispatch({type:'theme',theme:target.theme});return;}
    dispatch({type:'open',id:target.id});
   }));
   doc.addEventListener('keydown',event=>{if(event.key==='Escape'&&state.dialogs.length){event.preventDefault();dispatch({type:'close'});}});
  }catch(error){console.warn('SVG review access:',error.message);}
 }
 base.onload=()=>decorate(base,false);overlay.onload=()=>decorate(overlay,true);
 function render(){
  const current=entry(state.id);if(!current)throw Error('Missing current review screen');
  if(base.getAttribute('data')!==current.svg)base.setAttribute('data',current.svg);
  const popup=entry(state.dialogs.at(-1));overlay.hidden=!popup;
  if(popup){overlay.setAttribute('data',popup.svg);overlay.setAttribute('aria-label',popup.title);}
  el('platform').value=state.platform;el('theme').value=state.theme;
  document.querySelector('.stage').style.aspectRatio='1600/'+current.height;
  document.querySelector('.stage').style.width=el('fit').checked?'100%':'1600px';
  for(const a of links){a.href=state.platform+'/'+state.theme+'/'+a.dataset.id+'.svg';a.setAttribute('aria-current',String(a.dataset.id===(popup?.id||state.id)));}
 }
 for(const a of links)a.addEventListener('click',event=>{event.preventDefault();dispatch({type:'open',id:a.dataset.id,fromList:true});});
 el('theme').onchange=e=>dispatch({type:'theme',theme:e.target.value});
 el('platform').onchange=e=>dispatch({type:'platform',platform:e.target.value});
 el('fit').onchange=render;
 el('search').oninput=e=>{for(const a of links)a.hidden=!a.dataset.search.toLowerCase().includes(e.target.value.toLowerCase());};
 el('back').onclick=()=>{if(previous.length){state=previous.pop();render();}};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.dialogs.length)dispatch({type:'close'});});
 render();
})();
