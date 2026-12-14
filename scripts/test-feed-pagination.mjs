import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createAtlas,collections} from '../js/model.js';
import {feedRows,paginateFeed,feedPageNumbers,renderEuropeanFeed,FEED_PAGE_SIZE} from '../js/views/feed.js';

const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
const data=Object.fromEntries(await Promise.all(collections.map(async key=>[key,await read('data/'+key+'.json')])));
const state={country:'',topic:'',cutoff:'',eventType:''};
assert.equal(FEED_PAGE_SIZE,12);
for(const geography of ['europe','world']){
 const atlas=createAtlas(data,await read('geo/'+geography+'.json'),geography);
 const expected=atlas.filter(state,[...data.regulations,...data.events]);
 const all=feedRows(atlas,state);
 assert.deepEqual(all,expected);
 assert.deepEqual(paginateFeed(all,1).items,expected.slice(0,12));
 const count=paginateFeed(all).pageCount;
 const restored=Array.from({length:count},(_,i)=>paginateFeed(all,i+1).items).flat();
 assert.deepEqual(restored,expected,'Toutes les entrées doivent être accessibles dans le même ordre');
 assert.equal(new Set(restored.map(r=>r.id)).size,restored.length,'Pas de doublon entre pages');
 assert(all.every((row,i)=>i===0||all[i-1].date>=row.date));
 assert.equal(paginateFeed(all,Infinity).page,1);
 assert.equal(paginateFeed(all,-7).page,1);
 assert.equal(paginateFeed(all,count+20).page,count);
 assert.equal(paginateFeed(all,count).end,all.length);
 assert.deepEqual(feedRows(atlas,{...state,country:'FR',eventType:'mobilisation'}),all);
 for(const selection of [{...state,topic:'grid'},{...state,cutoff:'2025-12-31'}]){
  const filtered=feedRows(atlas,selection);
  const pages=paginateFeed(filtered).pageCount;
  assert.deepEqual(Array.from({length:pages},(_,i)=>paginateFeed(filtered,i+1).items).flat(),atlas.filter(selection,[...data.regulations,...data.events]));
 }
 console.log(geography+' : '+all.length+' signaux, '+count+' pages, historique intégral.');
}
assert.deepEqual(paginateFeed([],5),{page:1,pageCount:1,items:[],total:0,start:0,end:0});
assert.deepEqual(paginateFeed(Array.from({length:13},(_,i)=>i),2),{page:2,pageCount:2,items:[12],total:13,start:13,end:13});
for(let count=1;count<=100;count++)for(let page=1;page<=count;page++){
 const numbers=feedPageNumbers(page,count).filter(n=>typeof n==='number');
 assert.equal(numbers[0],1);assert.equal(numbers.at(-1),count);assert(numbers.includes(page));
 assert(numbers.every((n,i)=>n>=1&&n<=count&&(!i||n>numbers[i-1])));
 assert(numbers.length<=7);
}

// DOM minimal : vérifie les vrais événements de clic et la conservation de l'état.
class Node {
 constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.attributes={};this.events={};this.open=false;this.textContent='';this.className='';}
 append(...nodes){this.children.push(...nodes.filter(n=>n instanceof Node));}
 prepend(...nodes){this.children.unshift(...nodes);}
 replaceChildren(...nodes){this.children=nodes;}
 setAttribute(key,value){this.attributes[key]=String(value);}
 addEventListener(key,fn){this.events[key]=fn;}
 focus(){this.focused=true;}
 scrollIntoView(){this.scrolled=true;}
 click(){if(!this.disabled)this.events.click?.();}
 get lastChild(){return this.children.at(-1);}
 querySelectorAll(selector){
  const match=n=>selector==='[data-record-id]'?!!n.dataset.recordId:selector.startsWith('.')?n.className.split(' ').includes(selector.slice(1)):n.tagName===selector;
  return this.children.flatMap(n=>[...(match(n)?[n]:[]),...n.querySelectorAll(selector)]);
 }
 querySelector(selector){
  if(selector==='.feed-disclosure>summary')return this.querySelector('.feed-disclosure')?.querySelector('summary');
  return this.querySelectorAll(selector)[0]??null;
 }
}
globalThis.document={createElement:tag=>new Node(tag)};
const atlas=createAtlas(data,await read('geo/europe.json'),'europe');
const target=new Node('section'),actions={country(){throw Error('La pagination ne doit pas changer le pays');}};
const render=(selection=state)=>renderEuropeanFeed(target,atlas,selection,actions);
const current=()=>target.querySelectorAll('.feed-page-number').find(n=>n.attributes['aria-current']==='page')?.textContent;
const visible=()=>target.querySelectorAll('[data-record-id]').map(n=>n.dataset.recordId);
const first=feedRows(atlas,state);
render();assert.equal(current(),'1');assert.deepEqual(visible(),first.slice(0,12).map(x=>x.id));
assert(target.querySelectorAll('.feed-page-step')[0].disabled);
target.querySelectorAll('[data-record-id]')[0].querySelector('.document-disclosure').open=true;
target.querySelectorAll('.feed-page-step')[1].click();assert.equal(current(),'2');assert.deepEqual(visible(),first.slice(12,24).map(x=>x.id));
assert(target.querySelector('.feed-disclosure>summary').scrolled);
render({...state,country:'FR'});assert.equal(current(),'2');
target.querySelectorAll('.feed-page-number').find(n=>n.textContent==='1').click();assert.equal(current(),'1');assert(target.querySelectorAll('[data-record-id]')[0].querySelector('.document-disclosure').open);
target.querySelectorAll('.feed-page-number').at(-1).click();assert.equal(current(),String(Math.ceil(first.length/12)));assert(target.querySelectorAll('.feed-page-step')[1].disabled);
render({...state,topic:'grid'});assert.equal(current(),'1');
render({...state,cutoff:'2025-12-31'});assert.equal(current(),'1');
render({...state,topic:'not-a-topic'});assert.equal(visible().length,0);assert.equal(target.querySelectorAll('.feed-page-controls').length,0);
delete globalThis.document;
console.log('Pagination du fil · navigation, filtres, limites et conservation de l’état OK.');
