// Program names and product line-ups: https://herbalife.ru/catalog-program/ (25.12.2026).
// Images are references to the source site, not re-hosted copies.
const PROGRAM_PRODUCTS = {
 f1:['Протеиновый коктейль Формула 1','Коктейль с белком, пищевыми волокнами, витаминами и минералами. Доступны разные вкусы.','p1'],
 aloe:['Растительный напиток Алоэ','Растительный концентрат на основе алоэ вера. Есть разные вкусы.','p3'],
 mango:['Растительный напиток Алоэ, манго','Концентрат с алоэ вера со вкусом манго.','p3','0757'],
 classic:['Растительный напиток Алоэ, классический','Концентрат с алоэ вера, классический вкус.','p3','0006'],
 tea:['Травяной напиток','Смесь растительных компонентов, в том числе экстрактов чая; содержит кофеин.','p2'],
 f3:['Протеиновая смесь Формула 3','Смесь сывороточного белка и изолята соевого белка.','p5'],
 f2:['Формула 2','Комплекс витаминов и минералов; отдельные варианты для мужчин и женщин.','p11'],
 f2w:['Формула 2 для женщин','Витаминно-минеральный комплекс для женщин.','p11','2038'],
 f2m:['Формула 2 для мужчин','Витаминно-минеральный комплекс для мужчин.','p11','1745'],
 oat:['Овсяно-яблочный напиток','Напиток с растворимыми и нерастворимыми пищевыми волокнами.','p14'],
 fiber:['Комплекс пищевых волокон','Продукт с растворимыми пищевыми волокнами.','p15'],
 collagen:['Коллаген Бьюти Комплекс','Коллагеновый продукт для дополнения рациона.','p6','076K'],
 beef:['Коллаген Бьюти Комплекс (говяжий)','Вариант комплекса с говяжьим коллагеном.','p6','335K'],
 micro:['Микробиотик Макс','Комплекс пребиотических компонентов, лактобактерий и бифидобактерий.','p25'],
 green:['Грин Макс Select','Растительный комплекс из 14 компонентов, в том числе источник лютеина.','p23'],
 nite:['Найтворкс','Комплекс аминокислот, включая L-аргинин и L-цитруллин.','p22'],
 immune:['Иммьюн Бустер','Продукт с соком бузины и компонентом EpiCor на основе ферментированных дрожжей.','p31'],
 cr7:['CR7 Drive','Гипотонический напиток с электролитами и витаминами группы B.','p32'],
 phyto:['Фито комплит','Комплекс растительных компонентов.','p19'],
 night:['Формула 1 Вечерний коктейль','Коктейль из линейки Формула 1, с белком и пищевыми волокнами.','p7'],
 mode:['Найт Мод','Вечерний напиток с экстрактом шафрана и витаминами B2 и B6.','p24'],
 omega:['Гербалайфлайн Макс','Продукт с жирными кислотами омега-3.','p26'],
 calcium:['ЭкстраКаль Эдванс','Комплекс с кальцием, витамином D и минералами.','p30'],
 nrg:['Чай N-R-G','Напиток с натуральной гуараной, кофеином и экстрактом чёрного чая.','p29'],
 h24:['Herbalife24 Восстановление силы','Спортивный коктейль с молочным белком, углеводами и аминокислотами.','p33'],
 cell:['Клеточный Активатор','Комплекс с L-карнитином, алоэ и витаминами группы B.','p20'],
 bar:['Протеиновый батончик','Перекус с молочным белком; варианты вкусов и упаковок.','p8'],
 coffee:['Протеиновый кофе','Кофейный напиток с белком; вкус латте макиато.','p4'],
 mini:['Протеиновые мини-батончики','Компактный формат перекуса с белком.',null]
};
const PBASE='https://herbalife.ru/catalog-program/', IBASE='https://herbalife.ru/upload/';
const legacy=(dir,name)=>'iblock/'+dir+'/'+encodeURIComponent(name)+'.png';
const data=[
 ['pre-breakfast-pro','Предзавтрак ПРО','Ежедневное питание','Подборка напитков и дополнительных продуктов для знакомства с утренними привычками.','resize_cache/iblock/f2a/an2buaqgbdd50hzuv51eob3v6l1pv4pf/320_320_0/predzavtrak-pro-katalog.jpg',['aloe','oat','nite','green','collagen','micro','immune']],
 ['pre-breakfast-pro-beef-collagen','Предзавтрак ПРО (с говяжьим коллагеном)','Ежедневное питание','Вариант предзавтрака с говяжьим коллагеном в составе набора.','iblock/ce8/jthvgd7putctqbd7fpgmegbqf1jh3ia3/PP-1.png',['aloe','oat','nite','green','beef','micro','immune']],
 ['beauty-lemonad','Бьюти-лимонад','Красота и уход','Два продукта для напитка с манго и коллагеном.','iblock/9e9/4v8p3k4zj85p9m098s5yuejvbg9w0rtb/Banner_Beauty_lemonade_320x320_preview.jpg',['beef','mango']],
 ['ploskiy-zhivotik','Плоский животик','Целевое питание','Набор напитков с пищевыми волокнами и алоэ.','iblock/4b6/folocyksvc77pmco4irjo16ynok2dxoq/Banner_Ploskiy_zhivotik_320x320_preview.jpg',['oat','fiber','mango']],
 ['legkost','Легкость','Целевое питание','Подборка двух продуктов с коллагеном и пищевыми волокнами.','iblock/d52/p4kegoc2u1dil6ropd2vsi9qvymv4gdu/Banner_Legkost_320x320_preview.jpg',['beef','micro']],
 ['zharkiy-polden','Жаркий полдень','Активный образ жизни','Три продукта для напитка с алоэ, коллагеном и электролитами.','iblock/276/r5eu7osn7m119j2k8jopfi54tierwvya/Banner_Zharkiy_polden_320x320_preview.jpg',['beef','classic','cr7']],
 ['ideya-podarka-dlya-nee','Идея подарка для неё','Красота и уход','Идея подарочного набора из трёх дополнительных продуктов.','iblock/3ba/rti76voiurtxtzpj202t5vk3hni005v8/Herbalife_320x320px_Preview.jpg',['collagen','f2w','phyto']],
 ['programma-snigeniya-vesa','Программа снижения веса','Ежедневное питание','Подборка коктейлей, напитков, пищевых волокон и витаминных комплексов для разнообразного питания.',legacy('99e','Снижение веса'),['aloe','f1','tea','f3','night','oat','f2'],'Базовая и расширенная комплектации.'],
 ['programma-energia','Программа энергия','Активный образ жизни','Набор коктейля, напитков и дополнительных продуктов для активного распорядка дня.',legacy('97c','Энергия'),['f1','tea','aloe','nrg','nite','f2'],'Базовая и продвинутая комплектации.'],
 ['vecherniy-ritual','Вечерний ритуал','Ежедневное питание','Три продукта, представленные Herbalife в вечерней подборке.','iblock/7d9/nsgbywdbdbe1rj9btkt62luky2h05bw2/HL_Nabor-night-mode_320x320-preview.jpg',['night','nite','mode']],
 ['sbalansirovannoe-pitanie','Сбалансированное питание','Ежедневное питание','Подборка коктейля, напитков, пищевых волокон, витаминов и омега-3.',legacy('2ab','Сбалансированное питание'),['aloe','f1','tea','f2','oat','omega'],'Базовая и расширенная комплектации.'],
 ['poddergka-pishevareniya','Поддержка пищеварения','Целевое питание','Подборка продуктов с белком, алоэ и пищевыми волокнами.',legacy('9d3','Поддержка пищеварения'),['f1','tea','aloe','oat','f3','micro'],'Базовая и расширенная комплектации.'],
 ['podderjhka-zreniya','Поддержка зрения','Целевое питание','Набор продуктов с растительными компонентами, белком и омега-3.','iblock/8e4/Programm%20Image.jpg',['classic','f1','tea','green','omega','nite'],'Базовая и расширенная комплектации.'],
 ['woman-programm','Женская программа','Целевое питание','Коктейль, напитки и дополнительные витаминно-минеральные продукты.',legacy('d1b','Женская программа'),['f1','tea','aloe','f2w','calcium'],'Базовая и продвинутая комплектации.'],
 ['program-zavtrak','Программа завтрак','Ежедневное питание','Знакомство с утренней линейкой: коктейль, напитки и дополнительные продукты.',legacy('f02','Завтрак'),['aloe','f1','tea','f3','oat'],'Базовая и расширенная комплектации.'],
 ['turbo-napitok','Турбонапиток','Ежедневное питание','Четыре продукта с белком, пищевыми волокнами, алоэ и травяным напитком.',legacy('e75','Турбонапиток'),['aloe','f3','tea','oat']],
 ['programma-activnogo-dolgoletiya','Программа активного долголетия','Целевое питание','Подборка продуктов для рациона с белком, витаминами, минералами и омега-3.',legacy('2ca','Активное долголетие'),['f1','tea','aloe','f2','omega','calcium','nite','f3'],'Базовая и расширенная комплектации.'],
 ['poddergka-oporno-dvigatelnogo-apparata','Поддержка опорно-двигательного аппарата','Целевое питание','Подборка белковых продуктов и витаминно-минеральных комплексов.',legacy('f55','Поддержка опорно-двигательного аппарата'),['f1','tea','aloe','calcium','f2','f3','nite'],'Базовая и расширенная комплектации.'],
 ['programma-dlya-vecherinki','Программа для вечеринки','Активный образ жизни','Подборка напитков, электролитов и дополнительных продуктов.',legacy('8f0','Программа вечеринка'),['nrg','aloe','cr7','nite','immune'],'Базовая и расширенная комплектации.'],
 ['man-programm','Мужская программа','Целевое питание','Коктейль, напитки, белковые продукты и витаминно-минеральный комплекс для мужчин.',legacy('de8','Мужская программа'),['f1','tea','aloe','f2m','f3','nite','h24'],'Базовая и расширенная комплектации.'],
 ['anticellulitnaya-programma','Антицеллюлитная программа','Красота и уход','Подборка коктейля, напитков и коллагена.',legacy('3de','Анти-целлюлит'),['f1','tea','aloe','collagen']],
 ['programma-nabora-myshechnoy-massy','Программа набора мышечной массы','Активный образ жизни','Линейка белковых и спортивных продуктов в дополнение к рациону и физической активности.',legacy('d8e','Набор мышечной массы'),['f1','aloe','tea','h24','f3','cell','nite'],'Базовая и расширенная комплектации.'],
 ['sportivnaya-programma','Спортивная программа','Активный образ жизни','Подборка продуктов Herbalife и Herbalife24 для людей, которые занимаются спортом.',legacy('f8a','Спортивная программа'),['f1','aloe','tea','h24','f3','cr7','nite'],'Базовая и расширенная комплектации.'],
 ['perekus','Здоровые перекусы','Ежедневное питание','Разные форматы перекусов: коктейль, кофе, напитки и батончики.',legacy('0be','Здоровые перекусы'),['aloe','tea','f1','bar','coffee','mini'],'Базовая и расширенная комплектации.']
];
// Product lists verified against the individual /base/, /advance/, and default program pages.
// The default page is the advanced (Продвинутая) version; counts specify factual catalogue line-ups.
// Where the publisher currently lists identical contents for two levels, keep both labels.
// N-R-G tea is used instead of discontinued tablets, per the consultant's instructions.
const PROGRAM_TIER_COUNTS={
 'programma-snigeniya-vesa':[4,5,7],
 'programma-energia':[4,6,6],
 'sbalansirovannoe-pitanie':[4,5,6],
 'poddergka-pishevareniya':[4,5,6],
 'podderjhka-zreniya':[4,5,6],
 'woman-programm':[4,5,5],
 'program-zavtrak':[3,4,5],
 'programma-activnogo-dolgoletiya':[4,6,8],
 'poddergka-oporno-dvigatelnogo-apparata':[4,6,7],
 'programma-dlya-vecherinki':[2,3,5],
 'man-programm':[4,5,7],
 'programma-nabora-myshechnoy-massy':[4,6,7],
 'sportivnaya-programma':[4,5,7],
 'perekus':[4,5,6]
};
const PROGRAM_TIER_LABELS=['Базовая','Расширенная','Продвинутая'];
const PROGRAMS=data.map(([id,title,category,desc,image,items])=>{
 const counts=PROGRAM_TIER_COUNTS[id];
 const tiers=counts?PROGRAM_TIER_LABELS.map((label,i)=>({label,items:items.slice(0,counts[i])})):null;
 return {id,title,category,desc,image:IBASE+image,items,tiers,url:PBASE+id+'/'};
});
// Product illustrations and direct official references; variants are examples when not specified.
const PRODUCT_REFERENCES={
 f1:['iblock/74d/hyrp4792v180m36qk98y224wygx0t720','F1_Vanilla_2_1200x1200.png','proteinovyy-kokteyl-formula-1-so-vkusom-vanili'],
 aloe:['iblock/2e8/y5sbv7eywj0c7y755g4offdg4jggt60p','HLF_Aloe_classic_SKU0006_1200x1200.png','rastitelnyy-napitok-aloe-klassicheskiy'],
 mango:['iblock/76b/7e184axzazfdgcacwx53g61ig4znwguk','HLF_Aloe_Mango_SKU0757_1200x1200.png','rastitelnyy-napitok-aloe-mango'],
 classic:['iblock/2e8/y5sbv7eywj0c7y755g4offdg4jggt60p','HLF_Aloe_classic_SKU0006_1200x1200.png','rastitelnyy-napitok-aloe-klassicheskiy'],
 tea:['iblock/48b/pch15nhpwl7h4zoce2rd69tpy2r3r4yg','HLF_Tea_Classic_51g_SKU178K_1200x1200.png','travyanoy-napitok-klassicheskiy-51-g'],
 f3:['iblock/774/q901d9xt9mrq1aadhr9yv81ecaexrknx','F3_Formula3_v2_1200x1200px.png','formula-3-proteinovaya-smes'],
 f2:['medialibrary/18d/wzvn41756xtmr9qxbbq1n01xwq42mll7','F2_Woman_v2_1200x1200px.png','formula-2-kompleks-vitaminov-i-mineralov-dlya-zhenshchin'],
 f2w:['medialibrary/18d/wzvn41756xtmr9qxbbq1n01xwq42mll7','F2_Woman_v2_1200x1200px.png','formula-2-kompleks-vitaminov-i-mineralov-dlya-zhenshchin'],
 f2m:['medialibrary/0cc/mcvoei1ce7lu6jboqyh1zpckc89n98w7','F2_Man_v2_1200x1200px.png','formula-2-kompleks-vitaminov-i-mineralov-dlya-muzhchin'],
 oat:['iblock/969/uaxurvpmt5kt5pkixbb9w8ei1rj37hxp','HLF_Oatmeal-apple-drink_SKU2864_1200x1200.png','ovsyano-yablochnyy-napitok'],
 fiber:['iblock/e23/2qb817jubksd4indn5g4v6hp89ziefzc','HLF_Active-Fiber_1200kh1200.png','kompleks-pishchevykh-volokon'],
 collagen:['iblock/115/ktehvbfuabaf7xqe3441cmsabs385020','Collagen-Beauty-Complex_v2_1200x1200px.png','collagen'],
 beef:['iblock/d60/si0tr7as7o5mdx7ligo35l1b8nku1o53','HBL_Lonch-Collagen-Beauty-Complex_Bovine_1200x1200px.png','kollagen-byuti-kompleks-formula-s-govyazhim-kollagenom'],
 micro:['iblock/a94/ysr5jj6nb66j8x31s62ycmjbfvs8zc9l','MicrobioticMax_v2_1200x1200px.png','mikrobiotik-maks'],
 green:['iblock/026/8tm99nj2dfo85p9i6newfwsxxeby0qck','GreenMax_v2_1200x1200px.png','grin-maks-select'],
 nite:['iblock/027/v24aif8s2nczb39zb0diyixgifgovr28','Niteworks_new_v2_1200x1200px.png','naytvorks'],
 immune:['iblock/431/6gzush1813t1b2vertpt572rv6qim64t','ImmuneBuster_v2_1200x1200px.png','immyun-buster'],
 cr7:['iblock/b63/cjpz6t0frylikwn9bdvbsj8q8o1kxs94','CR7_v2_1200x1200px.png','cr7-drive'],
 phyto:['iblock/e49/4irf1rf3hyn1zldipn50f472kjmqy53g','F1_PhytoComplete_v2_1200x1200px.png','fito-komplit'],
 night:['iblock/8a8/oindnysir7khxt9jmif4ead0dmvy431b','HLF_F1_Dream-shake_SKU1636_1200x1200.png','formula-1-vecherniy-kokteyl'],
 mode:['iblock/f9f/8506v2e13stc6argjqiuxs6d3mimet0w','HBL_Night_Mode_v2_1200x1200px_preview-_1_.png','nayt-mod'],
 omega:['iblock/329/5dkizq4cd0aeuoeqvbzqgexeanf84vy9','LineMax_box_v2_1200x1200px.png','gerbalayflayn-maks'],
 calcium:['iblock/179/8w415t15tdo8ksfpiqar3gwltaourht4','Xtra_Cal_v2_1200x1200px.png','ekstra-kal'],
 nrg:['iblock/e9d/qh1evk6dr6wes0uy3wa6z38jrqnfk1m4','HLF_N_R_G_Tea_SKU0102_1200x1200.png','n-r-g-chay'],
 h24:['iblock/9b4/ln1l74la7h3tlpv5xke23cs60tkjqmbm','HLF_H24_Pouch_1200x1200px.png','kokteyl-vosstanovlenie-sily-h24'],
 cell:['iblock/165/x309hce91b62np2r6qlzzwktrtzbct8p','Cell-Activator_v2_1200x1200px.png','kletochnyy-aktivator'],
 bar:['iblock/dfe/sa3140flqv4m8tq6nbtuf3sv9zdn09zx','Proteinovyi_-batonchik-Limon_v2_1200x1200px.png','proteinovyy-batonchik-limonnyy'],
 coffee:['iblock/74a/74fgz8hyhvsg5f96z5x92ek1c1u8prm7','HLF_Coffee_Latte_Makiato_SKU012K_1200x1200.png','proteinovyy-kofe-so-vkusom-latte-makiato'],
 mini:['iblock/988/5ihw8gj1joi8atslkx9qmbzhi2cpb2t5','Mini-bai_ty-Vanil_v2_1200x1200px.png','proteinovye-mini-batonchiki-vanil-v-khrustyashchey-karameli']
};
PROGRAM_PRODUCTS.mini[2]='p8'; PROGRAM_PRODUCTS.mini[3]='001K'; PROGRAM_PRODUCTS.bar[3]='0260';
