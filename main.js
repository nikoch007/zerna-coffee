const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu={
'Кофе':[
['Капучино',290,'250 мл',6,'Двойной эспрессо и молоко с плотной шелковистой пеной.'],
['Флэт уайт',320,'200 мл',5,'Двойной ристретто и тонкий слой взбитого молока.'],
['Эспрессо',190,'40 мл',2,'Бразилия, натуральная обработка. В чашке — фундук и молочный шоколад.'],
['Американо',220,'250 мл',11,'Двойной эспрессо и горячая вода.'],
['Фильтр дня',250,'300 мл',0,'Каждое утро выбираем новое зерно. Спросите у бариста, что сегодня в воронке.'],
['Латте',330,'350 мл',4,'Эспрессо с большой порцией тёплого молока.']],
'Холодное':[
['Айс-латте',350,'350 мл',13,'Двойной эспрессо, холодное молоко и кубики льда.'],
['Карамельный айс',390,'350 мл',3,'Эспрессо, солёная карамель, молоко и лёд.']],
'Выпечка':[
['Круассан',230,'80 г',9,'Классический круассан из слоёного теста на сливочном масле. Пшеничная мука, молоко, яйцо.'],
['Брауни',320,'140 г',10,'Тёмный шоколад, ванильное мороженое и карамель. Содержит пшеницу, молоко и яйца.']]}
const slides=[['Сначала','кофе.','Варим спешелти кофе, печём круассаны<br>и знаем по имени своих гостей.','Смотреть меню','#menu'],['Только','из печи.','Слоёное тесто, сливочное масло<br>и хруст до последней крошки.','К выпечке','#menu'],['Столик','у окна.','Берите книгу, зовите друзей<br>или просто заходите на чашку.','Как добраться','#contacts']]
let slide=0
function show(n){
 slide=(n+3)%3
 all('.pics img').forEach((el,i)=>el.classList.toggle('active',i===slide))
 const [a,b,c,d,e]=slides[slide]
 $('h1 span').textContent=a;$('h1 em').textContent=b;$('.intro p').innerHTML=c
 $('.intro a').firstChild.textContent=d+' ';$('.intro a').href=e
 $('#num').textContent='0'+(slide+1);$('.line div').style.width=(slide+1)*100/3+'%'
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('.intro').animate([{opacity:0,transform:'translateX(20px)'},{opacity:1,transform:'none'}],{duration:500})
}
all('.controls button').forEach((b,i)=>b.onclick=()=>show(slide+(i?1:-1)))
let x,y
$('#home').ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
$('#home').ontouchend=e=>{let t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(t.clientY-y))show(slide-Math.sign(dx))}
$('.ticker').innerHTML=('<span>'+['Спешелти кофе','Свежая выпечка','С собой','Весь день'].map(t=>'<b>✳</b>'+t).join('')+'</span>').repeat(4)
function toggle(v){$('nav').classList.toggle('open',v);$('.burger').setAttribute('aria-expanded',v);$('.burger').textContent=v?'×':'☰'}
$('.burger').onclick=()=>toggle(!$('nav').classList.contains('open'))
all('header a').forEach(a=>a.onclick=()=>toggle(false))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const dialog=$('dialog')
function detail(img,title,text=''){
 $('#inside').innerHTML='<img src="'+img+'.webp" alt="'+title+'">'+text;dialog.showModal()
}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function filter(k){
 all('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===k))
 $('.cards').replaceChildren()
 menu[k].forEach(([name,price,size,img,desc],i)=>{
 const b=document.createElement('button')
 b.style.animationDelay=i*.052+'s'
 b.innerHTML='<figure><img src="'+img+'.webp" alt=""></figure><strong>'+name+'<i>'+price+' ₽</i></strong><span>'+size+' · Подробнее ↗</span>'
 b.onclick=()=>detail(img,name,'<article><h3>'+name+'</h3><p>'+desc+'</p>'+size+' · '+price+' ₽</article>')
 $('.cards').append(b)
 })
}
Object.keys(menu).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>filter(k);$('.tabs').append(b)})
filter('Кофе')
$('.intro a').onclick=()=>filter(slide===1?'Выпечка':'Кофе')
;[7,8,15,6].forEach((id,i)=>{
 const b=document.createElement('button'),title=['Вывеска','У окна','Обжарка','Кофе на двоих'][i]
 b.innerHTML='<img src="'+id+'.webp" alt="'+title+'">'
 b.onclick=()=>detail(id,title);$('.photos').append(b)
})
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}))
all('.block').forEach(b=>{b.classList.add('wait');io.observe(b)})
