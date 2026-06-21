/* ===================== DATA: SCHOOL, CHARACTERS, TEACHERS ===================== */

const SCHOOL_NAME = "دبیرستان پیشتازان";

// Playable characters (the player picks one of these as their avatar)
const PLAYABLE = {
  "انسانی": [
    { id:"jafari", name:"جعفری", emoji:"🦊", color:"#ff7a3d", tag:"زبون‌باز کلاس" },
    { id:"kian", name:"کیان", emoji:"🦁", color:"#ffce45", tag:"کاپیتان فوتبال مدرسه" },
    { id:"miri", name:"میری", emoji:"🐺", color:"#9aa3c7", tag:"همیشه یه نقشه داره" },
    { id:"ezzati", name:"عزتی", emoji:"🦉", color:"#28e8ff", tag:"حافظه‌ی تاریخی کلاس" },
    { id:"mahan", name:"ماهان", emoji:"🐯", color:"#ff3da6", tag:"پرانرژی‌ترین آدم مدرسه" },
    { id:"bersam", name:"برسام", emoji:"🐗", color:"#3dffb4", tag:"دلش با همه صاف صافه" },
    { id:"delshad", name:"دلشاددول", emoji:"🐻", color:"#a855f7", tag:"تیکه‌انداز رسمی کلاس" },
    { id:"parsa", name:"پارسا", emoji:"🦅", color:"#ff7a3d", tag:"آروم ولی خطرناک" },
    { id:"erfan", name:"عرفان", emoji:"🐢", color:"#28e8ff", tag:"دیر میاد ولی همیشه می‌رسه" },
    { id:"bahash", name:"باهاش", emoji:"🐆", color:"#ffce45", tag:"رکورددار غیبت موجه!" }
  ],
  "تجربی": [
    { id:"radinng", name:"رادین‌نگ", emoji:"🦈", color:"#28e8ff", tag:"رویای پزشکی داره" },
    { id:"radni", name:"رادنی", emoji:"🐬", color:"#3dffb4", tag:"همه‌چی رو با خنده حل می‌کنه" },
    { id:"artin", name:"ارتین", emoji:"🦂", color:"#ff3da6", tag:"تیز و بی‌رحم در رقابت" },
    { id:"malek", name:"ملک", emoji:"🐉", color:"#a855f7", tag:"رئیس بی‌سروصدای کلاس" },
    { id:"shahrad", name:"شهراد", emoji:"🐅", color:"#ff7a3d", tag:"همه‌فن‌حریف آزمایشگاه" },
    { id:"arsalan", name:"ارسلان", emoji:"🐊", color:"#ffce45", tag:"رکورددار خواب توی کلاس" }
  ]
};

// Generic extra classmates (mentioned as "بقیه‌شون") — used as filler crowd, not deep characters
const EXTRA_CLASSMATES_HINT = "و چندتا هم‌کلاسی دیگه که گاهی سروکله‌شون پیدا می‌شه";

const STAFF = [
  { id:"gilanpour", name:"رامین گیلانپور", role:"مدیر مدرسه", emoji:"🧔", color:"#ffce45",
    desc:"مدیر باسابقه‌ی پیشتازان. صداش توی کل مدرسه می‌پیچه، ولی همه می‌دونن زیر اون اخم، دلش برای بچه‌ها می‌تپه." },
  { id:"nasiri", name:"نصیری", role:"معاون مدرسه", emoji:"🕴️", color:"#28e8ff",
    desc:"معاون موشکافی که هیچ غیبتی از چشمش دور نمی‌مونه. دفترش دقیقاً روبه‌روی راه فرارِ همیشگی دانش‌آموزهاست." },
  { id:"azordeh", name:"آزرده", role:"مسئول مدرسه", emoji:"📋", color:"#ff3da6",
    desc:"مسئول همیشه‌حاضر مدرسه. هر خبری اول به گوش آزرده می‌رسه، بعد به همه‌جا." }
];

const TEACHERS = [
  { id:"hamidi", name:"حمیدی", subject:"اقتصاد", emoji:"💰", color:"#ffce45",
    desc:"درس اقتصاد رو با مثال از بازار آب‌میوه‌فروشی روبه‌روی مدرسه توضیح می‌ده." },
  { id:"ostovar", name:"استوار", subject:"فلسفه و جامعه‌شناسی", emoji:"🦉", color:"#a855f7",
    desc:"هر سوالی بپرسی، جوابش با یه سوال فلسفی‌تر برمی‌گرده." },
  { id:"moradi", name:"مرادی", subject:"جغرافیا", emoji:"🗺️", color:"#3dffb4",
    desc:"نقشه‌ی جهان رو از حفظه، ولی هنوز کلاس رو با کلاس بغلی اشتباه می‌گیره." },
  { id:"akhavan", name:"اخوان", subject:"روان‌شناسی", emoji:"🧠", color:"#ff7a3d",
    desc:"رفتار همه‌ی بچه‌های کلاس رو دقیق‌تر از خودشون تحلیل می‌کنه." },
  { id:"shahriar", name:"آقا شهریار", subject:"فارسی", emoji:"📜", color:"#ff3da6",
    desc:"صدای رسای آقا شهریار وقتی شعر می‌خونه، حتی شیطون‌ترین بچه‌ها رو ساکت می‌کنه." },
  { id:"ghorbanzadeh", name:"قربان‌زاده", subject:"زبان انگلیسی", emoji:"🔤", color:"#28e8ff",
    desc:"همیشه می‌گه «ایز دیس کلیر؟» قبل از این‌که واقعاً چیزی رو توضیح بده." },
  { id:"ghorbanpour", name:"قربان‌پور", subject:"دینی", emoji:"📿", color:"#ffce45",
    desc:"صبورترین معلم مدرسه، ولی یه خط قرمز داره: تلفن‌همراه روی میز." },
  { id:"ejentemlaki", name:"اجنت املاکی", subject:"انسان و محیط‌زیست", emoji:"🌳", color:"#3dffb4",
    desc:"لقبش رو از وقتی گرفت که گفت «این کلاس متریاژ خوبی داره!»" },
  { id:"esmaeili", name:"اسماعیلی", subject:"علوم و فنون", emoji:"🔬", color:"#28e8ff",
    desc:"امتحاناتش معروفن به این‌که هیچ‌کس نمی‌دونه دقیقاً چی می‌خواد." },
  { id:"aghaei", name:"آقایی", subject:"ریاضی", emoji:"📐", color:"#ff7a3d",
    desc:"یه نگاه به تخته می‌کنه و کل کلاس می‌دونه که جلسه‌ی امتحانه." }
];

function getAllPlayable(){
  return [...PLAYABLE["انسانی"], ...PLAYABLE["تجربی"]];
}
function findCharacterById(id){
  return getAllPlayable().find(c=>c.id===id);
}
/* ===================== STORY ENGINE DATA ===================== */
/*
  Story format: array of chapters. Each chapter is an array of "beats".
  Beat types:
    { type:'line', speaker, text, side: 'left'|'right'|'none', emoji, color }
    { type:'choice', text, options:[{label, flag}] }
    { type:'minigame', game:'tictactoe', text }  -- triggers a minigame, then continues
    { type:'narration', text }
    { type:'chapterEnd' }
  {player} is substituted at render time with the chosen character's name.
*/

