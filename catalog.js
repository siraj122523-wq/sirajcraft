// Keep block IDs stable across saves. Append new materials at the end.
const blocks=[
['عشب','Grass','#82b83a'],['تراب','Dirt','#995938'],['رمل','Sand','#f8d383'],['حصى','Gravel','#988d84'],['ثلج','Snow','#effbff'],['جليد','Ice','#88d8ff'],
['حجر','Stone','#aaa7a0'],['صخر','Rock','#706f76'],['حجر رملي','Sandstone','#f4bd81'],['طوب','Brick','#c75a39'],['قرميد','Tile','#007d91'],['زجاج','Glass','#b1fafa'],
['جذع','Log','#865326'],['خشب','Planks','#da9951'],['أوراق','Leaves','#307e37'],['رخام','Marble','#f4d4ab'],['زخرفة','Mosaic','#057a83'],['سراج','Light','#ffb525'],
['فحم','Coal','#333344'],['نحاس','Copper','#db763b'],['حديد','Iron','#c3c7ce'],['ذهب','Gold','#ffca36'],['زمرد','Emerald','#19dda2'],['ألماس','Diamond','#37d4f7']]
const languages=['العربية','English','Türkçe','Français','Español']
const strings=[
'عوالمي|My worlds|Dünyalarım|Mes mondes|Mis mundos',
'اللعب مع الأصدقاء|Play with friends|Arkadaşlar|Multijoueur|Amigos',
'متجر المودات|Mod store|Mod mağazası|Boutique|Tienda',
'الإعدادات|Settings|Ayarlar|Réglages|Ajustes',
'عالم جديد|New world|Yeni dünya|Nouveau monde|Nuevo mundo',
'اسم العالم|World name|Dünya adı|Nom du monde|Nombre',
'سرفايفل|Survival|Hayatta kal|Survie|Supervivencia',
'كريتيف|Creative|Yaratıcı|Créatif|Creativo',
'هاردكور|Hardcore|Zorlu|Extrême|Extremo',
'بدون غش|No cheats|Hile yok|Sans triche|Sin trucos',
'طيران وموارد غير محدودة|Flight & unlimited blocks|Uçuş ve sonsuz blok|Vol et blocs infinis|Vuelo y bloques infinitos',
'الموت يفقدك العالم|Death ends world|Ölüm dünyayı siler|Mort définitive|Muerte definitiva',
'إيزي · دون وحوش أو جوع|Easy · peaceful|Kolay|Facile|Fácil',
'هارد · وحوش وجوع|Hard · foes & hunger|Zor|Difficile|Difícil',
'الغابة|Forest|Orman|Forêt|Bosque',
'مدينة الرمال|Sand city|Kum şehri|Cité des sables|Ciudad de arena',
'الجزر الطائرة|Sky islands|Adalar|Îles célestes|Islas flotantes',
'إنشاء العالم|Create|Oluştur|Créer|Crear',
'الصوت|Sound|Ses|Son|Sonido',
'استئناف|Resume|Devam|Reprendre|Continuar',
'حفظ وخروج|Save & exit|Kaydet ve çık|Enregistrer et quitter|Guardar y salir',
'البلوكات|Blocks|Bloklar|Blocs|Bloques',
'بناء|Build|İnşa|Poser|Poner',
'كسر|Break|Kır|Casser|Romper',
'طيران|Fly|Uç|Vol|Volar',
'اللعب الفردي فقط في هذه النسخة|Single player in this build|Tek oyunculu|Solo uniquement|Solo un jugador',
'الشراء غير متاح في هذه النسخة|Purchases unavailable|Satış yok|Achats indisponibles|Compras no disponibles',
'اسحب للنظر، ووجّه علامة + نحو البلوك|Drag to look. Aim + at a block.|Bakmak için kaydır|Glisser pour regarder|Desliza para mirar',
'انتهى العالم بعد موتك|World lost|Dünya silindi|Monde perdu|Mundo perdido',
'جمع الخشب والأوراق يعطيك طعاماً|Harvest trees for food|Ağaçtan yiyecek al|Arbres pour la nourriture|Tala para comer',
'عودة للبداية|Respawn|Yeniden doğ|Réapparition|Reaparecer',
'حذف العالم؟|Delete world?|Sil?|Supprimer ?|¿Borrar?',
'لا يوجد بلوك في المدى|Out of reach|Çok uzak|Trop loin|Fuera de alcance']
;[
'Çim|Toprak|Kum|Çakıl|Kar|Buz|Taş|Kaya|Kumtaşı|Tuğla|Kiremit|Cam|Kütük|Ahşap|Yaprak|Mermer|Mozaik|Fener|Kömür|Bakır|Demir|Altın|Zümrüt|Elmas',
'Herbe|Terre|Sable|Gravier|Neige|Glace|Pierre|Roche|Grès|Brique|Tuile|Verre|Tronc|Bois|Feuilles|Marbre|Motif|Lampe|Charbon|Cuivre|Fer|Or|Émeraude|Diamant',
'Hierba|Tierra|Arena|Grava|Nieve|Hielo|Piedra|Roca|Arenisca|Ladrillo|Teja|Vidrio|Tronco|Madera|Hojas|Mármol|Mosaico|Luz|Carbón|Cobre|Hierro|Oro|Esmeralda|Diamante'
].forEach(row=>row.split('|').forEach((s,i)=>blocks[i].push(s)))
function blockName(id){return blocks[id][lang>1?lang+1:lang]||blocks[id][1]}
const extras=[
'فضة|Silver|e4efff','ألمنيوم|Aluminium|b1baca','صبار|Cactus|3c9d47','ماء|Water|168ed2','حمم|Lava|f96311','طاولة صناعة|Workbench|bc8749','فرن|Furnace|6b6970','باب خشبي|Door|af6930','سرير|Bed|bd4553','صندوق|Chest|cb8339','باب حديد|Iron door|b3b8bb','باب مفتوح|Open|b09050','باب زجاج|Glass door|76ced4','مكتبة|Books|924d2e','أزهار|Flowers|5eab3a','شعلة|Torch|ffa92a','صوف|Wool|f9eede','سلم|Ladder|987337','سكّة|Track|afa999','رافعة|Lever|8e7b59','بوابة|Portal|8746ec','براعم|Seedlings|4b9932','قمح|Wheat|e7bf4b','جزر|Carrot|f88520','بطاطا|Potato|c09e59','بطيخ|Melon|56aa45','قصب|Cane|81b339','عشب صغير|Sprout|7bc439',
'عصا|Stick|815022','حديد مصهور|Iron ingot|d4d9e1','نحاس مصهور|Copper ingot|e68754','ذهب مصهور|Gold ingot|ffdb44','فضة مصهورة|Silver ingot|fafafa','خبز|Bread|edbb59','ألمنيوم مصهور|Aluminium ingot|afbebe','لحم|Meat|cb6261','مشوي|Cooked meat|9c5335','حليب|Milk|ffffff','بيض|Egg|efedd6','جلد|Leather|8c543d','حجر سحري|Gem|ac55cd','سمك|Fish|49bada','سمك مشوي|Cooked fish|bc8242','بطاطا مشوية|Baked potato|cf9955','بيضة تنين|Dragon egg|662789','دلو|Bucket|abc2c9','دلو ماء|Water bucket|239cca','دلو حمم|Lava bucket|fa631a','قارب|Boat|b28344','حقيبة|Pack|825d3f','قوس|Bow|a46c2c','سهم|Arrow|b6b3a7','رمح|Spear|987552','درع|Armor|9fa6b5','سياج|Fence|b27835','مكبس|Piston|777782','زر|Button|bbc8cf','عربة|Cart|708495']
extras.forEach(s=>{let [ar,en,c]=s.split('|');blocks.push([ar,en,'#'+c])})
const gear={},names=['خشب','حجر','نحاس','ألمنيوم','حديد','فضة','ذهب','ألماس','زمرد'],ores=[13,6,54,58,53,56,55,23,22]
for(let i=0;i<9;i++)for(let j=0;j<5;j++){
 let id=blocks.length
 gear[id]={tier:i+1,kind:j,max:[100,180,200,220,350,370,250,700,900][i]}
 blocks.push([['بكاكس','فأس','مجرفة','سيف','ترس'][j]+' '+names[i],['Pick','Axe','Spade','Sword','Shield'][j]+' '+blocks[ores[i]][1],blocks[ores[i]][2]])
}

