'use strict';
// Browser-local cart. No personal information, payment or submitted order is stored.
const CART_KEY='protein-studio-cart-v1';
const PASSES=[{days:1,price:550},{days:3,price:1500},{days:10,price:4500},{days:30,price:10500}];
const DISCOUNTS={pc:'Привилегированный клиент — 15%',partner:'Независимый партнёр — 25%'};
const cartDialog=el('cart-dialog');
let cart={items:[],discount:''},cartPriorFocus=null;
try{
  const saved=JSON.parse(localStorage.getItem(CART_KEY)||'null');
  if(saved&&Array.isArray(saved.items)){
    cart.items=saved.items.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&['product','program','pass'].includes(x.kind)&&Number.isInteger(x.qty)&&x.qty>0&&(x.price===null||(Number.isFinite(x.price)&&x.price>=0))).map(x=>({...x,qty:Math.min(x.qty,99)}));
    cart.discount=Object.hasOwn(DISCOUNTS,saved.discount)?saved.discount:'';
  }
}catch{}
function saveCart(){try{localStorage.setItem(CART_KEY,JSON.stringify(cart))}catch{}}
function cartQuantity(){return cart.items.reduce((n,x)=>n+x.qty,0)}
function updateCart(){
  const n=cartQuantity();
  el('cart-count').textContent=n;
  el('cart-toggle').setAttribute('aria-label','Корзина, '+n+' '+plural(n,'позиция','позиции','позиций')+(cart.discount?', заявка на скидку':''));
  el('cart-toggle').classList.toggle('has-discount',!!cart.discount);
  saveCart();
}
function addCart(item){
  const old=cart.items.find(x=>x.id===item.id);
  if(old)old.qty=Math.min(old.qty+1,99);
  else cart.items.push({...item,qty:1});
  updateCart();
  if(cartDialog.open)renderCart();
}
function button(label,cls,click){
  const b=make('button',cls,label);b.type='button';b.addEventListener('click',click);return b;
}
function markAdded(b){
  const initial=b.dataset.label||b.textContent;b.dataset.label=initial;
  b.textContent='Добавлено ✓';clearTimeout(b._timer);
  b._timer=setTimeout(()=>{b.textContent=initial},1250);
}
function addActions(label,choose){
  const row=make('div','order-action cart-order-action');
  const add=button(label,'button dark',()=>{const item=choose();if(!item)return;addCart(item);markAdded(add);open.hidden=false;status.textContent='В корзине: '+cartQuantity()+' '+plural(cartQuantity(),'позиция','позиции','позиций')});
  const open=button('Открыть корзину','button outline',()=>openCart(open));
  open.hidden=!cart.items.length&&!cart.discount;
  const status=make('span','visually-hidden');status.setAttribute('aria-live','polite');
  row.append(add,open,status);return{row,add};
}
function productCartAction(key,m,wrapper){
  const action=addActions('В корзину',()=>{
    const v=m.variants.length===1?m.variants[0]:m.variants.find(x=>x.sku===wrapper.querySelector('input[name="product-variant"]:checked')?.value);
    if(m.variants.length&&!v)return null;
    return {kind:'product',id:'product:'+(v?.sku||key),name:v?.name||m.title,price:v?.price??null,sku:v?.sku||''};
  });
  if(m.variants.length>1){
    const hint=make('p','selection-hint','Выберите вкус или упаковку, чтобы добавить продукт.');
    action.add.disabled=true;
    wrapper.addEventListener('change',e=>{if(e.target.name==='product-variant'){action.add.disabled=false;hint.hidden=true}});
    const box=make('div','cart-action-box');box.append(hint,action.row);return box;
  }
  return action.row;
}
function programCartAction(p,getChoice){
  const container=make('div','cart-action-box');
  container.append(make('p','selection-hint','Стоимость программы зависит от выбранного состава.'));
  const action=addActions('Добавить программу',()=>{
    const choice=getChoice?.()||'';
    return {kind:'program',id:'program:'+p.id+':'+choice,name:p.title+(choice?' — '+choice:''),price:null};
  });
  container.append(action.row);return container;
}
function chooseDiscount(value,trigger){
  cart.discount=value;updateCart();openCart(trigger);
}
function openCart(trigger){
  if(!cartDialog.open){cartPriorFocus=trigger||document.activeElement;renderCart();cartDialog.showModal();document.body.style.overflow='hidden';el('close-cart').focus()}
  else renderCart();
}
function cartText(){
  const lines=['Здравствуйте, Сахаяна! Хочу обсудить выбранные позиции в PROTEIN STUDIO.'];
  if(cart.items.length){
    lines.push('','Мой список:');
    cart.items.forEach((x,i)=>lines.push((i+1)+'. '+(x.kind==='program'?'Программа: ':x.kind==='pass'?'Абонемент: ':'')+x.name+' × '+x.qty+(x.price===null?' — стоимость уточнить':' — '+money(x.price*x.qty))+(x.sku?' (арт. '+x.sku+')':'')));
    const total=cart.items.reduce((sum,x)=>sum+(x.price??0)*x.qty,0);
    if(cart.items.some(x=>x.price!==null))lines.push('','Сумма позиций с указанной ценой: '+money(total));
    if(cart.items.some(x=>x.price===null))lines.push('Стоимость остальных позиций нужно уточнить.');
  }
  if(cart.discount)lines.push('','Также интересует оформление скидки: '+DISCOUNTS[cart.discount]+'.');
  lines.push('','Подскажите, пожалуйста, как оформить и уточнить актуальные условия.');
  return lines.join('\n');
}
function modify(id,delta){
  const item=cart.items.find(x=>x.id===id);if(!item)return;
  item.qty=Math.min(99,item.qty+delta);
  if(item.qty<=0)cart.items=cart.items.filter(x=>x.id!==id);
  updateCart();renderCart();
}
function renderCart(){
  const wrap=el('cart-content');wrap.replaceChildren();
  if(!cart.items.length){
    const empty=make('div','cart-empty');empty.append(make('h3',null,'Пока нет выбранных позиций'),make('p',null,'Добавьте продукты, программы или абонементы, чтобы обсудить их вместе.'));
    wrap.append(empty);
  }else{
    const list=make('ul','cart-items');
    cart.items.forEach(x=>{
      const row=make('li','cart-item'),left=make('div','cart-item-main');
      left.append(make('span','cart-item-category',x.kind==='pass'?'Абонемент':x.kind==='program'?'Программа':'Продукт'),make('strong',null,x.name),make('span','cart-unit',x.price===null?'Стоимость уточняется':money(x.price)+' за ед.'));
      const qty=make('div','cart-qty');
      const minus=button('−','qty-btn',()=>modify(x.id,-1)),plus=button('+','qty-btn',()=>modify(x.id,1));
      minus.setAttribute('aria-label','Уменьшить количество: '+x.name);plus.setAttribute('aria-label','Увеличить количество: '+x.name);plus.disabled=x.qty>=99;
      qty.append(minus,make('span',null,x.qty),plus);
      const remove=button('Удалить','cart-remove',()=>{cart.items=cart.items.filter(i=>i.id!==x.id);updateCart();renderCart()});remove.setAttribute('aria-label','Удалить: '+x.name);
      const right=make('div','cart-item-end');right.append(make('strong','cart-line-price',x.price===null?'Уточнить':money(x.price*x.qty)),qty,remove);
      row.append(left,right);list.append(row);
    });
    wrap.append(list);
  }
  const section=make('section','cart-discount');
  section.append(make('h3',null,'Получение скидки'));
  const radio=make('select');radio.setAttribute('aria-label','Выбрать вариант получения скидки');
  [['','Без заявки на скидку'],...Object.entries(DISCOUNTS)].forEach(([v,t])=>{let op=make('option',null,t);op.value=v;radio.append(op)});
  radio.value=cart.discount;radio.addEventListener('change',()=>{cart.discount=radio.value;updateCart();renderCart()});section.append(radio);
  if(cart.discount)section.append(make('p','selection-hint','Добавлю запрос на оформление скидки к вашему сообщению.'));
  wrap.append(section);
  if(cart.items.length){
    const total=cart.items.reduce((sum,x)=>sum+(x.price??0)*x.qty,0),unknown=cart.items.some(x=>x.price===null);
    if(cart.items.some(x=>x.price!==null)){
      const totals=make('div','cart-total');totals.append(make('span',null,unknown?'Сумма известных цен':'Итого по указанным ценам'),make('strong',null,money(total)));wrap.append(totals);
    }
    if(unknown)wrap.append(make('p','selection-hint','Стоимость программ и позиций без цены уточним отдельно.'));
  }
  if(cart.items.length||cart.discount){
    const send=make('a','button dark cart-send','Отправить список в WhatsApp');send.href=wa(cartText());send.target='_blank';send.rel='noopener noreferrer';
    wrap.append(send,make('p','cart-help','Откроется готовое сообщение. Проверьте его и нажмите «Отправить» в WhatsApp. Это запрос на консультацию, не оплата или оформленный заказ.'));
    const copy=button('Скопировать список','cart-copy',async()=>{try{await navigator.clipboard.writeText(cartText());copy.textContent='Скопировано'}catch{const t=make('textarea');t.value=cartText();t.setAttribute('aria-label','Текст списка для копирования');wrap.append(t);t.select()}});wrap.append(copy);
  }
  wrap.append(button('Продолжить просмотр','button outline cart-continue',()=>cartDialog.close()));
}
el('cart-toggle').addEventListener('click',()=>openCart(el('cart-toggle')));
el('close-cart').addEventListener('click',()=>cartDialog.close());
cartDialog.addEventListener('click',e=>{if(e.target===cartDialog)cartDialog.close()});
cartDialog.addEventListener('close',()=>{document.body.style.overflow=dlg.open?'hidden':'';cartPriorFocus?.focus({preventScroll:true})});
document.querySelectorAll('.discount-select').forEach(b=>b.addEventListener('click',()=>chooseDiscount(b.dataset.discount,b)));
function renderPasses(target){
  target.replaceChildren(...PASSES.map(p=>{
    const c=make('article','pass-card');
    const days=p.days+' '+plural(p.days,'день','дня','дней');
    c.append(make('h3',null,days),make('p','pass-price',money(p.price)));
    const add=button('В корзину','button '+(p.days===30?'dark':'outline'),()=>{addCart({kind:'pass',id:'pass:'+p.days,name:days,price:p.price});markAdded(add)});
    c.append(add);return c;
  }));
}
updateCart();
