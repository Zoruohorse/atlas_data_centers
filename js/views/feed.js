import {quarterLabel} from '../chronology.js';
import {article,button,countryLabel,element} from '../ui.js';
import {radarStages} from '../model.js';

export const FEED_PAGE_SIZE=12;
const sessions=new WeakMap();

// Le fil reste indépendant du pays sélectionné et du type d'événement.
export function feedRows(atlas,state){
 return atlas.filter({...state,eventType:''},[...atlas.data.regulations,...atlas.data.events]);
}
export function paginateFeed(rows,requestedPage=1){
 const pageCount=Math.max(1,Math.ceil(rows.length/FEED_PAGE_SIZE));
 const page=Math.min(pageCount,Math.max(1,Number.isFinite(requestedPage)?Math.trunc(requestedPage):1));
 const offset=(page-1)*FEED_PAGE_SIZE;
 const items=rows.slice(offset,offset+FEED_PAGE_SIZE);
 return {page,pageCount,items,total:rows.length,start:items.length?offset+1:0,end:offset+items.length};
}
export function feedPageNumbers(page,pageCount){
 if(pageCount<=7)return Array.from({length:pageCount},(_,i)=>i+1);
 const selected=new Set([1,pageCount,page-1,page,page+1]);
 if(page<=3){selected.add(2);selected.add(3);}
 if(page>=pageCount-2){selected.add(pageCount-1);selected.add(pageCount-2);}
 const nums=[...selected].filter(n=>n>=1&&n<=pageCount).sort((a,b)=>a-b);
 const result=[];
 for(const n of nums){
  if(result.length&&n-result.at(-1)>1){
   if(n-result.at(-1)===2)result.push(n-1);
   else result.push('…');
  }
  result.push(n);
 }
 return result;
}
function pagination(view,onPage){
 const nav=element('nav','','feed-pagination');
 nav.setAttribute('aria-label','Pagination des évolutions documentaires');
 const range=element('span',view.start+'–'+view.end+' sur '+view.total+' signaux','feed-page-range meta');
 range.setAttribute('role','status');
 nav.append(range);
 if(view.pageCount<=1)return nav;
 const controls=element('div','','feed-page-controls');
 const prev=button('‹ Précédent',()=>onPage(view.page-1),'feed-page-step');
 prev.disabled=view.page===1;
 prev.setAttribute('aria-label','Page précédente');
 controls.append(prev);
 for(const number of feedPageNumbers(view.page,view.pageCount)){
  if(typeof number!=='number'){const dots=element('span','…','feed-page-dots');dots.setAttribute('aria-hidden','true');controls.append(dots);continue;}
  const node=button(String(number),()=>onPage(number),'feed-page-number');
  node.setAttribute('aria-label','Page '+number);
  if(number===view.page)node.setAttribute('aria-current','page');
  controls.append(node);
 }
 const next=button('Suivant ›',()=>onPage(view.page+1),'feed-page-step');
 next.disabled=view.page===view.pageCount;
 next.setAttribute('aria-label','Page suivante');
 controls.append(next);
 nav.append(controls);return nav;
}
export function renderEuropeanFeed(target,atlas,state,actions){
 const open=target.querySelector('.feed-disclosure')?.open??true;
 const key=JSON.stringify([atlas.view,state.topic||'',state.cutoff||'']);
 let session=sessions.get(target);
 if(!session||session.key!==key){session={key,page:1,expanded:new Set()};sessions.set(target,session);}
 else for(const card of target.querySelectorAll('[data-record-id]')){
  if(card.querySelector('.document-disclosure')?.open)session.expanded.add(card.dataset.recordId);
  else session.expanded.delete(card.dataset.recordId);
 }
 const view=paginateFeed(feedRows(atlas,state),session.page);session.page=view.page;
 const details=element('details','','feed-disclosure');details.open=open;
 const heading=element('summary');
 heading.append(element('strong','Dernières évolutions '+(atlas.view==='world'?'mondiales':'européennes')),element('span',view.total+' signaux · '+(view.total?'Page '+view.page+'/'+view.pageCount+' · ':'')+(state.cutoff?'jusqu’au '+quarterLabel(state.cutoff):'base actuelle'),'meta'));
 details.append(heading);
 const grid=element('div','','feed-grid');
 for(const r of view.items){
  const card=article(atlas,r);
  card.querySelector('.document-disclosure').open=session.expanded.has(r.id);
  const location=element('div','','feed-country');
  if(r.scope==='eu')location.append(countryLabel('EU','Union européenne'));
  else if(r.countries.length===1)location.append(countryLabel(r.countries[0]));
  else location.textContent=r.countries.length+' pays'+(atlas.view==='world'?'':' européens');
  card.prepend(location);
  if(r.countries.length===1)card.append(button('Fiche pays',()=>{actions.country(r.countries[0],true,r.type?'events':radarStages.includes(r.stage)?'upcoming':'rules');document.getElementById('details').scrollIntoView({block:'start',behavior:'auto'});},'feed-country-link'));
  grid.append(card);
 }
 if(!view.total)grid.append(element('p','Aucune évolution documentée.','muted'));
 details.append(grid);
 if(view.total)details.append(pagination(view,page=>{
  if(page===session.page||page<1||page>view.pageCount)return;
  session.page=page;
  // Seul le fil est reconstruit : la carte et la fiche pays restent intactes.
  renderEuropeanFeed(target,atlas,state,actions);
  const summary=target.querySelector('.feed-disclosure>summary');
  summary?.focus({preventScroll:true});
  summary?.scrollIntoView({block:'start',behavior:'auto'});
 }));
 target.replaceChildren(details);
}