const STORY = [

/* ===================== CHAPTER 1 ===================== */
{
  title: "زنگ اول، خبر اول",
  beats: [
    { type:'narration', text:"دبیرستان پیشتازان، ساعت ۷:۲۸ صبح. زنگ هنوز نخورده، ولی کلاس ۱۱ مثل همیشه شلوغه." },
    { type:'line', speaker:'{player}', side:'left', text:"یه روز دیگه، یه روز دیگه از زندگی توی این مدرسه..." },
    { type:'line', speaker:'دلشاددول', side:'right', emoji:'🐻', color:'#a855f7', text:"بچه‌ها! بچه‌ها! خبر دارم! خبر فوق محرمانه!" },
    { type:'line', speaker:'{player}', side:'left', text:"دلشاددول هر روز یه خبر فوق محرمانه داره. آخریش این بود که بوفه شیرینی خرید." },
    { type:'line', speaker:'دلشاددول', side:'right', emoji:'🐻', color:'#a855f7', text:"نه جدی میگم! گیلانپور قراره یه مسابقه‌ی بزرگ بین کلاس‌ها برگزار کنه!" },
    { type:'line', speaker:'کیان', side:'right', emoji:'🦁', color:'#ffce45', text:"مسابقه؟ چجور مسابقه؟" },
    { type:'line', speaker:'دلشاددول', side:'right', emoji:'🐻', color:'#a855f7', text:"نمی‌دونم دقیق، ولی شنیدم آزرده یه برگه با عنوان «جشنواره‌ی نبوغ پیشتازان» دستش بود!" },
    { type:'choice', text:"به نظرت این خبر چقدر واقعیه؟", options:[
      { label:"حتماً واقعیه، دلشاددول هیچ‌وقت اشتباه نمی‌کنه", flag:'trust_delshad' },
      { label:"بهتره از خود آزرده بپرسیم", flag:'ask_azordeh' }
    ]},
    { type:'narration', text:"زنگ می‌خوره. بچه‌ها دارن می‌رن سمت کلاس که آزرده با یه تخته‌اعلانات زیر بغلش از راهرو رد می‌شه." },
    { type:'line', speaker:'آزرده', side:'right', emoji:'📋', color:'#ff3da6', text:"بچه‌ها برید کلاس، الان زنگ خورد! ولی... یه چیزی هم بگم: امروز بعد از زنگ سوم یه اطلاعیه‌ی مهم میاد رو تابلوی مدرسه." },
    { type:'line', speaker:'{player}', side:'left', text:"یه اطلاعیه‌ی مهم. حس می‌کنم امروز یه روز عادی نیست." },
    { type:'minigame', game:'tictactoe', text:"سر کلاس ریاضی، آقایی هنوز نیومده. وقتشه با یکی از بچه‌ها یه دوز سریع بزنی تا کلاس شروع شه!" },
    { type:'narration', text:"درست وسط بازی، آقایی با یه قدم محکم وارد کلاس می‌شه." },
    { type:'line', speaker:'آقایی', side:'right', emoji:'📐', color:'#ff7a3d', text:"دفترهاتون رو بیارید بیرون. امروز یه تست کوچیک داریم." },
    { type:'line', speaker:'{player}', side:'left', text:"یه تست کوچیک؟! کاش اون خبر اطلاعیه زودتر بیاد و این کلاس تموم شه." },
  ]
},

/* ===================== CHAPTER 2 ===================== */
{
  title: "اطلاعیه‌ی تابلو",
  beats: [
    { type:'narration', text:"زنگ تفریح. جمعیت دور تابلوی اعلانات مدرسه حلقه زده." },
    { type:'line', speaker:'میری', side:'right', emoji:'🐺', color:'#9aa3c7', text:"بچه‌ها بیاید! دلشاددول راست می‌گفت!" },
    { type:'line', speaker:'{player}', side:'left', text:"روی تابلو با خط درشت نوشته شده: «جشنواره‌ی نبوغ پیشتازان» — مسابقه‌ای بین کلاس‌های یازدهم." },
    { type:'line', speaker:'عزتی', side:'right', emoji:'🦉', color:'#28e8ff', text:"بر اساس این برگه، قراره طی چند روز آینده مسابقات مختلف بین کلاس ۱۱ انسانی و ۱۱ تجربی برگزار شه." },
    { type:'line', speaker:'ماهان', side:'right', emoji:'🐯', color:'#ff3da6', text:"وای جدی؟! بالاخره یه چیز هیجان‌انگیز توی این مدرسه‌ی خاکستری!" },
    { type:'narration', text:"همون لحظه نصیری از پشت جمعیت ظاهر می‌شه؛ همیشه بی‌صدا میاد." },
    { type:'line', speaker:'نصیری', side:'right', emoji:'🕴️', color:'#28e8ff', text:"بله، خودِ آقای گیلانپور این جشنواره رو پیشنهاد دادن. هر کلاس باید نماینده‌هاشو برای مسابقات مختلف معرفی کنه." },
    { type:'line', speaker:'{player}', side:'left', text:"نماینده؟ یعنی منم می‌تونم شرکت کنم؟" },
    { type:'line', speaker:'نصیری', side:'right', emoji:'🕴️', color:'#28e8ff', text:"دقیقاً. برنده‌ی نهایی، یه جایزه‌ی ویژه از خود مدیر می‌گیره. حالا برید کلاس، تفریح تمومه." },
    { type:'choice', text:"بچه‌های کلاس همه با ولع نگاهت می‌کنن. چی می‌گی؟", options:[
      { label:"من هستم! بریم این جشنواره رو ببریم", flag:'eager' },
      { label:"بذارید اول ببینم مسابقه‌ها چی‌ان", flag:'cautious' }
    ]},
    { type:'minigame', game:'rps', text:"برسام و عرفان سر اینکه کی اول بره کلاس بعدی، سنگ‌کاغذقیچی بازی می‌کنن. یکی‌شون ازت می‌خواد جاش بازی کنی!" },
  ]
},

/* ===================== CHAPTER 3 ===================== */
{
  title: "زنگ فلسفه و یه شایعه‌ی جدید",
  beats: [
    { type:'narration', text:"کلاس فلسفه و جامعه‌شناسی. استوار، طبق معمول، با یه سوال عجیب شروع می‌کنه." },
    { type:'line', speaker:'استوار', side:'right', emoji:'🦉', color:'#a855f7', text:"به نظرتون رقابت چیزیه که ما رو پیشرفت می‌ده، یا چیزیه که ما رو از هم جدا می‌کنه؟" },
    { type:'line', speaker:'پارسا', side:'right', emoji:'🦅', color:'#ff7a3d', text:"استاد، فقط بگید کی توی جشنواره شرکت می‌کنه..." },
    { type:'line', speaker:'استوار', side:'right', emoji:'🦉', color:'#a855f7', text:"دقیقاً منظورم همینه! ببینید چقدر سریع از فلسفه به رقابت پرید." },
    { type:'narration', text:"کلاس می‌خنده. ولی توی نیمکت آخر، باهاش یه چیزی پچ‌پچ می‌کنه." },
    { type:'line', speaker:'باهاش', side:'right', emoji:'🐆', color:'#ffce45', text:"شنیدم کلاس تجربی می‌خواد یکی از قوی‌ترین‌هاشون رو بفرسته. ارتین یا ملک، یکیشون." },
    { type:'line', speaker:'{player}', side:'left', text:"کلاس تجربی همیشه جدی‌تر از ماست. ولی ما هم بی‌کس‌وکار نیستیم." },
    { type:'line', speaker:'کیان', side:'right', emoji:'🦁', color:'#ffce45', text:"نگران نباش. هر کاری بشه، تیمی پیش می‌ریم." },
    { type:'minigame', game:'memory', text:"زنگ روان‌شناسی، اخوان یه بازی حافظه روی تخته طراحی کرده تا ببینه کی تمرکز بیشتری داره. وقتشه نشون بدی!" },
    { type:'line', speaker:'اخوان', side:'right', emoji:'🧠', color:'#ff7a3d', text:"عالی بود. حافظه‌ی خوب، یعنی ذهن آرومی داری. لازمش می‌شه." },
  ]
},

/* ===================== CHAPTER 4 ===================== */
{
  title: "رقیب تجربی",
  beats: [
    { type:'narration', text:"راهروی بین کلاس‌ها. کلاس ۱۱ تجربی هم از کلاسشون بیرون اومده." },
    { type:'line', speaker:'شهراد', side:'right', emoji:'🐅', color:'#ff7a3d', text:"شنیدیم انسانی‌ها فکر می‌کنن می‌تونن این جشنواره رو ببرن." },
    { type:'line', speaker:'ارتین', side:'right', emoji:'🦂', color:'#ff3da6', text:"بذار راحتت کنم: ما هیچ‌وقت نباختیم." },
    { type:'line', speaker:'{player}', side:'left', text:"این لحن مغرورانه‌ی ارتین همیشه یه جوری آدم رو تحریک می‌کنه که جواب بده." },
    { type:'choice', text:"چی جوابش می‌دی؟", options:[
      { label:"تا الان رقیب درست‌حسابی نداشتید!", flag:'confident' },
      { label:"حرف نزن، بازی نشونمون بده", flag:'calm' }
    ]},
    { type:'line', speaker:'رادنی', side:'right', emoji:'🐬', color:'#3dffb4', text:"آرومتر ارتین، بالاخره یه رقابت توی این مدرسه‌ی بی‌روح جالب شده، بذار خوش بگذره." },
    { type:'line', speaker:'ملک', side:'right', emoji:'🐉', color:'#a855f7', text:"رادنی درست می‌گه. ولی... منم می‌گم: ما آماده‌ایم." },
    { type:'narration', text:"درست همون لحظه، صدای نصیری از انتهای راهرو میاد." },
    { type:'line', speaker:'نصیری', side:'right', emoji:'🕴️', color:'#28e8ff', text:"چه ازدحامیه این‌جا؟ همه برید سر کلاس‌هاتون، الان!" },
    { type:'minigame', game:'pong', text:"بچه‌ها قبل از رفتن به کلاس، یه دور پینگ‌پونگ سریع توی سالن ورزشی انجام می‌دن — رسماً اولین تقابل غیررسمی دو کلاس!" },
  ]
},

/* ===================== CHAPTER 5 ===================== */
{
  title: "زیر فشار آزمون",
  beats: [
    { type:'narration', text:"کلاس علوم و فنون. اسماعیلی یه برگه‌ی امتحان غیرمنتظره پخش می‌کنه." },
    { type:'line', speaker:'اسماعیلی', side:'right', emoji:'🔬', color:'#28e8ff', text:"این امتحان ربطی به جشنواره نداره، ولی بی‌ربط هم نیست. کسی که نمره‌ی خوبی بگیره، تمرکز بیشتری برای مسابقه‌ها داره." },
    { type:'line', speaker:'عرفان', side:'right', emoji:'🐢', color:'#28e8ff', text:"یعنی الان هم باید نگران درس باشیم هم مسابقه؟ این عادلانه نیست..." },
    { type:'line', speaker:'{player}', side:'left', text:"عرفان همیشه دیر می‌رسه ولی هیچ‌وقت دیر شکایت نمی‌کنه." },
    { type:'narration', text:"بعد از امتحان، زنگ زبان. قربان‌زاده با یه لبخند مشکوک وارد می‌شه." },
    { type:'line', speaker:'قربان‌زاده', side:'right', emoji:'🔤', color:'#28e8ff', text:"Good morning class! شنیدم یه جشنواره داره برگزار می‌شه. ایز دیس کلیر؟ یعنی روشنه برای همه؟" },
    { type:'line', speaker:'ماهان', side:'right', emoji:'🐯', color:'#ff3da6', text:"کلیره استاد، فقط هنوز نمی‌دونیم دقیقاً چه مسابقاتی هست." },
    { type:'line', speaker:'قربان‌زاده', side:'right', emoji:'🔤', color:'#28e8ff', text:"خب، بهتره آماده باشید برای هر چیزی. حالا کتاب‌هاتون رو باز کنید." },
    { type:'minigame', game:'minesweeper', text:"توی زنگ تفریح، بچه‌ها یه بازی بمب‌چین رو گوشی شروع می‌کنن تا استرس امتحان رو دربیارن." },
  ]
},

/* ===================== CHAPTER 6 ===================== */
{
  title: "روز جشنواره",
  beats: [
    { type:'narration', text:"بالاخره روز جشنواره رسید. سالن مدرسه پُره از دانش‌آموزهای کلاس‌های یازدهم. روی صحنه، رامین گیلانپور پشت میکروفونه." },
    { type:'line', speaker:'رامین گیلانپور', side:'right', emoji:'🧔', color:'#ffce45', text:"بچه‌ها! امروز روزیه که نشون می‌دید کلاستون چقدر متحد و باهوشه. جشنواره‌ی نبوغ پیشتازان، رسماً شروع می‌شه!" },
    { type:'line', speaker:'آزرده', side:'right', emoji:'📋', color:'#ff3da6', text:"نماینده‌های هر کلاس باید توی چند مسابقه شرکت کنن: دوز، سنگ‌کاغذقیچی، حافظه، بمب‌چین، پینگ‌پونگ، اونو، مار و تیراندازی." },
    { type:'line', speaker:'نصیری', side:'right', emoji:'🕴️', color:'#28e8ff', text:"هر بُرد امتیاز داره. در آخر، کلاسی که بیشترین امتیاز رو بگیره، جایزه‌ی اصلی رو می‌بره." },
    { type:'line', speaker:'{player}', side:'left', text:"قلبم تندتر می‌زنه. همه‌ی چیزهایی که این چند روز تمرین کردیم، الان به کار می‌افته." },
    { type:'line', speaker:'دلشاددول', side:'right', emoji:'🐻', color:'#a855f7', text:"وقتشه! بریم نشون بدیم کلاس ۱۱ انسانی چه‌کاره‌ست!" },
    { type:'choice', text:"لحظه‌ی شروع جشنواره. آخرین حرفت قبل از اولین بازی چیه؟", options:[
      { label:"هر چی پیش بیاد، تیمی پیشش می‌ریم", flag:'team' },
      { label:"بریم که امروز رو به‌یادماندنی کنیم!", flag:'epic' }
    ]},
    { type:'narration', text:"صدای سوت آزرده بلند می‌شه. جشنواره‌ی نبوغ پیشتازان رسماً شروع شده. حالا وقتشه که خودت تصمیم بگیری توی کدوم مسابقه شرکت کنی و کلاست رو به افتخار برسونی." },
    { type:'line', speaker:'{player}', side:'left', text:"از این‌جا به بعدش با خودمه. بریم سراغ مینی‌گیم‌ها و کلاس‌مون رو قهرمان کنیم!" },
    { type:'chapterEnd' }
  ]
},

];

function getChapterCount(){ return STORY.length; }
/* ===================== MINIGAMES ===================== */
/*
  Each minigame is registered in MINIGAMES with:
    id, title, emoji, desc, bestKey (localStorage key for best score/record)
    mount(container, mode, opts) -> called to render+start the game.
      mode: 'solo' | 'host' | 'guest'
      opts: { onExit, sendMsg, onMessage (set by caller), isHost }
  Online games communicate via mpSend()/mpOnMessage. The game module sets
  mpOnMessage to its own handler when mounted, and clears it on exit.
*/

const MINIGAMES = {};

function registerMinigame(def){ MINIGAMES[def.id] = def; }

function rngInt(n){ return Math.floor(Math.random()*n); }
function pickRandom(arr){ return arr[rngInt(arr.length)]; }

/* ============================================================
   1. TIC TAC TOE (دوز)
   ============================================================ */
registerMinigame({
  id:'tictactoe', title:'بازی دوز', emoji:'⭕', desc:'دایره یا ضربدر؟ سه‌تا بزن جلوتر باش!', bestKey:'best_tictactoe',

  mount(container, mode, opts){
    let board = Array(9).fill(null);
    let myMark, oppMark, turn; // 'X' or 'O'
    let finished = false;
    let vsAI = (mode==='solo');
    let amHost = opts.isHost;

    if(vsAI){ myMark='X'; oppMark='O'; turn='X'; }
    else { myMark = amHost ? 'X' : 'O'; oppMark = amHost ? 'O' : 'X'; turn='X'; }

    container.innerHTML = `
      <div class="game-status" id="tttStatus"></div>
      <div class="ttt-board" id="tttBoard"></div>
      <div class="game-actions hidden" id="tttActions">
        <button class="btn btn-secondary" id="tttAgainBtn">بازی دوباره</button>
      </div>
    `;
    const boardEl = container.querySelector('#tttBoard');
    const statusEl = container.querySelector('#tttStatus');
    const actionsEl = container.querySelector('#tttActions');

    const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

    function checkWinner(b){
      for(const line of WINS){
        const [a,c,d] = line;
        if(b[a] && b[a]===b[c] && b[a]===b[d]) return { mark:b[a], line };
      }
      if(b.every(x=>x)) return { mark:'draw', line:[] };
      return null;
    }

    function render(winInfo){
      boardEl.innerHTML = '';
      board.forEach((v,i)=>{
        const cell = document.createElement('div');
        cell.className = 'ttt-cell' + (v==='X'?' x':'') + (v==='O'?' o':'') + (winInfo && winInfo.line.includes(i) ? ' win':'');
        cell.textContent = v||'';
        cell.addEventListener('click', ()=>onCellClick(i));
        boardEl.appendChild(cell);
      });
      if(!finished){
        statusEl.textContent = turn===myMark ? 'نوبت توست' : (vsAI ? 'نوبت هوش مصنوعی...' : 'منتظر حریف...');
      }
    }

    function endGame(winInfo){
      finished = true;
      actionsEl.classList.remove('hidden');
      if(winInfo.mark==='draw'){ statusEl.textContent='مساوی شد!'; recordResult('draw'); }
      else if(winInfo.mark===myMark){ statusEl.textContent='بردی! 🎉'; recordResult('win'); }
      else { statusEl.textContent='باختی...'; recordResult('lose'); }
      render(winInfo);
    }

    function recordResult(res){
      if(res==='win'){
        const best = parseInt(localStorage.getItem('best_tictactoe')||'0');
        localStorage.setItem('best_tictactoe', String(best+1));
      }
    }

    function onCellClick(i){
      if(finished || board[i] || turn!==myMark) return;
      board[i] = myMark;
      const w = checkWinner(board);
      if(!vsAI) mpSend({ t:'move', i, mark:myMark });
      if(w){ endGame(w); return; }
      turn = oppMark;
      render(null);
      if(vsAI) setTimeout(aiMove, 450);
    }

    function aiMove(){
      if(finished) return;
      // simple AI: win > block > center > random
      let idx = findBestMove(board, oppMark, myMark);
      board[idx] = oppMark;
      const w = checkWinner(board);
      if(w){ endGame(w); return; }
      turn = myMark;
      render(null);
    }

    function findBestMove(b, me, opp){
      for(const line of WINS){
        const vals = line.map(i=>b[i]);
        if(vals.filter(v=>v===me).length===2 && vals.includes(null)){
          return line[vals.indexOf(null)];
        }
      }
      for(const line of WINS){
        const vals = line.map(i=>b[i]);
        if(vals.filter(v=>v===opp).length===2 && vals.includes(null)){
          return line[vals.indexOf(null)];
        }
      }
      if(!b[4]) return 4;
      const corners = [0,2,6,8].filter(i=>!b[i]);
      if(corners.length) return pickRandom(corners);
      const empties = b.map((v,i)=>v?null:i).filter(i=>i!==null);
      return pickRandom(empties);
    }

    if(!vsAI){
      mpOnMessage = (data)=>{
        if(data.t==='move'){
          board[data.i] = data.mark;
          const w = checkWinner(board);
          if(w){ endGame(w); return; }
          turn = myMark;
          render(null);
        } else if(data.t==='again'){
          resetBoard();
        }
      };
    }

    function resetBoard(){
      board = Array(9).fill(null);
      finished = false;
      turn = 'X';
      actionsEl.classList.add('hidden');
      render(null);
    }

    container.querySelector('#tttAgainBtn').addEventListener('click', ()=>{
      resetBoard();
      if(!vsAI) mpSend({ t:'again' });
    });

    render(null);
    return { destroy(){ finished=true; mpOnMessage=null; } };
  }
});

