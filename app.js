'use strict';
const CONTACT='79142609616';
const plural=(n,one,few,many)=>{const a=n%10,b=n%100;return a===1&&b!==11?one:a>=2&&a<=4&&(b<12||b>14)?few:many};
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const wa=message=>'https://wa.me/'+CONTACT+'?text='+encodeURIComponent(message);
function setupLinks(root=document){root.querySelectorAll('[data-wa]').forEach(x=>{x.href=wa(x.dataset.wa);x.target='_blank';x.rel='noopener noreferrer'})}
setupLinks();
const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('navlinks');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(x=>x.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню')}));
const categories=['Все',...new Set(PROGRAMS.map(p=>p.category))];
const state={category:'Все',q:'',sort:'featured',limit:12};
const el=id=>document.getElementById(id);
let priorFocus=null;
function make(tag,cls,value){let e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e}
function meta(key){const [title,desc,pid,sku]=PROGRAM_PRODUCTS[key];const product=PRODUCTS.find(p=>p.id===pid);const variants=product?.variants.filter(v=>!sku||v.sku===sku)||[];return {title,desc,product,variants}}
function normalize(s){return s.toLocaleLowerCase('ru').replaceAll('ё','е').replace(/[-–—]/g,'')}
function picture(p,box){let i=make('img');i.src=p.image;i.alt=p.title+' — иллюстрация из официального каталога';i.loading='lazy';i.referrerPolicy='no-referrer';i.addEventListener('error',()=>{const fallback=p.items.map(meta).find(x=>x.product?.image);if(fallback){i.src=fallback.product.image;i.alt='Один из продуктов программы: '+fallback.title;i.addEventListener('error',()=>{i.remove();box.append(make('span','program-img-label','Фото на официальном сайте'))},{once:true});box.append(make('span','program-img-label','Один из продуктов программы'))}else{i.remove();box.append(make('span','program-img-label','Фото на официальном сайте'))}},{once:true});box.append(i)}
function renderTabs(){el('tabs').replaceChildren(...categories.map(cat=>{let b=make('button','tab'+(cat===state.category?' active':''),cat);b.type='button';b.setAttribute('aria-pressed',String(cat===state.category));b.addEventListener('click',()=>{state.category=cat;state.limit=12;renderTabs();render()});return b}))}
function selectPrograms(){let q=normalize(state.q.trim());let result=PROGRAMS.filter(p=>(state.category==='Все'||state.category===p.category)&&(!q||normalize([p.title,p.category,p.desc,...p.items.map(k=>meta(k).title)].join(' ')).includes(q)));if(state.sort==='size')result.sort((a,b)=>b.items.length-a.items.length);if(state.sort==='name')result.sort((a,b)=>a.title.localeCompare(b.title,'ru'));return result}
function card(p){const article=make('article','product-card program-card');let visual=make('button','product-visual program-visual');visual.type='button';visual.setAttribute('aria-label','Подробнее: '+p.title);picture(p,visual);visual.addEventListener('click',()=>openDetail(p,visual));const body=make('div','product-body');body.append(make('div','category',p.category),make('h3',null,p.title),make('p','program-description',p.desc),make('p','program-count',p.tiers?(p.tiers[0].items.length+'–'+p.items.length+' продуктов · '+p.tiers.length+' комплектации'):(p.items.length+' '+plural(p.items.length,'продукт','продукта','продуктов'))));let b=make('button','button outline','Состав программы');b.type='button';b.addEventListener('click',()=>openDetail(p,b));body.append(b);article.append(visual,body);return article}
function render(){const result=selectPrograms();el('count').textContent='Найдено '+result.length+' '+plural(result.length,'программа','программы','программ');const grid=el('product-grid');if(!result.length){let empty=make('div','empty');empty.append(make('h3',null,'Ничего не найдено'),make('p',null,'Попробуйте другое название или выберите категорию «Все».'));grid.replaceChildren(empty)}else grid.replaceChildren(...result.slice(0,state.limit).map(card));el('more').hidden=result.length<=state.limit}
el('search').addEventListener('input',e=>{state.q=e.target.value;state.limit=12;render()});el('sort').addEventListener('change',e=>{state.sort=e.target.value;state.limit=12;render()});el('more').addEventListener('click',()=>{state.limit+=12;render()});renderTabs();render();
const dlg=el('product-dialog');
function officialPhoto(key,cls='composition-photo',eager=false){const m=meta(key),ref=PRODUCT_REFERENCES[key];if(!ref&&!m.product?.image)return null;const img=make('img',cls);img.src=ref?IBASE+'resize_cache/'+ref[0]+'/180_245_1/'+ref[1]:m.product.image;img.alt='Пример упаковки: '+m.title;img.loading=eager?'eager':'lazy';img.referrerPolicy='no-referrer';img.addEventListener('error',()=>{if(m.product?.image&&img.src!==new URL(m.product.image,location.href).href)img.src=m.product.image;else img.remove()},{once:true});return img}
function productRow(k,p){const m=meta(k),row=make('li','composition-row');const img=officialPhoto(k);if(img)row.append(img);const info=make('div','composition-info');info.append(make('strong',null,m.title),make('p',null,m.desc));if(m.variants.length){const prices=[...new Set(m.variants.map(v=>v.price))];info.append(make('span','composition-price',(prices.length>1?'от ':'')+money(Math.min(...prices))))}else info.append(make('span','composition-price','Стоимость уточняется'));const detail=make('button','composition-source composition-detail','Подробнее о продукте');detail.type='button';detail.addEventListener('click',()=>openProductDetail(k,p,detail));info.append(detail);row.append(info);return row}
function openProductDetail(key,program,trigger){const m=meta(key),d=PRODUCT_DETAILS[key]||{summary:m.desc,ingredients:[]};const previousScroll=dlg.scrollTop,previousContent=el('dialog-content').firstElementChild;const wrapper=make('div','individual-product');const back=make('button','product-back','К программе «'+program.title+'»');back.type='button';back.addEventListener('click',()=>{el('dialog-content').replaceChildren(previousContent);dlg.scrollTop=previousScroll;trigger.focus({preventScroll:true})});wrapper.append(back);const top=make('div','individual-top');const photoBox=make('div','individual-photo');const img=officialPhoto(key,'individual-img',true);if(img)photoBox.append(img);else photoBox.append(make('span','composition-note','Изображение уточняется'));const info=make('div','individual-info');const cat=make('p','category',program.title);const title=make('h2',null,m.title);title.id='dialog-title';const intro=make('p','individual-summary',d.summary);info.append(cat,title,intro);if(m.variants.length){const prices=m.variants.map(v=>v.price);const price=make('p','individual-price',(new Set(prices).size>1?'от ':'')+money(Math.min(...prices)));info.append(price)}else info.append(make('p','individual-price-note','Актуальная стоимость уточняется.'));top.append(photoBox,info);wrapper.append(top);if(d.ingredients.length){const box=make('section','individual-section');box.append(make('h3',null,'Основные компоненты'));const list=make('ul','ingredient-list');d.ingredients.forEach(x=>list.append(make('li',null,x)));box.append(list);if(d.note)box.append(make('p','individual-note',d.note));wrapper.append(box)}if(m.variants.length){const box=make('section','individual-section');box.append(make('h3',null,m.variants.length>1?'Варианты и розничные цены':'Упаковка и розничная цена'));const variants=make('div','individual-variants');m.variants.forEach(v=>{const line=make('label','individual-variant variant-option');const radio=make('input');radio.type='radio';radio.name='product-variant';radio.value=v.sku;radio.checked=m.variants.length===1;line.append(radio,make('span',null,v.name),make('strong',null,money(v.price)));variants.append(line)});box.append(variants);wrapper.append(box)}const consultation=productCartAction(key,m,wrapper);if(BAA_PRODUCTS.has(key))wrapper.append(make('p','individual-note','БАД. Не является лекарственным средством.'));wrapper.append(consultation);el('dialog-content').replaceChildren(wrapper);dlg.scrollTop=0;back.focus({preventScroll:true})}
function openDetail(p,btn){
  priorFocus=btn;
  const grid=make('div','program-dialog-grid'),top=make('div','program-dialog-top'),photo=make('div','dialog-photo program-dialog-photo'),content=make('div','program-intro');
  picture(p,photo);
  const cat=make('div','category',p.category),title=make('h2',null,p.title);
  title.id='dialog-title';
  content.append(cat,title,make('p',null,p.desc));
  top.append(photo,content);
  const list=make('ul','composition-list'),heading=make('h3','composition-heading','Что входит в программу');
  let selectedTier=p.tiers?.[0]||null;
  function renderComposition(){
    const items=selectedTier?.items||p.items;
    list.replaceChildren(...items.map(k=>productRow(k,p)));
    heading.textContent='Состав программы · '+items.length+' '+plural(items.length,'продукт','продукта','продуктов');
  }
  if(p.tiers){
    const choice=make('div','program-choice-top');
    const label=make('label','program-choice','Комплектация');
    const select=make('select');
    select.id='program-tier-select';
    select.setAttribute('aria-label','Комплектация');
    p.tiers.forEach(t=>{const op=make('option',null,t.label);op.value=t.label;select.append(op)});
    select.value=selectedTier.label;
    select.addEventListener('change',()=>{selectedTier=p.tiers.find(t=>t.label===select.value)||p.tiers[0];renderComposition()});
    label.append(select);choice.append(label);grid.append(choice);
  }
  renderComposition();
  const request=programCartAction(p,()=>selectedTier?.label||'');
  grid.append(top,heading,list,request);
  el('dialog-content').replaceChildren(grid);dlg.showModal();dlg.scrollTop=0;document.body.style.overflow='hidden';el('close-dialog').focus();
}
el('close-dialog').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>{document.body.style.overflow='';priorFocus?.focus()});
document.querySelectorAll('[data-category-jump]').forEach(link=>link.addEventListener('click',()=>{state.category=link.dataset.categoryJump;state.q='';state.limit=12;el('search').value='';renderTabs();render()}));
