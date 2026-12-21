const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],modal=$('#modal'),inside=$('#inside'),music=$('#audio'),sound=$('#sound'),sky=$('#sky'),burger=$('#burger'),nav=$('#nav');
let lang='RU',resume=false;
function menu(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);burger.textContent=open?'×':'☰'}
burger.onclick=()=>menu(!nav.classList.contains('open'));nav.onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
music.volume=.45;
function audioUI(){sound.setAttribute('aria-pressed',!music.paused);sound.setAttribute('aria-label',music.paused?'Включить музыку':'Выключить музыку')}
music.onplay=music.onpause=audioUI;sound.onclick=()=>music.paused?music.play():music.pause();
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function motion(){if(reduce.matches){sky.autoplay=false;sky.pause()}else sky.play().catch(()=>{})}
motion();reduce.onchange=motion;
all('.times button').forEach((b,i)=>{b.onclick=()=>{let file=['sunset','night','dawn'][i];sky.poster=file+'.webp';sky.src=file+'.webm';motion();all('.times button').forEach(x=>x.classList.toggle('active',x===b))}});
function show(html){menu(false);inside.innerHTML=html;if(!modal.open)modal.showModal();$('.close').focus({preventScroll:true})}
$('.close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()};modal.onclose=()=>{inside.replaceChildren();if(resume)music.play().catch(()=>{});resume=false};
function language(l){lang=l;all('.langs button').forEach(x=>{x.classList.toggle('selected',x.textContent===l);x.setAttribute('aria-pressed',x.textContent===l)})}
function trailer(){resume=!music.paused;music.pause();show('<video controls playsinline autoplay src="'+lang+'.mp4"></video><div class="langs"><button>RU</button><button>UA</button><button>EN</button></div>');language(lang);all('#inside .langs button').forEach(b=>b.onclick=()=>{let v=$('#inside video'),time=v.currentTime;language(b.textContent);v.src=lang+'.mp4';v.currentTime=time;v.play().catch(()=>{})})}
all('.watch').forEach(b=>b.onclick=trailer);all('#media .langs button').forEach(b=>b.onclick=()=>language(b.textContent));
const gallery={bed_am:'Комната Данило',board_pm:'Доска расследования',bus_am:'Первый рейс',terminal_am:'Автостанция',window_night:'Вид из окна',yard_night:'Ночная Садовая'};
Object.entries(gallery).forEach(([file,title])=>{let b=document.createElement('button');b.innerHTML='<img loading="lazy" src="'+file+'.webp" alt="'+title+'">';b.onclick=()=>show(b.innerHTML);$('#gallery').append(b)});
function scene(file,title,body,options){show('<div class="scene" style="background-image:linear-gradient(transparent,#090c16ec 65%),url('+file+'.webp)"><div class="tag">'+title+'</div><p>'+body+'</p></div>');options.forEach(([label,fn])=>{let b=document.createElement('button');b.textContent=label;b.onclick=fn;$('.scene').append(b)})}
const posts=[['Ясногорск Live','«На Садовой во дворе силой задержали мужчину. Очевидцы говорят, что с ним обращались грубо, хотя он не сопротивлялся».'],['Типичный Ясногорск','«Документы проверяли по процедуре. На видео только отрывок, вырванный из контекста».'],['Правда без цензуры','«Да он же сам убегал! А вы посмотрите на тех, кто стоял рядом. Почему все просто смотрели?»']];
function start(){scene('bed_am','Глава 1 · Три версии','Телефон вибрирует почти без остановки. 47 непрочитанных. Игорь прислал ссылку на видео. «Это же твой двор? Ты вчера там был?»',posts.map(([name,body])=>[name,()=>scene('yard_night',name,body,[['Прочитать комментарии',comments],['Открыть другой канал',start]])]))}
function comments(){scene('yard_night','Комментарии','«А кто там сзади, в тёмной куртке?»<br>«Да сосед просто».<br>«Ага, сосед. Он точно что-то знает».',[['Прослушать запись с 00:07',()=>last('00:07','Сбоку тихо звучит чей-то голос. «Не снимай». Через пять секунд Данило узнаёт себя в кадре.')],['Остановить видео на 00:12',()=>last('00:12','У самого края кадра стоит парень в тёмной куртке. Не двигается. Данило подносит телефон ближе. «Это я».')]])}
function last(time,text){scene('window_night',time+' · Конец отрывка',text,[['Попробовать другой выбор',start],['Полная версия',purchase],['Вернуться на сайт',()=>modal.close()]])}
all('.demo').forEach(b=>b.onclick=start);
const live=/^https:\/\/[a-z0-9-]+\.lemonsqueezy\.com\/checkout\/buy\/[\w-]+$/i.test(shop.checkout);
if(live){let js=document.createElement('script');js.src='https://app.lemonsqueezy.com/js/lemon.js';document.head.append(js)}
function purchase(){
show('<div class="purchase"><div class="tag">Полная версия</div><h2>Відбій</h2><p>12 глав · 15 концовок<br>Украинский, русский и английский</p><strong id="price"></strong><p id="status"></p><button id="pay" class="gold"></button></div>');
$('#price').textContent=(live?'':'Ориентировочно ')+shop.price;
$('#status').textContent=live?'Цифровая копия. Проверьте сумму перед подтверждением оплаты в Lemon Squeezy.':'Продажи ещё не открыты. Пока можно сыграть в отрывок первой главы бесплатно.';
$('#pay').textContent=live?'Перейти к оплате':'Сыграть бесплатно';
$('#pay').onclick=()=>{if(!live)return start();if(!window.LemonSqueezy?.Url?.Open){$('#status').textContent='Касса не загрузилась. Проверьте подключение и разрешите загрузку Lemon Squeezy.';return}modal.close();window.LemonSqueezy.Url.Open(shop.checkout)}
}
all('.buy').forEach(b=>b.onclick=purchase)