const MOD=127,CAR=146
;[
['خرسانة بيضاء|White concrete|e8eaec'],['خرسانة رمادية|Gray concrete|8b8f94'],['خرسانة سوداء|Black concrete|2a2c30'],['أسفلت|Asphalt|3b3d42'],
['خط طريق أفقي|Road line X|3b3d42'],['خط طريق عمودي|Road line Z|3b3d42'],['رصيف|Pavement|b6b2aa'],['زجاج مظلل|Tinted glass|3d6e8c'],
['فولاذ|Steel|9ba6b2'],['بلاط أبيض|White tile|f3f5f6'],['بلاط أسود|Black tile|1f2124'],['نيون أزرق|Blue neon|35c8ff'],['نيون وردي|Pink neon|ff4fa8'],
['إنارة LED|LED light|fff6d6'],['باركيه|Parquet|6b4529'],['سجاد|Carpet|b8323c'],['عشب صناعي|Turf|3fa34d'],['طوب أبيض|White brick|d4cec4'],['شاشة|Screen|10161c'],['سيارة|Car|d93b3b']
].forEach(([s])=>{let [ar,en,c]=s.split('|');blocks.push([ar,en,'#'+c])})
const WOOD=147;
const treeWood=[
 ['بلوط داكن','Dark oak','#62402a','#906541'],
 ['بتولا','Birch','#d7c6a5','#ead4a6'],
 ['صنوبر','Pine','#955f36','#b9804c'],
 ['ماهوجني','Mahogany','#804333','#aa5940'],
 ['أرز','Cedar','#a36a4c','#d49b6a'],
 ['جوز','Walnut','#493125','#795437']
];
for(const [ar,en,log,plank] of treeWood){blocks.push(['جذع '+ar,en+' log',log],['ألواح '+ar,en+' planks',plank])}
const isWood=id=>id>=WOOD&&id<WOOD+treeWood.length*2
const woodFor=(x,z)=>WOOD+2*Math.floor(randomAt(x,z,389)*treeWood.length)
const isPlaceable=id=>id<=51||id===78||id===79||id===80||id>=MOD&&id<CAR||isWood(id)||expansionBlock(id)||!!megaBlock(id)||specialPlace.has(id)