/* ============================================================
   2. ROCK PAPER SCISSORS (سنگ‌کاغذقیچی) — best of 5
   ============================================================ */
registerMinigame({
  id:'rps', title:'سنگ کاغذ قیچی', emoji:'✂️', desc:'پنج دور بازی کن! هر دور یه بار انتخاب کن!', bestKey:'best_rps',

  mount(container, mode, opts){
    const ICONS = { rock:'🪨', paper:'📄', scissors:'✂️' };
    let vsAI = (mode==='solo');
    let myPick=null, oppPick=null, round=0, myWins=0, oppWins=0, roundHistory=[];
    let waitingForOpp=false;
    let finished=false;
    const TOTAL=5;

    container.innerHTML = `
      <div class="game-status" id="rpsStatus">دور ${'1'} از ${TOTAL} — انتخاب کن</div>
      <div class="rps-rounds" id="rpsRounds"></div>
      <div class="rps-reveal hidden" id="rpsReveal">
        <div class="pick" id="rpsMyPick">❔</div>
        <div class="rps-vs">VS</div>
        <div class="pick" id="rpsOppPick">❔</div>
      </div>
      <div class="rps-row" id="rpsRow">
        <button class="rps-btn" data-pick="rock">🪨</button>
        <button class="rps-btn" data-pick="paper">📄</button>
        <button class="rps-btn" data-pick="scissors">✂️</button>
      </div>
      <div class="game-actions hidden" id="rpsActions">
        <button class="btn btn-secondary" id="rpsAgainBtn">بازی دوباره</button>
      </div>
    `;
    const statusEl = container.querySelector('#rpsStatus');
    const roundsEl = container.querySelector('#rpsRounds');
    const revealEl = container.querySelector('#rpsReveal');
    const rowEl = container.querySelector('#rpsRow');
    const actionsEl = container.querySelector('#rpsActions');

    function renderDots(){
      roundsEl.innerHTML = '';
      for(let i=0;i<TOTAL;i++){
        const d = document.createElement('div');
        let cls = 'rps-round-dot';
        if(roundHistory[i]==='win') cls+=' win';
        else if(roundHistory[i]==='lose') cls+=' lose';
        else if(roundHistory[i]==='draw') cls+=' draw';
        d.className = cls;
        roundsEl.appendChild(d);
      }
    }

    function beats(a,b){
      return (a==='rock'&&b==='scissors') || (a==='paper'&&b==='rock') || (a==='scissors'&&b==='paper');
    }

    function pick(choice){
      if(myPick) return;
      myPick = choice;
      rowEl.querySelectorAll('.rps-btn').forEach(b=>b.style.opacity = (b.dataset.pick===choice?'1':'.35'));
      if(vsAI){
        oppPick = pickRandom(['rock','paper','scissors']);
        setTimeout(()=>{ if(!finished) resolveRound(); }, 350);
      } else {
        mpSend({ t:'pick', pick:choice });
        waitingForOpp = true;
        statusEl.textContent = 'منتظر انتخاب دوستت...';
        if(oppPick) resolveRound();
      }
    }

    function resolveRound(){
      revealEl.classList.remove('hidden');
      container.querySelector('#rpsMyPick').textContent = ICONS[myPick];
      container.querySelector('#rpsOppPick').textContent = ICONS[oppPick];
      let res;
      if(myPick===oppPick) res='draw';
      else if(beats(myPick,oppPick)) res='win';
      else res='lose';
      if(res==='win') myWins++; else if(res==='lose') oppWins++;
      roundHistory[round] = res;
      renderDots();
      round++;

      setTimeout(()=>{
        if(finished) return;
        if(round>=TOTAL || myWins>=3 || oppWins>=3){
          endMatch();
        } else {
          myPick=null; oppPick=null; waitingForOpp=false;
          revealEl.classList.add('hidden');
          rowEl.querySelectorAll('.rps-btn').forEach(b=>b.style.opacity='1');
          statusEl.textContent = `دور ${round+1} از ${TOTAL} — انتخاب کن`;
        }
      }, 1100);
    }

    function endMatch(){
      rowEl.classList.add('hidden');
      actionsEl.classList.remove('hidden');
      if(myWins>oppWins){
        statusEl.textContent = `بردی! ${myWins} - ${oppWins} 🎉`;
        const best = parseInt(localStorage.getItem('best_rps')||'0');
        localStorage.setItem('best_rps', String(best+1));
      } else if(oppWins>myWins){
        statusEl.textContent = `باختی... ${myWins} - ${oppWins}`;
      } else {
        statusEl.textContent = `مساوی شد! ${myWins} - ${oppWins}`;
      }
    }

    if(!vsAI){
      mpOnMessage = (data)=>{
        if(data.t==='pick'){
          oppPick = data.pick;
          if(myPick) resolveRound();
        } else if(data.t==='again'){
          resetMatch();
        }
      };
    }

    function resetMatch(){
      myPick=null; oppPick=null; round=0; myWins=0; oppWins=0; roundHistory=[]; finished=false;
      revealEl.classList.add('hidden');
      rowEl.classList.remove('hidden');
      rowEl.querySelectorAll('.rps-btn').forEach(b=>b.style.opacity='1');
      actionsEl.classList.add('hidden');
      statusEl.textContent = `دور ۱ از ${TOTAL} — انتخاب کن`;
      renderDots();
    }

    rowEl.querySelectorAll('.rps-btn').forEach(b=>{
      b.addEventListener('click', ()=>pick(b.dataset.pick));
    });
    container.querySelector('#rpsAgainBtn').addEventListener('click', ()=>{
      resetMatch();
      if(!vsAI) mpSend({ t:'again' });
    });

    renderDots();
    return { destroy(){ finished=true; mpOnMessage=null; } };
  }
});

/* ============================================================
   3. MEMORY MATCH (حافظه) — competitive turn-based
   ============================================================ */
registerMinigame({
  id:'memory', title:'بازی حافظه', emoji:'🧠', desc:'جفت کارت‌ها رو پیدا کن، حریفتو از تمرکز بنداز!', bestKey:'best_memory',

  mount(container, mode, opts){
    const EMOJIS = ['🍎','🍌','🍇','🍉','⚽','🏀','🎵','🎲'];
    let vsAI = (mode==='solo');
    let amHost = opts.isHost;
    let deck, flipped=[], matched=[], myScore=0, oppScore=0, myTurn, locked=false, finished=false;

    function buildDeck(seed){
      const pairs = [...EMOJIS, ...EMOJIS];
      // simple seeded shuffle so host and guest agree (host sends deck anyway for safety)
      for(let i=pairs.length-1;i>0;i--){ const j=rngInt(i+1); [pairs[i],pairs[j]]=[pairs[j],pairs[i]]; }
      return pairs;
    }

    if(vsAI){ deck = buildDeck(); myTurn = true; }
    else if(amHost){ deck = buildDeck(); myTurn = true; }
    else { deck = null; myTurn = false; } // guest waits for host's deck

    container.innerHTML = `
      <div class="game-score-row">
        <div class="game-score-chip me"><div class="label">تو</div><div class="value" id="memMyScore">0</div></div>
        <div class="game-score-chip opp"><div class="label">${vsAI?'هوش مصنوعی':'دوستت'}</div><div class="value" id="memOppScore">0</div></div>
      </div>
      <div class="game-status" id="memStatus">در حال آماده‌سازی...</div>
      <div class="mem-board" id="memBoard"></div>
      <div class="game-actions hidden" id="memActions"><button class="btn btn-secondary" id="memAgainBtn">بازی دوباره</button></div>
    `;
    const boardEl = container.querySelector('#memBoard');
    const statusEl = container.querySelector('#memStatus');
    const actionsEl = container.querySelector('#memActions');

    function renderBoard(){
      boardEl.innerHTML = '';
      deck.forEach((emoji,i)=>{
        const c = document.createElement('div');
        let cls = 'mem-card';
        if(matched.includes(i)) cls+=' matched';
        else if(flipped.includes(i)) cls+=' flipped';
        if(locked || !myTurn) cls+=' locked';
        c.className = cls;
        c.innerHTML = `<span class="face">${emoji}</span>`;
        c.addEventListener('click', ()=>onCardClick(i));
        boardEl.appendChild(c);
      });
      updateStatus();
    }
    function updateStatus(){
      container.querySelector('#memMyScore').textContent = myScore;
      container.querySelector('#memOppScore').textContent = oppScore;
      if(finished) return;
      statusEl.textContent = myTurn ? 'نوبت توست — دو کارت رو باز کن' : (vsAI?'نوبت هوش مصنوعی...':'نوبت دوستته...');
    }

    function onCardClick(i){
      if(locked || !myTurn || finished) return;
      if(matched.includes(i) || flipped.includes(i)) return;
      flipped.push(i);
      if(!vsAI) mpSend({ t:'flip', i });
      renderBoard();
      if(flipped.length===2) checkPair();
    }

    function checkPair(){
      locked = true;
      const [a,b] = flipped;
      const isMatch = deck[a]===deck[b];
      setTimeout(()=>{
        if(finished) return;
        if(isMatch){
          matched.push(a,b);
          if(myTurn) myScore++; else oppScore++;
        }
        flipped = [];
        locked = false;
        if(matched.length>=deck.length){
          finished = true;
          endGame();
          return;
        }
        if(!isMatch){ myTurn = !myTurn; }
        renderBoard();
        if(vsAI && !myTurn) setTimeout(()=>{ if(!finished) aiTurn(); }, 600);
      }, 700);
    }

    function aiTurn(){
      if(finished) return;
      const avail = deck.map((_,i)=>i).filter(i=>!matched.includes(i));
      if(avail.length<2) return;
      // AI has a small chance to "remember" a known pair if any seen before (simplified: random with slight bias)
      const i1 = pickRandom(avail);
      flipped.push(i1);
      renderBoard();
      setTimeout(()=>{
        if(finished) return;
        const avail2 = deck.map((_,i)=>i).filter(i=>!matched.includes(i) && i!==i1);
        const i2 = pickRandom(avail2);
        flipped.push(i2);
        renderBoard();
        checkPair();
      }, 500);
    }

    function endGame(){
      actionsEl.classList.remove('hidden');
      if(myScore>oppScore){
        statusEl.textContent = `بردی! ${myScore} - ${oppScore} 🎉`;
        const best = parseInt(localStorage.getItem('best_memory')||'0');
        localStorage.setItem('best_memory', String(best+1));
      } else if(oppScore>myScore){
        statusEl.textContent = `باختی... ${myScore} - ${oppScore}`;
      } else {
        statusEl.textContent = `مساوی شد! ${myScore} - ${oppScore}`;
      }
    }

    if(!vsAI){
      mpOnMessage = (data)=>{
        if(data.t==='deck'){
          deck = data.deck; myTurn = false;
          renderBoard();
        } else if(data.t==='flip'){
          flipped.push(data.i);
          renderBoard();
          if(flipped.length===2) checkPair();
        } else if(data.t==='again'){
          resetGame(amHost);
        }
      };
    }

    function resetGame(reDeal){
      matched=[]; flipped=[]; myScore=0; oppScore=0; locked=false; finished=false;
      actionsEl.classList.add('hidden');
      if(vsAI){ deck = buildDeck(); myTurn = true; }
      else if(amHost){ deck = buildDeck(); myTurn = true; mpSend({ t:'deck', deck }); }
      else { myTurn = false; }
      renderBoard();
    }

    container.querySelector('#memAgainBtn').addEventListener('click', ()=>{
      resetGame();
      if(!vsAI) mpSend({ t:'again' });
    });

    if(vsAI || amHost){
      renderBoard();
      if(!vsAI) mpSend({ t:'deck', deck });
    } else {
      statusEl.textContent = 'در حال دریافت برد بازی از میزبان...';
    }

    return { destroy(){ finished=true; mpOnMessage=null; } };
  }
});

/* ============================================================
   4. MINESWEEPER DUEL (بمب‌چین) — race to clear safe cells, avoid bombs
   ============================================================ */
