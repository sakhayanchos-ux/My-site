'use strict';
// Each club activity opens a self-contained detail dialog with real photographs.
const clubDialog=el('club-dialog');
const clubContent=el('club-dialog-content');
const scanMessage='Здравствуйте, Сахаяна! Хочу записаться на сканирование состава тела. Подскажите, когда можно прийти?';
const clubMap='https://yandex.ru/maps/?text='+encodeURIComponent('Якутск, ул. Ойунского, 8Г');
const CLUB_DETAILS={
  consult:{
    title:'Консультация по питанию',
    image:photoUrl('tanita-1'),
    intro:'Первый шаг — познакомиться, понять ваши привычки и обсудить, что вам подходит. Не нужно заранее разбираться в питании или продукции.',
    label:'Записаться на сканирование состава тела',message:scanMessage,
    heading:'Как проходит встреча',
    steps:[
      ['Знакомство','Расскажите о своём режиме дня, питании, активности и целях. Обсудим, с чего вам удобно начать.'],
      ['Сканирование состава тела','Измеряем массу тела и смотрим доступные на приборе ориентировочные показатели: жировую и мышечную массу, содержание воды в организме.'],
      ['Замеры и фото','По желанию фиксируем исходные замеры. Фото делаем только с вашего согласия для личного отслеживания изменений.'],
      ['Питьевой режим и питание','Обсуждаем, сколько воды вы обычно пьёте, как организованы приёмы пищи и какие повседневные привычки можно сделать удобнее.'],
      ['Вопросы и дальнейшие шаги','Разбираем полученные показатели, отвечаем на вопросы и выбираем подходящий формат поддержки.']
    ],
    note:'Показатели состава тела ориентировочные и зависят в том числе от приборов и условий измерения. Сканирование не заменяет медицинскую диагностику. Условия и подготовку к измерению уточните при записи.',
    visit:true
  },
  club:{
    title:'Знакомство с клубом',
    image:photoUrl('club-meeting'),
    intro:'PROTEIN STUDIO — место для общения, знакомства со сбалансированным питанием и активным образом жизни. Первый визит поможет понять, подходит ли вам наш формат.',
    label:'Записаться на знакомство',message:'Здравствуйте, Сахаяна! Хочу прийти познакомиться с PROTEIN STUDIO. Когда удобно?',
    heading:'Что вас ждёт',
    steps:[
      ['Знакомство с пространством','Покажем клуб, расскажем о нашем утреннем формате и познакомим с командой.'],
      ['Общение и полезные привычки','Обсудим, как проходит обычное посещение клуба, что мы делаем вместе и как можно участвовать.'],
      ['Встречи и активности','У нас бывают дружеские встречи, прогулки, тематические мероприятия, командные игры и квизы.'],
      ['Выбор формата','Расскажем про консультации, абонементы и марафоны. Вы сможете задать вопросы перед тем, как принять решение.']
    ],
    visit:true, related:[['consult','Консультация и сканирование состава тела'],['passes','Посмотреть абонементы'],['events','Городские мероприятия и поездки']]
  },
  passes:{
    title:'Клубные абонементы',
    image:photoUrl('breakfast'),
    intro:'Выберите количество дней посещения. Если вы впервые в клубе, можно начать с одного дня.',
    label:'Записаться в клуб',message:'Здравствуйте, Сахаяна! Хочу уточнить условия абонемента PROTEIN STUDIO и записаться на посещение.',
    heading:'Стоимость абонементов',
    visit:true
  },
  marathon:{
    title:'Марафоны полезных привычек',
    image:photoUrl('fitness-session'),
    intro:'Формат для тех, кому легче постепенно выстраивать привычки вместе с единомышленниками.',
    label:'Узнать о ближайшем марафоне',message:'Здравствуйте, Сахаяна! Хочу узнать о ближайшем марафоне полезных привычек, его формате и условиях участия.',
    heading:'Чем занимаемся',
    steps:[
      ['Повседневные привычки','Обсуждаем сбалансированное питание, питьевой режим, движение и отдых.'],
      ['Поддержка','Общаемся с участниками, делимся опытом и отмечаем собственные успехи.'],
      ['Задания и встречи','Формат и расписание активностей зависят от выбранного марафона.'],
      ['Как присоединиться','Напишите мне, чтобы узнать ближайшую дату, продолжительность, стоимость и правила участия.']
    ],
    related:[['club','Знакомство с клубом'],['events','Городские мероприятия и поездки']]
  },
  album:{
    title:'Фотоальбом клуба',image:photoUrl('outdoor-team'),
    intro:'Живые моменты PROTEIN STUDIO: встречи, тренировки, городские события, поездки и личные фотоистории.',
    label:'Записаться на знакомство',message:'Здравствуйте, Сахаяна! Хочу познакомиться с PROTEIN STUDIO. Подскажите, когда можно прийти?'
  },
  events:{
    title:'Мероприятия и активный отдых',
    image:photoUrl('celebration'),
    intro:'Жизнь PROTEIN STUDIO не ограничивается стенами клуба. Мы участвуем в городских мероприятиях Якутска, спортивных и творческих событиях, встречаемся с единомышленниками, путешествуем и развиваемся вместе.',
    label:'Узнать о ближайшем мероприятии',message:'Здравствуйте, Сахаяна! Хочу узнать о ближайших городских мероприятиях, поездках и условиях участия.',
    heading:'Наши мероприятия и поездки',
    steps:[
      ['Городские конкурсы и праздники','«Мисс Herbalife», «Две звезды» — яркие события, выступления, творчество и новые знакомства.'],
      ['Спортивные мероприятия','Летняя спартакиада, фит-диско и активные встречи с единомышленниками.'],
      ['Школа лидеров и промоушены','Обучающие встречи, обмен опытом, командные программы и мотивационные мероприятия.'],
      ['Путешествия и выезды','Совместные поездки, прогулки, путешествия и отдых за пределами клуба.'],
      ['Игры и квизы','Музыкальные и интеллектуальные игры, командные соревнования и тематические события.'],
      ['Как присоединиться','Напишите мне, чтобы узнать, какое мероприятие будет следующим, где оно пройдёт и как принять участие.']
    ],
    draw:true
  }
};
let clubPriorFocus=null;
function clubCTA(label,message,cls='button dark club-cta'){
  const a=make('a',cls,label);a.href=wa(message);a.target='_blank';a.rel='noopener noreferrer';return a;
}
function clubSection(title){
  const sec=make('section','club-detail-section');sec.append(make('h3',null,title));return sec;
}
function clubLocation(){
  const sec=clubSection('Где находится клуб');
  sec.append(make('p',null,'Якутск, ул. Ойунского, 8Г, кабинет 10'),make('p','club-hours','Пн–сб · 07:30–11:30'));
  const a=make('a','button outline','Открыть адрес на карте');a.href=clubMap;a.target='_blank';a.rel='noopener noreferrer';sec.append(a);return sec;
}
function renderClubDetail(key){
  const d=CLUB_DETAILS[key];if(!d)return;
  const intro=make('div','club-detail-intro');
  const title=make('h2',null,d.title);title.id='club-dialog-title';
  const picture=make('figure','club-detail-cover');
  const photo=make('img');photo.src=d.image;photo.alt='';picture.append(photo);
  const top=make('div','club-detail-header');
  top.append(title,make('p',null,d.intro),clubCTA(d.label,d.message));
  intro.append(top,picture);
  const blocks=[intro];
  if(key==='marathon')blocks.push(renderClubPhotos(['stories'],'Результаты участников: до и после'));
  if(d.steps){
    const sec=clubSection(d.heading),list=make('div','club-steps');
    d.steps.forEach(([heading,body])=>{const step=make('div','club-step');step.append(make('h4',null,heading),make('p',null,body));list.append(step)});
    sec.append(list);
    if(d.note)sec.append(make('p','club-detail-note',d.note));
    blocks.push(sec);
  }
  if(key==='passes'){
    const sec=clubSection(d.heading),grid=make('div','pass-grid club-pass-grid');
    renderPasses(grid);
    const cartBtn=make('button','button outline club-cart-open','Открыть корзину');
    cartBtn.type='button';
    cartBtn.addEventListener('click',()=>{
      const focus=clubPriorFocus;
      clubDialog.addEventListener('close',()=>openCart(focus),{once:true});
      clubDialog.close();
    });
    sec.append(grid,cartBtn,make('p','club-detail-note','Условия посещения и срок действия абонемента уточните при записи.'));
    blocks.push(sec);
  }
  const galleryGroups={consult:['consult'],club:['meetings'],passes:['meetings'],marathon:['sport'],events:['events','travel','sport']};
  if(key==='album')blocks.push(renderClubAlbum());
  else if(galleryGroups[key])blocks.push(renderClubPhotos(galleryGroups[key], key==='consult'?'Примеры показаний Tanita':'Фото из жизни клуба'));
  if(d.draw){
    const sec=clubSection('Розыгрыши');
    sec.append(make('p',null,'Условия, даты, призы и порядок выбора победителей зависят от конкретного розыгрыша. Напишите мне, чтобы узнать, какие розыгрыши сейчас проходят и каковы условия участия.'));
    sec.append(clubCTA('Узнать условия и участвовать','Здравствуйте, Сахаяна! Хочу узнать, проходит ли сейчас розыгрыш. Пришлите, пожалуйста, условия, сроки и информацию о том, как участвовать.','button outline'));
    blocks.push(sec);
  }
  if(d.visit)blocks.push(clubLocation());
  if(d.related){
    const sec=clubSection('Также в клубе');
    const list=make('div','club-related');
    d.related.forEach(([id,label])=>{const b=make('button','club-related-link',label);b.type='button';b.addEventListener('click',()=>renderClubDetail(id));list.append(b)});
    sec.append(list);blocks.push(sec);
  }
  const action=make('div','club-detail-bottom');action.append(clubCTA(d.label,d.message),make('p','club-detail-note','Откроется WhatsApp с готовым сообщением. Отправьте его, чтобы договориться о встрече или участии.'));
  blocks.push(action);
  clubContent.replaceChildren(...blocks);clubDialog.scrollTop=0;
}
function openClubDetail(key,trigger){
  if(!CLUB_DETAILS[key])return;
  clubPriorFocus=trigger||document.activeElement;
  renderClubDetail(key);
  if(!clubDialog.open)clubDialog.showModal();
  document.body.style.overflow='hidden';
  el('close-club-dialog').focus({preventScroll:true});
}
document.querySelectorAll('[data-club-open]').forEach(trigger=>trigger.addEventListener('click',e=>{
  e.preventDefault();openClubDetail(trigger.dataset.clubOpen,trigger);
}));
el('close-club-dialog').addEventListener('click',()=>clubDialog.close());
clubDialog.addEventListener('click',e=>{if(e.target===clubDialog)clubDialog.close()});
clubDialog.addEventListener('close',()=>{
  if(!dlg.open&&!cartDialog.open)document.body.style.overflow='';
  clubPriorFocus?.focus({preventScroll:true});
});
