/* Review-only navigation shared by the gallery and its regression checks. */
(function(root){
 function reduce(state,action,entries){
  const next={...state,dialogs:[...state.dialogs]};
  if(action.type==='close'){next.dialogs.pop();return next;}
  if(action.type==='theme'){next.theme=action.theme;next.dialogs=[];return next;}
  if(action.type==='platform'){next.platform=action.platform;return next;}
  if(action.type==='open'){
   const entry=entries.find(e=>e.id===action.id&&e.platform===next.platform&&e.theme===next.theme);
   if(!entry)throw Error('Unknown review target '+action.id);
   if(entry.composition==='dialog'){
    if(action.fromList){next.id=entry.returnTo||'dashboard';next.dialogs=[];}
    next.dialogs.push(entry.id);
   }else{next.id=entry.id;next.dialogs=[];}
   return next;
  }
  throw Error('Unknown navigation action '+action.type);
 }
 if(typeof module==='object'&&module.exports)module.exports={reduce};else root.reviewNavigation={reduce};
})(typeof window==='object'?window:globalThis);