registerMinigame({
  id:'minesweeper', title:'بمب‌چین', emoji:'💣', desc:'خانه‌ها رو انتخاب کن! بمب نخوری برنده‌ای!', bestKey:'best_minesweeper',

  mount(container, mode, opts){
    let vsAI = (mode==='solo');
    let amHost = opts.isHost;
    const SIZE = 6, BOMBS = 6;
    let grid, myScore=0, oppScore=0, myTurn, finished=false, opened=new Set();

    function buildGrid(){
      const cells = Array(SIZE*SIZE).fill(0);
      let placed=0;
      while(placed<BOMBS){
        const i = rngInt(SIZE*SIZE);
        if(cells[i]!==9){ cells[i]=9; placed++; }
      }
      for(let i=0;i<cells.length;i++){
        if(cells[i]===9) continue;
        const r=Math.floor(i/SIZE), c=i%SIZE;
        let count=0;
        for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++){
          if(dr===0&&dc===0) continue;
          const nr=r+dr, nc=c+dc;
          if(nr>=0&&nr<SIZE&&nc>=0&&nc<SIZE && cells[nr*SIZE+nc]===9) count++;
        }
        cells[i]=count;
      }
      return cells;
    }

    if(vsAI){ grid = buildGrid(); myTurn=true; }
    else if(amHost){ grid = buildGrid(); myTurn=true; }
    else { grid = null; myTurn=false; }

    container.innerHTML = `
      <div class="game-score-row">
        <div class="game-score-chip me"><div class="label">تو</div><div class="value" id="mswMyScore">0</div></div>
        <div class="game-score-chip opp"><div class="label">${vsAI?'هوش مصنوعی':'دوستت'}</div><div class="value" id="mswOppScore">0</div></div>
      </div>
      <div class="game-status" id="mswStatus">در حال آماده‌سازی...</div>
      <div class="msw-board" id="mswBoard" style="grid-template-columns:repeat(${SIZE},1fr);"></div>
      <div class="game-actions hidden" id="mswActions"><button class="btn btn-secondary" id="mswAgainBtn">بازی دوباره</button></div>
    `;
    const boardEl = container.querySelector('#mswBoard');
    const statusEl = container.querySelector('#mswStatus');
    const actionsEl = container.querySelector('#mswActions');

    function renderBoard(){
      boardEl.innerHTML = '';
      grid.forEach((v,i)=>{
        const cell = document.createElement('div');
        let cls = 'msw-cell';
        const isOpen = opened.has(i);
        if(isOpen) cls += v===9 ? ' bomb' : ' open';
        cell.className = cls;
        if(isOpen){
          cell.textContent = v===9 ? '💣' : (v>0 ? v : '');
          if(v>0 && v<9) cell.classList.add('msw-n'+v);
        }
        cell.addEventListener('click', ()=>onCellClick(i));
        boardEl.appendChild(cell);
      });
      updateStatus();
    }
    function updateStatus(){
      container.querySelector('#mswMyScore').textContent = myScore;
      container.querySelector('#mswOppScore').textContent = oppScore;
      if(finished) return;
      statusEl.textContent = myTurn ? 'نوبت توست — یه خونه باز کن' : (vsAI?'نوبت هوش مصنوعی...':'نوبت دوستته...');
    }

    function onCellClick(i){
      if(finished || !myTurn || opened.has(i)) return;
      applyOpen(i, true);
      if(!vsAI) mpSend({ t:'open', i });
    }

    function applyOpen(i, mine){
      opened.add(i);
      const isBomb = grid[i]===9;
      if(isBomb){
        if(mine) oppScore++; else myScore++; // opening a bomb gives the OTHER player a point
      } else {
        if(mine) myScore++; else oppScore++;
      }
      renderBoard();
      checkEnd();
      if(!finished){
        myTurn = !myTurn;
        renderBoard();
        if(vsAI && !myTurn) setTimeout(aiTurn, 550);
      }
    }

    function aiTurn(){
      if(finished) return;
      const avail = grid.map((_,i)=>i).filter(i=>!opened.has(i));
      if(!avail.length) return;
      const i = pickRandom(avail);
      applyOpen(i, false);
    }

    function checkEnd(){
      const safeTotal = SIZE*SIZE - BOMBS;
      const safeOpened = [...opened].filter(i=>grid[i]!==9).length;
      if(safeOpened>=safeTotal){
        finished = true;
        endGame();
      }
    }

    function endGame(){
      actionsEl.classList.remove('hidden');
      if(myScore>oppScore){
        statusEl.textContent = `بردی! ${myScore} - ${oppScore} 🎉`;
        const best = parseInt(localStorage.getItem('best_minesweeper')||'0');
        localStorage.setItem('best_minesweeper', String(best+1));
      } else if(oppScore>myScore){
        statusEl.textContent = `باختی... ${myScore} - ${oppScore}`;
      } else {
        statusEl.textContent = `مساوی شد! ${myScore} - ${oppScore}`;
      }
    }

    if(!vsAI){
      mpOnMessage = (data)=>{
        if(data.t==='grid'){
          grid = data.grid; myTurn=false; opened=new Set();
          renderBoard();
        } else if(data.t==='open'){
          applyOpen(data.i, false);
        } else if(data.t==='again'){
          resetGame();
        }
      };
    }

    function resetGame(){
      myScore=0; oppScore=0; finished=false; opened=new Set();
      actionsEl.classList.add('hidden');
      if(vsAI){ grid = buildGrid(); myTurn=true; }
      else if(amHost){ grid = buildGrid(); myTurn=true; mpSend({ t:'grid', grid }); }
      else { myTurn=false; }
      renderBoard();
    }

    if(vsAI || amHost){
      renderBoard();
      if(!vsAI) mpSend({ t:'grid', grid });
    } else {
      statusEl.textContent = 'در حال دریافت برد بازی از میزبان...';
    }

    container.querySelector('#mswAgainBtn').addEventListener('click', ()=>{
      resetGame();
      if(!vsAI) mpSend({ t:'again' });
    });

    return { destroy(){ finished=true; mpOnMessage=null; } };
  }
});

/* ============================================================
   5. PONG (پینگ‌پونگ فضایی) — host authoritative, first to 7
   ============================================================ */
registerMinigame({
  id:'pong', title:'پینگ پونگ فضایی', emoji:'🏓', desc:'توپ رو با سفینه‌ات بزن! اول به ۷ امتیاز برسه برنده‌ست!', bestKey:'best_pong',

  mount(container, mode, opts){
    let vsAI = (mode==='solo');
    let amHost = opts.isHost;
    const WIN_SCORE = 7;
    let raf=null, finished=false;

    container.innerHTML = `
      <div class="game-score-row">
        <div class="game-score-chip me"><div class="label">تو</div><div class="value" id="pongMyScore">0</div></div>
        <div class="game-score-chip opp"><div class="label">${vsAI?'هوش مصنوعی':'دوستت'}</div><div class="value" id="pongOppScore">0</div></div>
      </div>
      <canvas id="pongCanvas" width="300" height="420"></canvas>
      <div class="game-status" id="pongStatus">با کشیدن انگشتت، سفینه رو حرکت بده</div>
      <div class="game-actions hidden" id="pongActions"><button class="btn btn-secondary" id="pongAgainBtn">بازی دوباره</button></div>
    `;
    const canvas = container.querySelector('#pongCanvas');
    const ctx = canvas.getContext('2d');
    const statusEl = container.querySelector('#pongStatus');
    const actionsEl = container.querySelector('#pongActions');
    const W = canvas.width, H = canvas.height;
    const PADDLE_W=64, PADDLE_H=10, BALL_R=7;

    // In local/solo coordinate space: "my" paddle is bottom, opponent paddle top.
    // In online play, host simulates physics, guest only sends its own paddle x and receives full state.
    let myPaddleX = W/2, oppPaddleX = W/2;
    let ball = { x:W/2, y:H/2, vx: (Math.random()<0.5?-1:1)*2.6, vy:-3.4 };
    let myScore=0, oppScore=0;

    function resetBall(dir){
      ball.x=W/2; ball.y=H/2;
      ball.vx = (Math.random()<0.5?-1:1)*2.6;
      ball.vy = dir*3.4;
    }

    function draw(){
      ctx.clearRect(0,0,W,H);
      // stars bg
      ctx.fillStyle='#0a0e1f'; ctx.fillRect(0,0,W,H);
      // opp paddle (top)
      ctx.fillStyle='#ff6b5e';
      ctx.fillRect(oppPaddleX-PADDLE_W/2, 16, PADDLE_W, PADDLE_H);
      // my paddle (bottom)
      ctx.fillStyle='#5fe3b0';
      ctx.fillRect(myPaddleX-PADDLE_W/2, H-26, PADDLE_W, PADDLE_H);
      // ball
      ctx.beginPath();
      ctx.fillStyle='#f2b542';
      ctx.arc(ball.x, ball.y, BALL_R, 0, Math.PI*2);
      ctx.fill();
      // mid line
      ctx.strokeStyle='rgba(255,255,255,.08)';
      ctx.setLineDash([6,6]);
      ctx.beginPath(); ctx.moveTo(0,H/2); ctx.lineTo(W,H/2); ctx.stroke();
      ctx.setLineDash([]);
    }

    function updateScoreUI(){
      container.querySelector('#pongMyScore').textContent = myScore;
      container.querySelector('#pongOppScore').textContent = oppScore;
    }

    const isSimAuthority = vsAI || amHost; // who runs ball physics

    function step(){
      if(finished) return;
      if(isSimAuthority){
        ball.x += ball.vx; ball.y += ball.vy;
        if(ball.x<BALL_R || ball.x>W-BALL_R) ball.vx*=-1;

        // collide with my paddle (bottom)
        if(ball.y > H-30-BALL_R && ball.y < H-20 && Math.abs(ball.x-myPaddleX)<PADDLE_W/2+BALL_R && ball.vy>0){
          ball.vy *= -1.04; ball.vx += (ball.x-myPaddleX)*0.04;
        }
        // collide with opp paddle (top)
        if(ball.y < 26+BALL_R && ball.y > 16 && Math.abs(ball.x-oppPaddleX)<PADDLE_W/2+BALL_R && ball.vy<0){
          ball.vy *= -1.04; ball.vx += (ball.x-oppPaddleX)*0.04;
        }
        // out of bounds -> score
        if(ball.y < 0){ myScore++; checkEndOrReset(-1); }
        else if(ball.y > H){ oppScore++; checkEndOrReset(1); }

        if(vsAI){
          // simple AI tracks ball x with limited speed
          const targetX = ball.x;
          oppPaddleX += Math.sign(targetX-oppPaddleX)*Math.min(3.4, Math.abs(targetX-oppPaddleX));
          oppPaddleX = Math.max(PADDLE_W/2, Math.min(W-PADDLE_W/2, oppPaddleX));
        } else {
          // send authoritative state to guest
          mpSend({ t:'state', ball, oppPaddleX:myPaddleX, hostPaddleX:myPaddleX, myScore, oppScore });
        }
      }
      draw();
      updateScoreUI();
      if(!finished) raf = requestAnimationFrame(step);
    }

    function checkEndOrReset(dir){
      if(myScore>=WIN_SCORE || oppScore>=WIN_SCORE){
        endGame();
      } else {
        resetBall(dir);
      }
    }

    function endGame(){
      finished = true;
      actionsEl.classList.remove('hidden');
      if(myScore>oppScore){
        statusEl.textContent = `بردی! ${myScore} - ${oppScore} 🎉`;
        const best = parseInt(localStorage.getItem('best_pong')||'0');
        localStorage.setItem('best_pong', String(best+1));
      } else {
        statusEl.textContent = `باختی... ${myScore} - ${oppScore}`;
      }
      updateScoreUI();
      if(!vsAI && amHost) mpSend({ t:'end', myScore, oppScore });
    }

    // input: drag to move my paddle (always bottom from my own perspective)
    function setPaddleFromClientX(clientX){
      const rect = canvas.getBoundingClientRect();
      const x = (clientX-rect.left) * (W/rect.width);
      myPaddleX = Math.max(PADDLE_W/2, Math.min(W-PADDLE_W/2, x));
      if(!vsAI && !amHost){ mpSend({ t:'paddle', x:myPaddleX }); }
    }
    canvas.addEventListener('touchstart', e=>{ e.preventDefault(); setPaddleFromClientX(e.touches[0].clientX); }, {passive:false});
    canvas.addEventListener('touchmove', e=>{ e.preventDefault(); setPaddleFromClientX(e.touches[0].clientX); }, {passive:false});
    canvas.addEventListener('mousedown', e=>setPaddleFromClientX(e.clientX));
    canvas.addEventListener('mousemove', e=>{ if(e.buttons===1) setPaddleFromClientX(e.clientX); });

    if(!vsAI){
      mpOnMessage = (data)=>{
        if(amHost && data.t==='paddle'){
          oppPaddleX = data.x;
        } else if(!amHost && data.t==='state'){
          // guest mirrors host's simulation; from guest's screen, host is "opponent" (top)
          ball = { x:data.ball.x, y:H-data.ball.y, vx:-data.ball.vx, vy:-data.ball.vy };
          oppPaddleX = data.hostPaddleX;
          myScore = data.oppScore; oppScore = data.myScore;
          draw(); updateScoreUI();
        } else if(!amHost && data.t==='end'){
          finished = true;
          myScore = data.oppScore; oppScore = data.myScore;
          actionsEl.classList.remove('hidden');
          statusEl.textContent = myScore>oppScore ? `بردی! ${myScore} - ${oppScore} 🎉` : `باختی... ${myScore} - ${oppScore}`;
          if(myScore>oppScore){ const best = parseInt(localStorage.getItem('best_pong')||'0'); localStorage.setItem('best_pong', String(best+1)); }
          updateScoreUI();
        } else if(data.t==='again'){
          resetGame();
        }
      };
    }

    function resetGame(){
      myScore=0; oppScore=0; finished=false;
      myPaddleX=W/2; oppPaddleX=W/2;
      resetBall(Math.random()<0.5?-1:1);
      actionsEl.classList.add('hidden');
      updateScoreUI();
      if(isSimAuthority){ raf = requestAnimationFrame(step); }
    }

    container.querySelector('#pongAgainBtn').addEventListener('click', ()=>{
      resetGame();
      if(!vsAI) mpSend({ t:'again' });
    });

    draw(); updateScoreUI();
    if(isSimAuthority) raf = requestAnimationFrame(step);

    return { destroy(){ finished=true; if(raf) cancelAnimationFrame(raf); mpOnMessage=null; } };
  }
});

