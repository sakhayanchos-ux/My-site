'use strict';
const CLUB_PHOTOS={
  meetings:[
    ['club-meeting','Дружеская встреча','Встречи'],
    ['breakfast','Один из наших завтраков и перекус','Встречи'],
    ['cooking-masterclass','Кулинарный мастер-класс','Встречи'],
    ['flower-event','Тематическая фотосессия','Встречи'],
  ],
  sport:[
    ['fitness-session','Совместная тренировка','Тренировки'],
    ['fitness-team','После занятия','Тренировки'],
    ['stadium-activity','Спортивное мероприятие на стадионе','Тренировки'],
    ['stadium-stand','Площадка спортивного мероприятия','Тренировки'],
  ],
  events:[
    ['celebration','Новогоднее мероприятие и награждение','Мероприятия'],
    ['client-day','День клиента','Мероприятия'],
    ['dance-event','Активности на городском мероприятии','Мероприятия'],
    ['stage-performance','Выступление на сцене','Мероприятия'],
    ['stage-demonstration','Мастер-класс на сцене','Мероприятия'],
  ],
  travel:[
    ['outdoor-walk','Совместная прогулка','Поездки'],
    ['outdoor-team','Встреча на свежем воздухе','Поездки'],
    ['themed-trip','Тематическая поездка','Поездки'],
    ['travel-shore','Отдых у воды','Поездки'],
    ['travel-waterfront','Время для путешествий','Поездки'],
    ['travel-selfie','Моменты из поездок','Поездки'],
  ],
  consult:[
    ['tanita-1','Tanita · показатели энергии и возраста','Консультация'],
    ['tanita-2','Tanita · вес и процент жира','Консультация'],
  ],
  stories:[
    ['story-01','До и после · лица скрыты','Фотоистории'],
    ['story-02','До и после · лица скрыты','Фотоистории'],
    ['story-03','До и после · лица скрыты','Фотоистории'],
    ['story-04','До и после · лица скрыты','Фотоистории'],
  ]
};
const CLUB_ALBUM_GROUPS=[['meetings','Встречи'],['sport','Тренировки'],['events','Мероприятия'],['travel','Поездки'],['consult','Консультация'],['stories','До и после']];
const photoDialog=el('club-photo-dialog');
let photoSet=[],photoIndex=0,photoTrigger=null;
const photoUrl=(id)=>'assets/club-photos/'+id+'.webp';
function showClubPhoto(){
  const item=photoSet[photoIndex];if(!item)return;
  const img=el('club-photo-full');img.src=photoUrl(item[0]);img.alt=item[1];
  el('club-photo-caption').textContent=item[1];
  el('club-photo-count').textContent=(photoIndex+1)+' из '+photoSet.length;
  el('club-photo-prev').disabled=photoIndex===0;
  el('club-photo-next').disabled=photoIndex===photoSet.length-1;
}
function changeClubPhoto(offset){const next=photoIndex+offset;if(next>=0&&next<photoSet.length){photoIndex=next;showClubPhoto()}}
function openClubPhoto(items,index,trigger){photoSet=items;photoIndex=index;photoTrigger=trigger;showClubPhoto();photoDialog.showModal();el('close-club-photo').focus({preventScroll:true})}
el('close-club-photo').addEventListener('click',()=>photoDialog.close());
el('club-photo-prev').addEventListener('click',()=>changeClubPhoto(-1));
el('club-photo-next').addEventListener('click',()=>changeClubPhoto(1));
photoDialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();changeClubPhoto(-1)}if(e.key==='ArrowRight'){e.preventDefault();changeClubPhoto(1)}});
photoDialog.addEventListener('click',e=>{if(e.target===photoDialog)photoDialog.close()});
photoDialog.addEventListener('close',()=>{photoTrigger?.focus({preventScroll:true});photoTrigger=null});
function clubPhotoGrid(items){
  const grid=make('div','club-photo-grid');
  items.forEach((item,index)=>{
    const b=make('button','club-photo-thumb');b.type='button';b.setAttribute('aria-label','Увеличить фото: '+item[1]);b.setAttribute('aria-haspopup','dialog');
    const img=make('img');img.src=photoUrl(item[0]);img.alt='';img.loading='lazy';img.decoding='async';
    b.append(img,make('span','club-photo-label',item[1]));b.addEventListener('click',()=>openClubPhoto(items,index,b));grid.append(b);
  });
  return grid;
}
function clubStoryNote(){return make('p','club-detail-note','Личные фотографии в разные моменты времени, без обещания аналогичного результата и без указания эффекта конкретной продукции. Лица скрыты.')}
function renderClubPhotos(groups,title='Фотографии'){
  const sec=clubSection(title);if(groups.includes('stories'))sec.append(clubStoryNote());sec.append(clubPhotoGrid(groups.flatMap(g=>CLUB_PHOTOS[g]||[])));return sec;
}
function renderClubAlbum(){
  const sec=clubSection('Фотографии из жизни клуба'),tabs=make('div','club-album-tabs'),panel=make('div','club-album-panel');
  function select(key){
    const active=CLUB_PHOTOS[key]||[];
    tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===key)));
    panel.replaceChildren();
    if(key==='stories')panel.append(clubStoryNote());
    panel.append(clubPhotoGrid(active));
  }
  CLUB_ALBUM_GROUPS.forEach(([key,label])=>{const b=make('button','club-album-tab',label);b.type='button';b.dataset.group=key;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>select(key));tabs.append(b)});
  sec.append(tabs,panel);select('meetings');return sec;
}