// Original SirajCraft expansion, stable new IDs.
const NEX=blocks.length,E={};
for(const [key,ar,en,col] of [
 ['ember','بازلت جمري','Ember basalt','#593b42'],['ash','رماد متحجر','Ashstone','#bc7664'],['crystal','بلور الجمر','Ember crystal','#f7974d'],['star','حجر الأفق','Horizon stone','#a796c8'],['aether','بلور الأفق','Aether crystal','#7cdeba'],['gate','بوابة الجمر','Ember gate','#d9633f'],['gate2','بوابة الأفق','Horizon gate','#9a62d8'],['return','بوابة العودة','Return gate','#42b9c3'],['enchant','مذبح البلورات','Crystal altar','#694c91'],['anvil','سندان','Anvil','#58666a'],['forge','مسبك التطوير','Upgrade forge','#98714c'],['grind','حجر الجلخ','Grindstone','#a3a29b'],['chair','مقعد خشبي','Wood chair','#ad7046'],['sofa','أريكة تركوازية','Teal sofa','#23847c'],['shelf','خزانة مزخرفة','Cabinet','#9b6b47'],['lift','رافعة مصعد','Lift platform','#7c9fa3'],['lamp','مصباح آلي','Automated lamp','#efbc60'],['jade','حجر اليشم','Jade masonry','#4f9e84'],['copper','طوب نحاسي','Copper masonry','#b87652'],['slate','أردواز منحوت','Carved slate','#495777'],['rose','رخام وردي','Pink marble','#d2a3a0'],['key1','مفتاح الجمر','Ember key','#fbaf54'],['key2','مفتاح الأفق','Horizon key','#97eecc'],['plane','طائرة شراعية','Glider','#9fc6d7'],['wand','عصا البلورات','Crystal wand','#b277db'],['dragonEgg','بيضة تنين الأفق','Horizon dragon egg','#7c6bb3']
]){E[key]=blocks.length;blocks.push([ar,en,col])}
const armorTypes={},armorParts=['خوذة','صدرية','سروال','حذاء'];
for(const [tier,ar,en,mat,col] of [[1,'جلد','Leather',63,'#9b6645'],[2,'نحاس','Copper',54,'#cf8a61'],[3,'حديد','Iron',53,'#bccdd8'],[4,'ذهب','Gold',55,'#e4be47'],[5,'ألماس','Diamond',23,'#64d9cf']]){
 for(let part=0;part<4;part++){let id=blocks.length;armorTypes[id]={tier,part,mat};blocks.push([armorParts[part]+' '+ar,en+' '+['Helmet','Chestplate','Leggings','Boots'][part],col])}
}
const expansionBlock=id=>id>=NEX&&id<=E.rose;