/* ============================================================
   6. SNAKE DUEL (مار خرپلنگی) — shared board, two snakes, host authoritative
   ============================================================ */
registerMinigame({
  id:'snake', title:'مار خرپلنگی', emoji:'🐍', desc:'سیب بخور، بزرگ‌تر شو! آخرین مار زنده برنده‌ست!', bestKey:'best_snake',

  mount(container, mode, opts){
    let vsAI = (mode==='solo');
    let amHost = opts.isHost;
    const GRID = 16, CELL = 18;
    let raf=null, finished=false, tickHandle=null;

    container.innerHTML = `
      <div class="game-status" id="snakeStatus">با کشیدن انگشتت مسیر مارو عوض کن</div>
      <canvas id="snakeCanvas" width="${GRID*CELL}" height="${GRID*CELL}"></canvas>
      <div class="game-actions hidden" id="snakeActions"><button class="btn btn-secondary" id="snakeAgainBtn">بازی دوباره</button></div>
    `;
    const canvas = container.querySelector('#snakeCanvas');
    const ctx = canvas.getContext('2d');
    const statusEl = container.querySelector('#snakeStatus');
    const actionsEl = container.querySelector('#snakeActions');

    const isSimAuthority = vsAI || amHost;

    let mySnake, oppSnake, myDir, oppDir, food, myAlive, oppAlive;

    function initState(){
      mySnake = [{x:3,y:GRID-4},{x:2,y:GRID-4},{x:1,y:GRID-4}];
      oppSnake = [{x:GRID-4,y:3},{x:GRID-3,y:3},{x:GRID-2,y:3}];
      myDir = {x:1,y:0}; oppDir = {x:-1,y:0};
      myAlive = true; oppAlive = true;
      food = randomFood();
    }
    function randomFood(){
      let f;
      do{ f = {x:rngInt(GRID), y:rngInt(GRID)}; }
      while(mySnake.some(s=>s.x===f.x&&s.y===f.y) || oppSnake.some(s=>s.x===f.x&&s.y===f.y));
      return f;
    }

    function draw(){
      ctx.fillStyle='#05080f'; ctx.fillRect(0,0,GRID*CELL,GRID*CELL);
      ctx.fillStyle='#f2b542';
      ctx.beginPath(); ctx.arc(food.x*CELL+CELL/2, food.y*CELL+CELL/2, CELL*0.32, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = myAlive ? '#5fe3b0' : 'rgba(95,227,176,.25)';
      mySnake.forEach(s=>ctx.fillRect(s.x*CELL+1, s.y*CELL+1, CELL-2, CELL-2));
      ctx.fillStyle = oppAlive ? '#ff6b5e' : 'rgba(255,107,94,.25)';
      oppSnake.forEach(s=>ctx.fillRect(s.x*CELL+1, s.y*CELL+1, CELL-2, CELL-2));
    }

    function moveSnake(snake, dir){
      const head = { x:snake[0].x+dir.x, y:snake[0].y+dir.y };
      snake.unshift(head);
      return head;
    }
    function checkCrash(snake, head, otherSnake){
      if(head.x<0||head.x>=GRID||head.y<0||head.y>=GRID) return true;
      for(let i=1;i<snake.length;i++) if(snake[i].x===head.x && snake[i].y===head.y) return true;
      if(otherSnake.some(s=>s.x===head.x&&s.y===head.y)) return true;
      return false;
    }

    function tick(){
      if(finished) return;
      if(isSimAuthority){
        if(myAlive){
          const h = moveSnake(mySnake, myDir);
          if(checkCrash(mySnake, h, oppSnake)) myAlive=false;
          else if(h.x===food.x && h.y===food.y) food=randomFood();
          else mySnake.pop();
        }
        if(vsAI){
          if(oppAlive){
            aiSteer();
            const h2 = moveSnake(oppSnake, oppDir);
            if(checkCrash(oppSnake, h2, mySnake)) oppAlive=false;
            else if(h2.x===food.x && h2.y===food.y) food=randomFood();
            else oppSnake.pop();
          }
        }
        draw();
        if(!myAlive || !oppAlive){ endGame(); return; }
        if(!vsAI) mpSend({ t:'state', mySnake, oppSnake, food, myAlive, oppAlive });
      }
    }

    function aiSteer(){
      const head = oppSnake[0];
      const options = [{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}]
        .filter(d=>!(d.x===-oppDir.x && d.y===-oppDir.y));
      options.sort((a,b)=>{
        const da = Math.abs(head.x+a.x-food.x)+Math.abs(head.y+a.y-food.y);
        const db = Math.abs(head.x+b.x-food.x)+Math.abs(head.y+b.y-food.y);
        return da-db;
      });
      for(const d of options){
        const nh = {x:head.x+d.x, y:head.y+d.y};
        if(!checkCrash(oppSnake, nh, mySnake)){ oppDir = d; return; }
      }
      oppDir = options[0];
    }

    function endGame(){
      finished = true;
      actionsEl.classList.remove('hidden');
      let res;
      if(myAlive && !oppAlive) res='win';
      else if(!myAlive && oppAlive) res='lose';
      else res='draw';
      statusEl.textContent = res==='win' ? 'بردی! 🎉' : res==='lose' ? 'باختی...' : 'هم‌زمان به دیوار خوردید! مساوی';
      if(res==='win'){ const best=parseInt(localStorage.getItem('best_snake')||'0'); localStorage.setItem('best_snake', String(best+1)); }
      draw();
      if(!vsAI && amHost) mpSend({ t:'end', myAlive, oppAlive });
    }

    function setDirFromDelta(dx,dy){
      if(Math.abs(dx)>Math.abs(dy)){
        if(dx>0 && myDir.x!==-1) myDir={x:1,y:0};
        else if(dx<0 && myDir.x!==1) myDir={x:-1,y:0};
      } else {
        if(dy>0 && myDir.y!==-1) myDir={x:0,y:1};
        else if(dy<0 && myDir.y!==1) myDir={x:0,y:-1};
      }
      if(!isSimAuthority) mpSend({ t:'dir', dir:myDir });
    }

    let touchStart=null;
    canvas.addEventListener('touchstart', e=>{ touchStart={x:e.touches[0].clientX,y:e.touches[0].clientY}; }, {passive:true});
    canvas.addEventListener('touchend', e=>{
      if(!touchStart) return;
      const dx = e.changedTouches[0].clientX-touchStart.x;
      const dy = e.changedTouches[0].clientY-touchStart.y;
      if(Math.abs(dx)>20 || Math.abs(dy)>20) setDirFromDelta(dx,dy);
      touchStart=null;
    }, {passive:true});
    document.addEventListener('keydown', keyHandler);
    function keyHandler(e){
      if(container.offsetParent===null) return; // not visible anymore
      if(e.key==='ArrowUp'){ e.preventDefault(); setDirFromDelta(0,-1); }
      else if(e.key==='ArrowDown'){ e.preventDefault(); setDirFromDelta(0,1); }
      else if(e.key==='ArrowLeft'){ e.preventDefault(); setDirFromDelta(-1,0); }
      else if(e.key==='ArrowRight'){ e.preventDefault(); setDirFromDelta(1,0); }
    }

    if(!vsAI){
      mpOnMessage = (data)=>{
        if(amHost && data.t==='dir'){
          // guest's snake is "opp" from host's perspective
          const d=data.dir;
          if(!(d.x===-oppDir.x && d.y===-oppDir.y)) oppDir = d;
        } else if(!amHost && data.t==='state'){
          // mirror: from guest's perspective, host's mySnake is my opponent
          mySnake = data.oppSnake; oppSnake = data.mySnake; food = data.food;
          myAlive = data.oppAlive; oppAlive = data.myAlive;
          draw();
          if(!myAlive || !oppAlive) finished = true;
        } else if(!amHost && data.t==='end'){
          finished = true;
          myAlive = data.oppAlive; oppAlive = data.myAlive;
          actionsEl.classList.remove('hidden');
          let res = (myAlive && !oppAlive) ? 'win' : (!myAlive && oppAlive) ? 'lose' : 'draw';
          statusEl.textContent = res==='win' ? 'بردی! 🎉' : res==='lose' ? 'باختی...' : 'مساوی شد';
          if(res==='win'){ const best=parseInt(localStorage.getItem('best_snake')||'0'); localStorage.setItem('best_snake', String(best+1)); }
        } else if(data.t==='dir' && !amHost){
          // host won't send dir to guest; ignore
        } else if(data.t==='again'){
          resetGame();
        }
      };
    }

    function resetGame(){
      finished = false;
      actionsEl.classList.add('hidden');
      if(isSimAuthority) initState();
      draw();
      if(tickHandle) clearInterval(tickHandle);
      if(isSimAuthority) tickHandle = setInterval(tick, 160);
    }

    container.querySelector('#snakeAgainBtn').addEventListener('click', ()=>{
      resetGame();
      if(!vsAI) mpSend({ t:'again' });
    });

    if(isSimAuthority){ initState(); draw(); tickHandle = setInterval(tick, 160); }
    else { statusEl.textContent = 'در حال اتصال به بازی میزبان...'; }

    return { destroy(){
      finished=true;
      if(tickHandle) clearInterval(tickHandle);
      document.removeEventListener('keydown', keyHandler);
      mpOnMessage=null;
    } };
  }
});

/* ============================================================
   7. SHOOTING RANGE (تیراندازی هدف) — simultaneous, most hits in 30s wins
   ============================================================ */
registerMinigame({
  id:'shooting', title:'تیراندازی هدف', emoji:'🎯', desc:'هدف‌های متحرک رو بزن! هر کی بیشتر زد برنده‌ست!', bestKey:'best_shooting',

  mount(container, mode, opts){
    let vsAI = (mode==='solo');
    let amHost = opts.isHost;
    const DURATION = 30;
    let timeLeft = DURATION, myScore=0, oppScore=0, finished=false, spawnHandle=null, timerHandle=null;
    let targets = [];

    container.innerHTML = `
      <div class="game-score-row">
        <div class="game-score-chip me"><div class="label">تو</div><div class="value" id="shootMyScore">0</div></div>
        <div class="game-score-chip opp"><div class="label">${vsAI?'هوش مصنوعی':'دوستت'}</div><div class="value" id="shootOppScore">0</div></div>
      </div>
      <div class="game-status" id="shootStatus">${DURATION} ثانیه فرصت داری — بزن!</div>
      <div id="shootArena" style="position:relative; width:min(320px,88vw); height:340px; background:#05080f; border-radius:16px; overflow:hidden;"></div>
      <div class="game-actions hidden" id="shootActions"><button class="btn btn-secondary" id="shootAgainBtn">بازی دوباره</button></div>
    `;
    const arena = container.querySelector('#shootArena');
    const statusEl = container.querySelector('#shootStatus');
    const actionsEl = container.querySelector('#shootActions');

    function updateScoreUI(){
      container.querySelector('#shootMyScore').textContent = myScore;
      container.querySelector('#shootOppScore').textContent = oppScore;
    }

    function spawnTarget(){
      if(finished) return;
      const size = 36 + rngInt(20);
      const el = document.createElement('div');
      el.className = 'shoot-target';
      const x = rngInt(arena.clientWidth - size);
      const y = rngInt(arena.clientHeight - size);
      el.style.width = size+'px'; el.style.height = size+'px';
      el.style.left = x+'px'; el.style.top = y+'px';
      arena.appendChild(el);
      const lifeMs = 1100;
      const timeout = setTimeout(()=>{ el.remove(); }, lifeMs);
      el.addEventListener('click', ()=>{
        if(finished) return;
        clearTimeout(timeout);
        el.remove();
        myScore++;
        updateScoreUI();
        if(!vsAI) mpSend({ t:'score', score:myScore });
      });
      el.addEventListener('touchstart', e=>{ e.preventDefault(); el.dispatchEvent(new Event('click')); }, {passive:false});
    }

    function aiScoreLoop(){
      if(finished) return;
      if(Math.random()<0.62){ oppScore++; updateScoreUI(); }
    }

    function tickTimer(){
      timeLeft--;
      statusEl.textContent = `${timeLeft} ثانیه باقیست`;
      if(timeLeft<=0) endGame();
    }

    function endGame(){
      finished = true;
      clearInterval(spawnHandle); clearInterval(timerHandle);
      arena.innerHTML='';
      actionsEl.classList.remove('hidden');
      if(myScore>oppScore){
        statusEl.textContent = `بردی! ${myScore} - ${oppScore} 🎉`;
        const best = parseInt(localStorage.getItem('best_shooting')||'0');
        if(myScore>best) localStorage.setItem('best_shooting', String(myScore));
      } else if(oppScore>myScore){
        statusEl.textContent = `باختی... ${myScore} - ${oppScore}`;
      } else {
        statusEl.textContent = `مساوی شد! ${myScore} - ${oppScore}`;
      }
      if(!vsAI && amHost) mpSend({ t:'end', myScore, oppScore });
    }

    if(!vsAI){
      mpOnMessage = (data)=>{
        if(data.t==='score'){ oppScore = data.score; updateScoreUI(); }
        else if(data.t==='end' && !amHost){
          finished = true; clearInterval(spawnHandle); clearInterval(timerHandle); arena.innerHTML='';
          myScore = data.oppScore; oppScore = data.myScore;
          actionsEl.classList.remove('hidden');
          statusEl.textContent = myScore>oppScore ? `بردی! ${myScore} - ${oppScore} 🎉` : myScore<oppScore ? `باختی... ${myScore} - ${oppScore}` : `مساوی شد! ${myScore} - ${oppScore}`;
          if(myScore>oppScore){ const best=parseInt(localStorage.getItem('best_shooting')||'0'); if(myScore>best) localStorage.setItem('best_shooting', String(myScore)); }
          updateScoreUI();
        } else if(data.t==='again'){ resetGame(); }
      };
    }

    function resetGame(){
      timeLeft=DURATION; myScore=0; oppScore=0; finished=false; arena.innerHTML='';
      actionsEl.classList.add('hidden');
      statusEl.textContent = `${DURATION} ثانیه فرصت داری — بزن!`;
      updateScoreUI();
      spawnHandle = setInterval(spawnTarget, 650);
      timerHandle = setInterval(tickTimer, 1000);
      if(vsAI){ const aiHandle=setInterval(()=>{ if(finished){clearInterval(aiHandle);return;} aiScoreLoop(); }, 900); }
    }

    container.querySelector('#shootAgainBtn').addEventListener('click', ()=>{
      resetGame();
      if(!vsAI) mpSend({ t:'again' });
    });

    resetGame();
    updateScoreUI();

    return { destroy(){ finished=true; clearInterval(spawnHandle); clearInterval(timerHandle); mpOnMessage=null; } };
  }
});

/* ============================================================
   8. UNO (ساده‌شده) — host authoritative deck/turns
   ============================================================ */
registerMinigame({
  id:'uno', title:'بازی اونو', emoji:'🃏', desc:'کارت‌هاتو بریز و اول تموم کن! فراموش نکن «اونو» بگی!', bestKey:'best_uno',

  mount(container, mode, opts){
    let vsAI = (mode==='solo');
    let amHost = opts.isHost;
    const COLORS = ['red','blue','green','yellow'];
    let deck, myHand, oppHand, discard, currentColor, myTurn, finished=false, drawStack=0;

    function buildDeck(){
      let d = [];
      COLORS.forEach(c=>{
        for(let n=0;n<=9;n++){ d.push({color:c, value:String(n)}); if(n>0) d.push({color:c, value:String(n)}); }
        d.push({color:c, value:'skip'}); d.push({color:c, value:'skip'});
        d.push({color:c, value:'+2'}); d.push({color:c, value:'+2'});
      });
      for(let i=0;i<4;i++) d.push({color:'wild', value:'wild'});
      for(let i=d.length-1;i>0;i--){ const j=rngInt(i+1); [d[i],d[j]]=[d[j],d[i]]; }
      return d;
    }

    function dealInitial(){
      deck = buildDeck();
      myHand = deck.splice(0,7);
      oppHand = deck.splice(0,7);
      let first = deck.shift();
      while(first.color==='wild'){ deck.push(first); first = deck.shift(); }
      discard = [first];
      currentColor = first.color;
      myTurn = true;
    }

    if(vsAI || amHost) dealInitial();
    else { myHand=null; oppHand=null; myTurn=false; }

    container.innerHTML = `
      <div class="game-status" id="unoStatus">در حال آماده‌سازی...</div>
      <div class="uno-opp-row" id="unoOppRow"></div>
      <div class="uno-pile">
        <div class="uno-card back" id="unoDrawPile">${vsAI?'هوش مصنوعی':'دوست'}</div>
        <div class="uno-card" id="unoTopCard">?</div>
      </div>
      <div class="uno-hand" id="unoHand"></div>
      <div id="unoColorPicker" class="rps-row hidden" style="margin-top:10px;">
        <button class="rps-btn" data-color="red" style="background:#e84545;">●</button>
        <button class="rps-btn" data-color="blue" style="background:#2f7fe0;">●</button>
        <button class="rps-btn" data-color="green" style="background:#3cb56e;">●</button>
        <button class="rps-btn" data-color="yellow" style="background:#e8b830;">●</button>
      </div>
      <div class="game-actions hidden" id="unoActions"><button class="btn btn-secondary" id="unoAgainBtn">بازی دوباره</button></div>
    `;
    const statusEl = container.querySelector('#unoStatus');
    const oppRowEl = container.querySelector('#unoOppRow');
    const topCardEl = container.querySelector('#unoTopCard');
    const handEl = container.querySelector('#unoHand');
    const colorPickerEl = container.querySelector('#unoColorPicker');
    const actionsEl = container.querySelector('#unoActions');
    const drawPileEl = container.querySelector('#unoDrawPile');

    let pendingWildCard = null;

    function cardLabel(c){
      if(c.value==='skip') return '⦸';
      if(c.value==='+2') return '+2';
      if(c.value==='wild') return '★';
      return c.value;
    }

    function renderTop(){
      const top = discard[discard.length-1];
      topCardEl.className = 'uno-card ' + (top.color==='wild' ? currentColor : top.color);
      topCardEl.textContent = cardLabel(top);
    }

    function renderHand(){
      handEl.innerHTML = '';
      myHand.forEach((c,i)=>{
        const el = document.createElement('div');
        el.className = 'uno-card small ' + c.color;
        el.textContent = cardLabel(c);
        el.addEventListener('click', ()=>onPlayCard(i));
        handEl.appendChild(el);
      });
      oppRowEl.innerHTML = '';
      const oppCount = oppHand ? oppHand.length : 7;
      for(let i=0;i<oppCount;i++){ const el=document.createElement('div'); el.className='uno-opp-card'; oppRowEl.appendChild(el); }
    }

    function canPlay(c){
      const top = discard[discard.length-1];
      if(c.color==='wild') return true;
      if(c.color===currentColor) return true;
      if(c.value===top.value) return true;
      return false;
    }

    function updateStatus(){
      if(finished) return;
      statusEl.textContent = myTurn ? 'نوبت توست' : (vsAI?'نوبت هوش مصنوعی...':'نوبت دوستته...');
    }

    function onPlayCard(i){
      if(!myTurn || finished) return;
      const c = myHand[i];
      if(!canPlay(c)) { toastInline('این کارت رو الان نمی‌تونی بازی کنی'); return; }
      myHand.splice(i,1);
      discard.push(c);
      if(c.color==='wild'){
        pendingWildCard = c;
        colorPickerEl.classList.remove('hidden');
        renderHand(); renderTop();
        return;
      }
      currentColor = c.color;
      applyCardEffect(c);
      finalizePlay(c);
    }

    function applyCardEffect(c){
      if(c.value==='skip'){ /* extra turn for me handled in finalize by not switching */ }
      if(c.value==='+2'){ drawStack += 2; }
    }

    function finalizePlay(c, chosenColor){
      if(chosenColor) currentColor = chosenColor;
      renderHand(); renderTop();
      if(myHand.length===0){ endGame('win'); return; }
      const msg = { t:'play', card:c, color: chosenColor||c.color };
      if(!vsAI) mpSend(msg);
      let skipOpp = (c.value==='skip');
      let oppDrawsExtra = (c.value==='+2') ? 2 : 0;

      if(oppDrawsExtra>0){
        // opponent draws cards and loses turn
        if(vsAI){ for(let i=0;i<oppDrawsExtra;i++) drawCardInto(oppHand); renderHand(); }
        myTurn = true; // play again after forcing opp to draw & skip
      } else if(skipOpp){
        myTurn = true; // opponent skipped, I go again
      } else {
        myTurn = false;
      }
      updateStatus();
      if(vsAI && !myTurn) setTimeout(aiTurn, 700);
    }

    function drawCardInto(hand){
      if(deck.length===0){ deck = discard.splice(0, discard.length-1); for(let i=deck.length-1;i>0;i--){ const j=rngInt(i+1); [deck[i],deck[j]]=[deck[j],deck[i]]; } }
      hand.push(deck.shift());
    }

    container.querySelectorAll('#unoColorPicker .rps-btn').forEach(b=>{
      b.addEventListener('click', ()=>{
        colorPickerEl.classList.add('hidden');
        const color = b.dataset.color;
        applyCardEffect(pendingWildCard);
        finalizePlay(pendingWildCard, color);
        pendingWildCard = null;
      });
    });

    drawPileEl.addEventListener('click', ()=>{
      if(!myTurn || finished) return;
      drawCardInto(myHand);
      renderHand();
      myTurn = false;
      if(!vsAI) mpSend({ t:'draw' });
      updateStatus();
      if(vsAI) setTimeout(aiTurn, 700);
    });

    function aiTurn(){
      if(finished) return;
      const playable = oppHand.map((c,i)=>({c,i})).filter(x=>canPlay(x.c));
      if(playable.length){
        const pick = playable[0];
        oppHand.splice(pick.i,1);
        let color = pick.c.color;
        if(color==='wild') color = pickRandom(COLORS);
        discard.push(pick.c);
        currentColor = color;
        applyCardEffect(pick.c);
        renderHand(); renderTop();
        if(oppHand.length===0){ endGame('lose'); return; }
        let skipMe = (pick.c.value==='skip');
        let myDrawExtra = (pick.c.value==='+2') ? 2 : 0;
        if(myDrawExtra>0){ for(let i=0;i<myDrawExtra;i++) drawCardInto(myHand); renderHand(); myTurn=false; setTimeout(aiTurn,700); return; }
        myTurn = !skipMe;
        if(!myTurn) setTimeout(aiTurn, 700);
        else updateStatus();
      } else {
        drawCardInto(oppHand);
        renderHand();
        myTurn = true;
      }
      updateStatus();
    }

    function toastInline(msg){
      statusEl.textContent = msg;
      setTimeout(updateStatus, 1100);
    }

    function endGame(result){
      finished = true;
      actionsEl.classList.remove('hidden');
      if(result==='win'){
        statusEl.textContent = 'بردی! اونو! 🎉';
        const best = parseInt(localStorage.getItem('best_uno')||'0');
        localStorage.setItem('best_uno', String(best+1));
      } else {
        statusEl.textContent = 'باختی... دوستت زودتر کارتاشو تموم کرد';
      }
      if(!vsAI && amHost) mpSend({ t:'end', win: result==='win' });
    }

    if(!vsAI){
      mpOnMessage = (data)=>{
        if(data.t==='deal'){
          myHand = data.oppHand; oppHand = data.hostHandCount ? Array(data.hostHandCount).fill(0) : [];
          discard = data.discard; currentColor = data.currentColor; deck = Array(data.deckCount).fill(0);
          myTurn = false;
          renderHand(); renderTop(); updateStatus();
        } else if(data.t==='play'){
          const c = data.card;
          discard.push(c); currentColor = data.color;
          if(oppHand) oppHand.pop(); // approximate count tracking on guest side visualized via render below
          renderHand(); renderTop();
          let skip = (c.value==='skip');
          let drawExtra = (c.value==='+2') ? 2 : 0;
          if(drawExtra>0){ for(let i=0;i<drawExtra;i++) drawCardInto(myHand); renderHand(); myTurn=false; }
          else { myTurn = skip ? false : true; }
          updateStatus();
        } else if(data.t==='draw'){
          if(oppHand) oppHand.push(0);
          myTurn = true;
          renderHand(); updateStatus();
        } else if(data.t==='end'){
          finished = true;
          actionsEl.classList.remove('hidden');
          statusEl.textContent = data.win ? 'باختی... دوستت زودتر تموم کرد' : 'بردی! اونو! 🎉';
          if(!data.win){ const best=parseInt(localStorage.getItem('best_uno')||'0'); localStorage.setItem('best_uno', String(best+1)); }
        } else if(data.t==='again'){
          resetGame();
        }
      };
    }

    function resetGame(){
      finished=false; pendingWildCard=null; drawStack=0;
      actionsEl.classList.add('hidden');
      colorPickerEl.classList.add('hidden');
      if(vsAI || amHost){
        dealInitial();
        renderHand(); renderTop(); updateStatus();
        if(!vsAI) mpSend({ t:'deal', oppHand:oppHand, hostHandCount:myHand.length, discard, currentColor, deckCount:deck.length });
      } else {
        statusEl.textContent = 'در حال دریافت کارت‌ها از میزبان...';
      }
    }

    container.querySelector('#unoAgainBtn').addEventListener('click', ()=>{
      resetGame();
      if(!vsAI) mpSend({ t:'again' });
    });

    if(vsAI || amHost){
      renderHand(); renderTop(); updateStatus();
      if(!vsAI) mpSend({ t:'deal', oppHand:oppHand, hostHandCount:myHand.length, discard, currentColor, deckCount:deck.length });
    } else {
      statusEl.textContent = 'در حال دریافت کارت‌ها از میزبان...';
    }

    return { destroy(){ finished=true; mpOnMessage=null; } };
  }
});
/* ===================== MULTIPLAYER (PeerJS) LAYER ===================== */
/*
  Generic peer-to-peer connection layer used by every minigame's online mode.
  Room codes are 6-digit numbers. No personal server/API key needed —
  uses PeerJS's free public signaling broker plus free STUN/TURN servers.
*/

let mpPeer = null;
let mpConn = null;
let mpIsHost = false;
let mpRoomCode = null;
let mpOnMessage = null;     // callback(data) set by the active minigame
let mpOnConnChange = null;  // callback(connected:boolean)

const ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
  { urls: 'turn:openrelay.metered.ca:80', username: 'openrelayproject', credential: 'openrelayproject' },
  { urls: 'turn:openrelay.metered.ca:443', username: 'openrelayproject', credential: 'openrelayproject' },
  { urls: 'turn:openrelay.metered.ca:443?transport=tcp', username: 'openrelayproject', credential: 'openrelayproject' },
];
const PEER_SIGNAL_HOST = { host: '0.peerjs.com', port: 443, path: '/', secure: true };

function mpGenerateCode(){
  return Math.floor(100000 + Math.random()*900000).toString();
}

function mpTryHost(customId){
  return new Promise((resolve, reject)=>{
    let settled = false;
    const p = new Peer(customId, {
      host: PEER_SIGNAL_HOST.host, port: PEER_SIGNAL_HOST.port, path: PEER_SIGNAL_HOST.path,
      secure: PEER_SIGNAL_HOST.secure,
      config: { iceServers: ICE_SERVERS, iceCandidatePoolSize: 4 }
    });
    const timer = setTimeout(()=>{
      if(!settled){ settled=true; try{p.destroy();}catch(e){} reject(new Error('timeout')); }
    }, 12000);
    p.on('open', id=>{
      if(settled) return; settled=true; clearTimeout(timer);
      resolve({ peer:p, id });
    });
    p.on('error', err=>{
      if(settled) return; settled=true; clearTimeout(timer);
      try{p.destroy();}catch(e){}
      reject(err);
    });
  });
}

async function mpInitPeer(customId){
  let lastErr=null;
  for(let i=0;i<3;i++){
    try{ return await mpTryHost(customId); }
    catch(e){
      lastErr=e;
      if(e && e.type==='unavailable-id') throw e;
      if(i<2) await new Promise(r=>setTimeout(r,300));
    }
  }
  throw lastErr;
}