// 20 original block collections, 50 variants each, stable IDs for world saves.
const MEGA_START=blocks.length, megaBlocks=[],megaFamilies=[
 ['timber','ألواح الغابة','Forest timber','#b27b46',13,'wood'],
 ['stonework','حجارة البناء','Masonry','#858a82',6,'stone'],
 ['brickwork','الطوب الحراري','Kiln bricks','#b66c58',9,'brick'],
 ['sandwork','حجر الصحراء','Dune sandstone','#cfa873',8,'sand'],
 ['marblework','الرخام الملكي','Royal marble','#d2c8bc',15,'marble'],
 ['slatework','ألواح الجبال','Mountain slate','#586278',7,'stone'],
 ['metalwork','المعادن المشغولة','Forged metals','#8494a2',135,'metal'],
 ['copperwork','النحاس العتيق','Aged copper','#b8794e',E.copper,'metal'],
 ['ceramicwork','الخزف','Glazed ceramic','#c7aa86',10,'tile'],
 ['quartzwork','حجر البلورات','Crystal stone','#d7d9d7',15,'marble'],
 ['concretework','الخرسانة الملونة','Colored concrete','#9ea5a8',127,'stone'],
 ['mosaicwork','الفسيفساء الشرقية','Eastern mosaics','#228b8a',16,'mosaic'],
 ['glasswork','الزجاج المزخرف','Ornamental glass','#87c7ce',11,'glass'],
 ['woolwork','نسيج الصوف','Woven wool','#d4c3a4',40,'weave'],
 ['roofwork','القرميد والسقوف','Roof shingles','#91493f',10,'brick'],
 ['basaltwork','البازلت البركاني','Volcanic basalt','#594757',E.ember,'stone'],
 ['frostwork','أحجار الصقيع','Frost stone','#adcfdc',5,'glass'],
 ['gardenwork','زخارف الحدائق','Garden panels','#70994d',14,'leaf'],
 ['terracottawork','الطين المزخرف','Terracotta','#bd9067',8,'tile'],
 ['lumina','حجارة الإضاءة','Lanternstone','#c5a65f',17,'light']
];
const megaColors=[
 ['عاجي','Ivory','#eee2c8',40],['فضي','Silver','#a7afb5',56],['فحمي','Charcoal','#41434a',18],['رملي','Sand','#e4bc83',2],['نحاسي','Copper','#c77c52',54],
 ['وردي','Rose','#d38f9a',38],['ذهبي','Gold','#d8b15a',55],['أخضر','Jade','#619d7c',22],['أزرق','Ocean','#608eb7',23],['بنفسجي','Violet','#9376a9',64]
];
const megaFinishes=[['مصقول','Polished',6],['مضلّع','Ribbed',52],['طوبي','Brick-cut',9],['مربّع','Tiled',11],['منقوش','Inlaid',16]];
function mixColor(a,b,t=.68){let x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);return '#'+[16,8,0].map(k=>Math.round(((x>>k)&255)*(1-t)+((y>>k)&255)*t).toString(16).padStart(2,'0')).join('')}
for(let fi=0;fi<megaFamilies.length;fi++){
 const [mod,ar,en,col,material,kind]=megaFamilies[fi];
 for(let ci=0;ci<megaColors.length;ci++)for(let pi=0;pi<megaFinishes.length;pi++){
  const [ca,ce,cc,pigment]=megaColors[ci],[pa,pe,finish]=megaFinishes[pi],id=blocks.length;
  blocks.push([ar+' • '+ca+' '+pa,en+' • '+ce+' '+pe,mixColor(col,cc)]);
  megaBlocks[id-MEGA_START]={id,mod,fi,ci,pi,material,pigment,finish,kind};
 }
}
const megaBlock=id=>Number.isInteger(id)&&id>=MEGA_START&&id<MEGA_START+megaBlocks.length?megaBlocks[id-MEGA_START]:null;