function mpTeardown(){
  if(mpConn){ try{mpConn.close();}catch(e){} mpConn=null; }
  if(mpPeer){ try{mpPeer.destroy();}catch(e){} mpPeer=null; }
  mpIsHost=false; mpRoomCode=null; mpOnMessage=null; mpOnConnChange=null; mpSendQueue=[];
}

let mpSendQueue = [];

function mpSetupConnection(){
  mpConn.on('data', data=>{ if(mpOnMessage) mpOnMessage(data); });
  mpConn.on('close', ()=>{
    if(mpOnConnChange) mpOnConnChange(false);
    if(document.getElementById('screen-game').classList.contains('active')){
      showToast('دوستت از بازی خارج شد 👋');
      teardownActiveGame();
      showScreen('screen-minihub');
    }
  });
  const flush = ()=>{
    if(mpConn.open && mpSendQueue.length){
      const pending = mpSendQueue; mpSendQueue = [];
      pending.forEach(d=>{ try{ mpConn.send(d); }catch(e){} });
    }
  };
  if(mpConn.open) flush();
  else mpConn.on('open', flush);
  if(mpOnConnChange) mpOnConnChange(true);
}

function mpSend(data){
  if(!mpConn) return;
  if(mpConn.open){ try{ mpConn.send(data); }catch(e){} }
  else { mpSendQueue.push(data); }
}

// Creates a room as host. Returns promise resolving with room code.
async function mpCreateRoom(prefix, onStatus){
  mpTeardown();
  mpIsHost = true;
  const code = mpGenerateCode();
  onStatus && onStatus('در حال ساخت اتاق...', '');
  try{
    const result = await mpInitPeer(prefix+'-'+code);
    mpPeer = result.peer;
    mpRoomCode = code;
    onStatus && onStatus('آماده! کد رو برای دوستت بفرست 📋', 'ok');
    mpPeer.on('connection', c=>{
      if(mpConn){ try{ c.close(); }catch(e){} return; }
      mpConn = c;
      mpSetupConnection();
      onStatus && onStatus('دوستت وصل شد!', 'ok');
    });
    mpPeer.on('error', err=>{
      onStatus && onStatus('اتصال قطع شد. دوباره وارد این صفحه شو.', 'err');
    });
    return code;
  }catch(e){
    onStatus && onStatus('خطا در ساخت اتاق: ' + (e.message||'دوباره امتحان کن'), 'err');
    throw e;
  }
}

// Joins a room as guest.
async function mpJoinRoom(prefix, code, onStatus){
  mpTeardown();
  mpIsHost = false;
  onStatus && onStatus('در حال وصل شدن...', '');
  try{
    const result = await mpInitPeer(prefix+'-guest-'+Date.now());
    mpPeer = result.peer;
    mpConn = mpPeer.connect(prefix+'-'+code, { reliable:true });
    return new Promise((resolve, reject)=>{
      let settled=false;
      mpConn.on('open', ()=>{
        if(settled) return; settled=true;
        mpSetupConnection();
        onStatus && onStatus('وصل شدی!', 'ok');
        resolve();
      });
      mpConn.on('error', ()=>{
        if(settled) return; settled=true;
        onStatus && onStatus('اتصال ناموفق بود', 'err');
        reject(new Error('conn-error'));
      });
      mpPeer.on('error', err=>{
        if(settled) return;
        if(err && (err.type==='peer-unavailable'||err.type==='network'||err.type==='server-error')){
          settled=true;
          onStatus && onStatus('پیدا نشد. کد رو چک کن', 'err');
          reject(err);
        }
      });
      setTimeout(()=>{
        if(!settled && (!mpConn || !mpConn.open)){
          settled=true;
          onStatus && onStatus('پیدا نشد. کد رو چک کن', 'err');
          reject(new Error('timeout'));
        }
      }, 15000);
    });
  }catch(e){
    onStatus && onStatus('خطا: ' + (e.message||'دوباره امتحان کن'), 'err');
    throw e;
  }
}

function mpCopyToClipboard(text){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).catch(()=>{ mpFallbackCopy(text); });
  } else {
    mpFallbackCopy(text);
  }
}
function mpFallbackCopy(text){
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position='fixed'; ta.style.opacity='0';
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand('copy'); }catch(e){}
  document.body.removeChild(ta);
}
/* ===================== MAIN APP: NAVIGATION, STORY ENGINE, SAVE SYSTEM ===================== */

const SAVE_KEY = 'peshtaz_save_v1';

let saveData = {
  playerId: null,
  chapterIndex: 0,
  flags: {}
};

function loadSave(){
  try{
    const raw = localStorage.getItem(SAVE_KEY);
    if(raw) saveData = Object.assign(saveData, JSON.parse(raw));
  }catch(e){}
}
function persistSave(){
  try{ localStorage.setItem(SAVE_KEY, JSON.stringify(saveData)); }catch(e){}
}

/* ============ SCREEN NAVIGATION ============ */
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
document.querySelectorAll('[data-back]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    teardownActiveGame();
    showScreen(btn.dataset.back);
  });
});

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(()=>t.classList.remove('show'), 2200);
}

/* ============ SPLASH ============ */
const SPLASH_TIPS = [
  "در حال زنگ تفریح شدن مدرسه...",
  "در حال پیدا کردن نصیری توی راهرو...",
  "در حال باز کردن دفتر آزرده...",
  "در حال آماده کردن تخته‌ی کلاس...",
  "در حال جمع کردن بچه‌های کلاس ۱۱..."
];
function runSplash(){
  const fill = document.getElementById('splashFill');
  const tip = document.getElementById('splashTip');
  let p = 0;
  tip.textContent = pickRandom(SPLASH_TIPS);
  const iv = setInterval(()=>{
    p += 8 + rngInt(10);
    if(p>=100){ p=100; clearInterval(iv); setTimeout(afterSplash, 220); }
    fill.style.width = p+'%';
  }, 110);
}
function afterSplash(){
  loadSave();
  if(saveData.playerId){
    goMenu();
  } else {
    showScreen('screen-namepick');
    renderNamePicker();
  }
}

/* ============ NAME PICKER ============ */
let npSelectedId = null;
let npActiveClass = 'انسانی';
function renderNamePicker(){
  const grid = document.getElementById('npGrid');
  grid.innerHTML = '';
  PLAYABLE[npActiveClass].forEach(ch=>{
    const card = document.createElement('div');
    card.className = 'np-card' + (npSelectedId===ch.id ? ' selected':'');
    card.innerHTML = `
      <div class="np-card-emoji">${ch.emoji}</div>
      <div class="np-card-name">${ch.name}</div>
      <div class="np-card-tag">${ch.tag}</div>
    `;
    card.addEventListener('click', ()=>{
      npSelectedId = ch.id;
      document.getElementById('npConfirmBtn').disabled = false;
      renderNamePicker();
    });
    grid.appendChild(card);
  });
}
document.querySelectorAll('.np-tab').forEach(tab=>{
  tab.addEventListener('click', ()=>{
    document.querySelectorAll('.np-tab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    npActiveClass = tab.dataset.class;
    renderNamePicker();
  });
});
document.getElementById('npConfirmBtn').addEventListener('click', ()=>{
  if(!npSelectedId) return;
  const isFirstPick = !saveData.playerId;
  saveData.playerId = npSelectedId;
  if(isFirstPick){
    saveData.chapterIndex = 0;
    saveData.flags = {};
  }
  persistSave();
  goMenu();
});

/* ============ MAIN MENU ============ */
function goMenu(){
  const ch = findCharacterById(saveData.playerId) || PLAYABLE["انسانی"][0];
  document.getElementById('menuAvatar').textContent = ch.emoji;
  document.getElementById('menuAvatar').style.borderColor = ch.color;
  document.getElementById('menuPlayerName').textContent = ch.name;
  const chapterCount = getChapterCount();
  const doneLabel = saveData.chapterIndex>=chapterCount ? 'داستان به پایان رسید 🏆' : `فصل ${toPersianDigits(saveData.chapterIndex+1)} از ${toPersianDigits(chapterCount)}`;
  document.getElementById('storyProgressLabel').textContent = doneLabel;
  showScreen('screen-menu');
}

function toPersianDigits(n){
  const map = {'0':'۰','1':'۱','2':'۲','3':'۳','4':'۴','5':'۵','6':'۶','7':'۷','8':'۸','9':'۹'};
  return String(n).split('').map(c=>map[c]!==undefined?map[c]:c).join('');
}

document.getElementById('menuSwitchBtn').addEventListener('click', ()=>{
  npSelectedId = saveData.playerId;
  showScreen('screen-namepick');
  const ch = findCharacterById(saveData.playerId);
  if(ch && PLAYABLE["تجربی"].some(c=>c.id===ch.id)){
    npActiveClass = 'تجربی';
    document.querySelectorAll('.np-tab').forEach(t=>t.classList.toggle('active', t.dataset.class==='تجربی'));
  }
  renderNamePicker();
  document.getElementById('npConfirmBtn').disabled = false;
});

document.getElementById('btnStory').addEventListener('click', startOrContinueStory);
document.getElementById('btnMinigames').addEventListener('click', openMinigameHub);
document.getElementById('btnCharacters').addEventListener('click', openCharacters);
document.getElementById('btnAbout').addEventListener('click', ()=>showScreen('screen-about'));

/* ============ CHARACTERS SCREEN ============ */
function openCharacters(){
  const list = document.getElementById('charactersList');
  let html = '';
  html += `<div class="char-section-title">🧔 مسئولین مدرسه</div>`;
  STAFF.forEach(s=>{
    html += charRowHtml(s.emoji, s.color, s.name, s.role, s.desc);
  });
  html += `<div class="char-section-title">📚 معلم‌ها</div>`;
  TEACHERS.forEach(t=>{
    html += charRowHtml(t.emoji, t.color, t.name, t.subject, t.desc);
  });
  html += `<div class="char-section-title">🎒 کلاس ۱۱ انسانی</div>`;
  PLAYABLE["انسانی"].forEach(c=>{
    html += charRowHtml(c.emoji, c.color, c.name, c.tag, '');
  });
  html += `<div class="char-extra-note">${EXTRA_CLASSMATES_HINT}</div>`;
  html += `<div class="char-section-title">🧪 کلاس ۱۱ تجربی</div>`;
  PLAYABLE["تجربی"].forEach(c=>{
    html += charRowHtml(c.emoji, c.color, c.name, c.tag, '');
  });
  html += `<div class="char-extra-note">${EXTRA_CLASSMATES_HINT}</div>`;
  list.innerHTML = html;
  showScreen('screen-characters');
}
function charRowHtml(emoji, color, name, role, desc){
  return `<div class="char-row">
    <div class="char-row-emoji" style="background:${color}22; border:1px solid ${color}55;">${emoji}</div>
    <div class="char-row-text">
      <div class="char-row-name">${name}</div>
      <div class="char-row-role">${role}</div>
      ${desc ? `<div class="char-row-desc">${desc}</div>` : ''}
    </div>
  </div>`;
}

/* ===================== STORY ENGINE ===================== */
let storyChapterIdx = 0;
let storyBeatIdx = 0;
let storyAwaitingMinigame = false;

function startOrContinueStory(){
  if(saveData.chapterIndex >= getChapterCount()){
    showToast('داستان به پایان رسیده! برو سراغ مینی‌گیم‌ها 🎮');
    return;
  }
  storyChapterIdx = saveData.chapterIndex;
  storyBeatIdx = 0;
  showScreen('screen-story');
  renderChapterLabel();
  showNextBeat();
}

function renderChapterLabel(){
  const ch = STORY[storyChapterIdx];
  document.getElementById('storyChapterLabel').textContent = `فصل ${toPersianDigits(storyChapterIdx+1)} — ${ch.title}`;
}

function playerDisplayName(){
  const ch = findCharacterById(saveData.playerId);
  return ch ? ch.name : 'تو';
}
function playerEmoji(){
  const ch = findCharacterById(saveData.playerId);
  return ch ? ch.emoji : '🧑';
}

function substitutePlayer(text){
  return text.replace(/\{player\}/g, playerDisplayName());
}

document.getElementById('storyTextbox').addEventListener('click', ()=>{
  if(storyAwaitingMinigame) return;
  const choicesEl = document.getElementById('storyChoices');
  if(choicesEl.children.length>0) return;
  advanceBeat();
});
document.getElementById('storySkipBtn').addEventListener('click', ()=>{
  const beats = STORY[storyChapterIdx].beats;
  while(storyBeatIdx < beats.length && beats[storyBeatIdx].type !== 'minigame'){
    storyBeatIdx++;
  }
  if(storyBeatIdx >= beats.length){ finishChapter(); }
  else { showNextBeat(); }
});

function showNextBeat(){
  const beats = STORY[storyChapterIdx].beats;
  if(storyBeatIdx >= beats.length){ finishChapter(); return; }
  const beat = beats[storyBeatIdx];

  document.getElementById('storyChoices').innerHTML = '';
  document.getElementById('storyTapHint').classList.remove('hidden');

  if(beat.type === 'narration'){
    document.getElementById('storyNamebox').textContent = '';
    const textEl = document.getElementById('storyText');
    textEl.className = 'story-text narration';
    textEl.textContent = substitutePlayer(beat.text);
    setCharDisplay(null, null);
  }
  else if(beat.type === 'line'){
    const isPlayer = beat.speaker === '{player}';
    const name = isPlayer ? playerDisplayName() : beat.speaker;
    document.getElementById('storyNamebox').textContent = name;
    document.getElementById('storyNamebox').style.background = isPlayer ? '#5fe3b0' : (beat.color || 'var(--accent-gold)');
    const textEl = document.getElementById('storyText');
    textEl.className = 'story-text';
    textEl.textContent = substitutePlayer(beat.text);
    if(isPlayer){
      setCharDisplay({ emoji: playerEmoji() }, null);
    } else {
      setCharDisplay(null, { emoji: beat.emoji });
    }
  }
  else if(beat.type === 'choice'){
    document.getElementById('storyNamebox').textContent = '';
    const textEl = document.getElementById('storyText');
    textEl.className = 'story-text narration';
    textEl.textContent = substitutePlayer(beat.text);
    document.getElementById('storyTapHint').classList.add('hidden');
    const choicesEl = document.getElementById('storyChoices');
    beat.options.forEach(opt=>{
      const btn = document.createElement('button');
      btn.className = 'story-choice-btn';
      btn.textContent = opt.label;
      btn.addEventListener('click', ()=>{
        if(opt.flag) saveData.flags[opt.flag] = true;
        persistSave();
        choicesEl.innerHTML = '';
        storyBeatIdx++;
        showNextBeat();
      });
      choicesEl.appendChild(btn);
    });
    return;
  }
  else if(beat.type === 'minigame'){
    document.getElementById('storyNamebox').textContent = '';
    document.getElementById('storyNamebox').style.background = 'var(--accent-mint)';
    const textEl = document.getElementById('storyText');
    textEl.className = 'story-text';
    textEl.textContent = substitutePlayer(beat.text) + '  ▸▸';
    document.getElementById('storyTapHint').classList.add('hidden');
    storyAwaitingMinigame = true;
    return;
  }
  else if(beat.type === 'chapterEnd'){
    finishChapter();
    return;
  }
}

function setCharDisplay(left, right){
  const leftEl = document.getElementById('storyCharLeft');
  const rightEl = document.getElementById('storyCharRight');
  if(left && left.emoji){ leftEl.textContent = left.emoji; leftEl.classList.add('show'); }
  else { leftEl.classList.remove('show'); }
  if(right && right.emoji){ rightEl.textContent = right.emoji; rightEl.classList.add('show'); }
  else { rightEl.classList.remove('show'); }
}

function advanceBeat(){
  const beats = STORY[storyChapterIdx].beats;
  const beat = beats[storyBeatIdx];
  if(beat && beat.type === 'minigame'){
    launchStoryMinigame(beat.game);
    return;
  }
  storyBeatIdx++;
  showNextBeat();
}

function launchStoryMinigame(gameId){
  storyAwaitingMinigame = false;
  openGameScreen(gameId, 'solo', { fromStory:true });
}

function finishChapter(){
  storyAwaitingMinigame = false;
  if(saveData.chapterIndex <= storyChapterIdx){
    saveData.chapterIndex = storyChapterIdx + 1;
    persistSave();
  }
  if(storyChapterIdx + 1 >= getChapterCount()){
    showToast('داستان رو تموم کردی! حالا وقتشه مینی‌گیم‌ها رو با دوستات هم تجربه کنی 🏆');
  } else {
    showToast(`فصل ${toPersianDigits(storyChapterIdx+1)} تموم شد!`);
  }
  goMenu();
}

/* ===================== MINIGAME HUB ===================== */
function openMinigameHub(){
  const grid = document.getElementById('miniHubGrid');
  grid.innerHTML = '';
  Object.values(MINIGAMES).forEach(def=>{
    const best = parseInt(localStorage.getItem(def.bestKey)||'0');
    const card = document.createElement('div');
    card.className = 'mini-card';
    card.innerHTML = `
      <div class="mini-card-emoji">${def.emoji}</div>
      <div class="mini-card-body">
        <div class="mini-card-title">${def.title}</div>
        <div class="mini-card-desc">${def.desc}</div>
        <div class="mini-card-best">بهترین: <b>${toPersianDigits(best)}</b></div>
        <div class="mini-card-actions">
          <button class="btn-mini btn-mini-solo" data-game="${def.id}" data-mode="solo">تک‌نفره</button>
          <button class="btn-mini btn-mini-online" data-game="${def.id}" data-mode="online">با دوستت</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
  grid.querySelectorAll('.btn-mini-solo').forEach(b=>{
    b.addEventListener('click', ()=>openGameScreen(b.dataset.game, 'solo', {}));
  });
  grid.querySelectorAll('.btn-mini-online').forEach(b=>{
    b.addEventListener('click', ()=>openLobbyScreen(b.dataset.game));
  });
  showScreen('screen-minihub');
}

/* ===================== LOBBY (online room create/join) ===================== */
let lobbyCurrentGame = null;
let lobbyMode = 'host';

function openLobbyScreen(gameId){
  lobbyCurrentGame = gameId;
  const def = MINIGAMES[gameId];
  document.getElementById('lobbyTitle').textContent = def.title;
  document.getElementById('lobbyEmoji').textContent = def.emoji;
  setLobbyTab('host');
  showScreen('screen-lobby');
  startHostFlow();
}

function setLobbyTab(mode){
  lobbyMode = mode;
  document.getElementById('lobbyTabHost').classList.toggle('active', mode==='host');
  document.getElementById('lobbyTabJoin').classList.toggle('active', mode==='join');
  document.getElementById('lobbyHostPanel').classList.toggle('hidden', mode!=='host');
  document.getElementById('lobbyJoinPanel').classList.toggle('hidden', mode!=='join');
}
document.getElementById('lobbyTabHost').addEventListener('click', ()=>{
  setLobbyTab('host');
  startHostFlow();
});
document.getElementById('lobbyTabJoin').addEventListener('click', ()=>{
  mpTeardown();
  setLobbyTab('join');
  document.getElementById('lobbyJoinStatus').textContent='';
  document.getElementById('lobbyJoinStatus').className='lobby-status';
});

async function startHostFlow(){
  document.getElementById('lobbyCodeBox').textContent = '------';
  document.getElementById('lobbyStatus').textContent = 'در حال ساخت اتاق...';
  document.getElementById('lobbyStatus').className = 'lobby-status';
  try{
    const code = await mpCreateRoom('pz-'+lobbyCurrentGame, (msg, cls)=>{
      const el = document.getElementById('lobbyStatus');
      el.textContent = msg; el.className = 'lobby-status ' + (cls||'');
      if(cls==='ok' && mpConn){
        setTimeout(()=>{ openGameScreen(lobbyCurrentGame, 'host', {}); }, 500);
      }
    });
    document.getElementById('lobbyCodeBox').textContent = code;
  }catch(e){}
}

document.getElementById('lobbyCopyBtn').addEventListener('click', ()=>{
  const code = document.getElementById('lobbyCodeBox').textContent;
  if(code && code !== '------'){
    mpCopyToClipboard(code);
    showToast('کد کپی شد! 📋');
  }
});

document.getElementById('lobbyJoinBtn').addEventListener('click', async ()=>{
  const input = document.getElementById('lobbyJoinInput');
  const code = input.value.trim();
  const statusEl = document.getElementById('lobbyJoinStatus');
  if(!/^\d{6}$/.test(code)){ statusEl.textContent='کد ۶ رقمی وارد کن'; statusEl.className='lobby-status err'; return; }
  document.getElementById('lobbyJoinBtn').disabled = true;
  try{
    await mpJoinRoom('pz-'+lobbyCurrentGame, code, (msg, cls)=>{
      statusEl.textContent = msg; statusEl.className = 'lobby-status ' + (cls||'');
    });
    setTimeout(()=>{ openGameScreen(lobbyCurrentGame, 'guest', {}); }, 400);
  }catch(e){
    document.getElementById('lobbyJoinBtn').disabled = false;
  }
});

/* ===================== GAME SCREEN (mounts the actual minigame) ===================== */
let activeGameInstance = null;
let activeGameMode = null;

function openGameScreen(gameId, mode, opts){
  teardownActiveGame();
  const def = MINIGAMES[gameId];
  document.getElementById('gameTitle').textContent = def.title;
  const badge = document.getElementById('gameConnBadge');
  if(mode==='host' || mode==='guest'){
    badge.classList.remove('hidden');
    document.getElementById('gameConnLabel').textContent = 'وصل به دوستت';
  } else {
    badge.classList.add('hidden');
  }
  const stage = document.getElementById('gameStage');
  stage.innerHTML = '';
  showScreen('screen-game');
  activeGameMode = mode;

  activeGameInstance = def.mount(stage, mode, {
    isHost: mode!=='guest',
    fromStory: !!opts.fromStory
  });
  window.__currentStoryReturn = !!opts.fromStory;
  document.getElementById('gameBackBtn').textContent = opts.fromStory ? '← ادامه‌ی داستان' : '←';
  document.getElementById('gameBackBtn').style.width = opts.fromStory ? 'auto' : '34px';
  document.getElementById('gameBackBtn').style.padding = opts.fromStory ? '0 12px' : '0';
  document.getElementById('gameBackBtn').style.fontSize = opts.fromStory ? '12px' : '16px';
  document.getElementById('gameBackBtn').style.borderRadius = opts.fromStory ? '12px' : '50%';
}

function teardownActiveGame(){
  if(activeGameInstance && activeGameInstance.destroy){
    try{ activeGameInstance.destroy(); }catch(e){}
  }
  activeGameInstance = null;
  if(activeGameMode==='host' || activeGameMode==='guest'){
    mpTeardown();
  }
  activeGameMode = null;
}

document.getElementById('gameBackBtn').addEventListener('click', ()=>{
  const cameFromStory = window.__currentStoryReturn;
  teardownActiveGame();
  if(cameFromStory){
    window.__currentStoryReturn = false;
    showScreen('screen-story');
    storyBeatIdx++;
    showNextBeat();
  } else {
    showScreen('screen-minihub');
  }
});

/* ===================== BOOT ===================== */
runSplash();
