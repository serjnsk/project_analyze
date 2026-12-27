/* Сводные таблицы: наш сайт (data/pages.js) и Timeweb Community (data/timeweb.js). Ссылка с фильтром: table.html?dec=1, timeweb.html?top=3 */
(function(){
var $=function(i){return document.getElementById('pv-'+i)},PAGE=25;
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var nf=function(v){return Math.round(v).toLocaleString('ru-RU')};
var small=function(v){return v&&v<10?v.toFixed(1).replace('.',','):nf(v)};
var pct=function(v){return v==null?'–':(v<0?'−':'+')+nf(Math.abs(v))+' %'};
var med=function(a){a=a.filter(function(v){return v!=null}).sort(function(x,y){return x-y});if(!a.length)return null;var m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
var word=function(n,a,b,c){var x=n%100,y=n%10;return x>10&&x<20?c:y===1?a:y>1&&y<5?b:c};

var WL=['До 300 слов','300–999 слов','1 000–1 999 слов','2 000–2 999 слов','От 3 000 слов'];
var dimOf=function(D,K){return function(k){return function(r){return[r[K[k]],D.dims[k][r[K[k]]]]}}};
var stepOf=function(K){return function(k,b,l){return function(r){var v=r[K[k]],i=0;if(v==null)return[99,'Не открылась'];while(i<b.length&&v>=b[i])i++;return[i,l[i]]}}};
var link=function(u,t){return'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'</a>'};

/* страницы directline.pro */
function site(D){
var HOST='https://www.directline.pro',K={u:0,n:1,sec:2,fmt:3,top:4,per:5,mon:6,w:7,ai:8,ac:9,bi:10,ci:11,di:12,dec:13,pct:14,to:15,how:16};
var COL={0:'#5b5f66',1:'#c3302d',2:'#00805f',3:'#b45f06',4:'#1f5fbf'},dim=dimOf(D,K),step=stepOf(K);
var DIM={
 sec:['Раздел',dim('sec')],dec:['Решение',dim('dec')],top:['Тема статьи',dim('top')],fmt:['Формат статьи',dim('fmt')],per:['Период появления',dim('per')],
 mon:['Месяц появления',function(r){var m=r[K.mon];return[m||'0',m?m.slice(5)+'.'+m.slice(0,4):'До октября 2025 или неизвестно']}],
 w:['Объём текста',step('w',[300,1000,2000,3000],WL)]
};
/* ключ, заголовок, значение группы, вывод */
var C=[
 ['n','Страниц',function(a){return a.n},nf],
 ['d0','Закрыты<br>noindex',function(a){return a.d0},nf],
 ['d1','Закрыть<br>noindex',function(a){return a.d1},nf],
 ['d3','Переписать',function(a){return a.d3},nf],
 ['d4','Снять<br>noindex',function(a){return a.d4},nf],
 ['d2','Оставить',function(a){return a.d2},nf],
 ['w','Слов',function(a){return a.w},function(v){return v==null?'–':nf(v)}],
 ['ai','Показы<br>в день',function(a){return a.ai/14},small],
 ['ac','Клики<br>в день',function(a){return a.ac/14},small],
 ['da','Август',function(a){return a.ai>=50?100*(a.bi/a.ai-1):null},pct],
 ['dd','Декабрь',function(a){return a.ci>=50?100*(a.di/a.ci-1):null},pct]
];
function agg(q){
 var a={n:q.length,d0:0,d1:0,d2:0,d3:0,d4:0,ai:0,ac:0,bi:0,ci:0,di:0};
 q.forEach(function(r){a['d'+r[K.dec]]++;a.ai+=r[K.ai];a.ac+=r[K.ac];a.bi+=r[K.bi];a.ci+=r[K.ci];a.di+=r[K.di]});
 a.w=med(q.map(function(r){return r[K.w]}));return a}
return{D:D,K:K,HOST:HOST,DIM:DIM,C:C,agg:agg,g:['dec','sec'],url:/^https?:\/\/(www\.)?directline\.pro/,what:'страница',all:'Все страницы: ',hint:'раздел',
 F:[['sec','Все разделы'],['dec','Все решения'],['top','Все темы'],['per','Весь срок']],asc:['da','dd'],
 leaf:function(r,cells){return'<tr class="l3"><td>'+link(HOST+r[K.u],r[K.n])+'<small>'+esc(r[K.u])+'</small></td>'
 +'<td class="d" colspan="6" style="--c:'+COL[r[K.dec]]+'"><b></b>'+D.dims.dec[r[K.dec]]+(r[K.how]?'<small>'+esc(D.dims.how[r[K.how]])+'</small>':'')+(r[K.to]?'<small>'+r[K.pct]+' % текста есть на '+link(HOST+r[K.to],r[K.to])+'</small>':'')+'</td>'+cells(6)+'</tr>'}}}

/* статьи Timeweb Community */
function timeweb(D){
var HOST='https://timeweb.com/ru/community/articles/',K={u:0,n:1,top:2,fmt:3,yr:4,rub:5,date:6,w:7,v:8,rep:9,sim:10,aff:11,no:12,lk:13},dim=dimOf(D,K),step=stepOf(K);
var DIM={top:['Тема',dim('top')],fmt:['Формат',dim('fmt')],yr:['Год',dim('yr')],rub:['Рубрика Timeweb',dim('rub')],w:['Объём текста',step('w',[300,1000,2000,3000],WL)]};
var yes=function(v,one){return one?(v?'да':'–'):nf(v)};
var C=[
 ['n','Статей',function(a){return a.n},nf],
 ['w','Слов',function(a){return a.w},nf],
 ['v','Просмотров<br>у статьи',function(a){return a.v},nf],
 ['s','Просмотров<br>всего',function(a){return a.s},function(v,one){return one?'':nf(v)}],
 ['rep','Повтор<br>от 30 %',function(a){return a.rep},yes],
 ['sim','Похожие',function(a){return a.sim},yes],
 ['aff','Витрины',function(a){return a.aff},yes],
 ['no','Без опыта<br>и источников',function(a){return a.no},yes],
 ['th','До 300<br>слов',function(a){return a.th},yes]
];
function agg(q){var a={n:q.length,s:0,rep:0,sim:0,aff:0,no:0,th:0};
 q.forEach(function(r){a.s+=r[K.v];a.rep+=r[K.rep];a.sim+=r[K.sim];a.aff+=r[K.aff];a.no+=r[K.no];if(r[K.w]<300)a.th++});
 a.w=med(q.map(function(r){return r[K.w]}));a.v=med(q.map(function(r){return r[K.v]}));return a}
return{D:D,K:K,HOST:HOST,DIM:DIM,C:C,agg:agg,g:['top','fmt'],url:/^https?:\/\/timeweb\.com\/ru\/community\/articles\//,what:'статья',all:'Все статьи: ',hint:'тему',asc:[],
 F:[['top','Все темы'],['fmt','Все форматы'],['yr','Все годы'],['rub','Все рубрики'],['fl','Любые',['Повтор от 30 %','Похожие','Витрины','Без опыта и источников','До 300 слов'],function(r,v){return v==4?r[K.w]<300:r[[K.rep,K.sim,K.aff,K.no][v]]}]],
 leaf:function(r,cells){return'<tr class="l3"><td>'+link(HOST+r[K.u],r[K.n])+'<small>'+esc(r[K.u])+'</small></td><td>'+r[K.date].split('-').reverse().join('.')+'</td>'+cells(1)+'</tr>'}}}

if(window.PAGES)start(site(window.PAGES));
if(window.TWC)start(timeweb(window.TWC));

function start(T){
var D=T.D,X=D.rows,K=T.K,DIM=T.DIM,C=T.C,agg=T.agg;
var F=T.F.map(function(f){return f[0]}),S='n',DIR=-1,open={},base=1,auto=false,lim={};
function isOpen(k,l){return k in open?open[k]:auto||(base&&l===1)}
function sort(l){
 if(S==='name')return l.sort(function(a,b){return -DIR*(a.o>b.o?1:a.o<b.o?-1:0)});
 var f=C.filter(function(c){return c[0]===S})[0][2];
 return l.sort(function(a,b){var x=f(a.a),y=f(b.a);if(x==null)return y==null?0:1;if(y==null)return-1;return DIR*(x-y)||b.a.n-a.a.n||b.a.ai-a.a.ai})}
function group(q,k){var m={},l=[];q.forEach(function(r){var v=DIM[k][1](r);if(!m[v[1]])l.push(m[v[1]]={n:v[1],o:v[0],q:[]});m[v[1]].q.push(r)});l.forEach(function(g){g.a=agg(g.q)});return sort(l)}
function cells(a,from,one){return C.slice(from||0).map(function(c){var v=c[2](a);return'<td'+(v===0||v==null?' class="zero"':'')+'>'+c[3](v,one)+'</td>'}).join('')}
function rows(){
 var v={};F.forEach(function(i){v[i]=$(i).value});var s=$('q').value.trim().toLowerCase().replace(T.url,'');
 return X.filter(function(r){return T.F.every(function(f){var x=v[f[0]];return x===''||(f[3]?f[3](r,+x):r[K[f[0]]]==x)})&&(!s||r[K.n].toLowerCase().indexOf(s)>=0||r[K.u].indexOf(s)>=0)})}
var arrow='<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';
function head(k,t){var on=S===k;return'<th scope="col"'+(on?' aria-sort="'+(DIR<0?'descending':'ascending')+'"':'')+'><button type="button" data-s="'+k+'">'+t+(on?(DIR<0?' ↓':' ↑'):'')+'</button></th>'}
function tog(k,n,l){return'<td><button type="button" class="tw" data-k="'+esc(k)+'" data-l="'+l+'" aria-expanded="'+!!isOpen(k,l)+'">'+arrow+'<span>'+esc(n)+'</span></button></td>'}
function draw(){
 var q=rows();auto=q.length<X.length&&q.length<=400;var g1=$('g1').value,g2=$('g2').value,h='<thead><tr>'+head('name',DIM[g1][0]+', '+DIM[g2][0].toLowerCase()+', '+T.what)+C.map(function(c){return head(c[0],c[1])}).join('')+'</tr></thead><tbody>';
 group(q,g1).forEach(function(a){h+='<tr class="l1">'+tog(a.n,a.n,1)+cells(a.a)+'</tr>';if(!isOpen(a.n,1))return;
  group(a.q,g2).forEach(function(b){var k=a.n+'¦'+b.n;h+='<tr class="l2">'+tog(k,b.n,2)+cells(b.a)+'</tr>';if(!isOpen(k,2))return;
   var L=lim[k]||PAGE,p=sort(b.q.map(function(r){return{r:r,o:r[K.n],a:agg([r])}}));
   p.slice(0,L).forEach(function(z){h+=T.leaf(z.r,function(from){return cells(z.a,from,true)})});
   if(p.length>L)h+='<tr class="l3"><td><button type="button" class="more" data-m="'+esc(k)+'">Показать ещё '+Math.min(100,p.length-L)+' из '+nf(p.length-L)+'</button></td><td colspan="'+C.length+'"></td></tr>'})});
 h+='</tbody>'+(q.length?'<tfoot><tr><td>Итого</td>'+cells(agg(q))+'</tr></tfoot>':'');
 $('t').innerHTML=h;
 $('n').textContent=q.length?(q.length===X.length?T.all:'Найдено: ')+nf(q.length)+(q.length===X.length?'. Нажмите на '+T.hint+', чтобы открыть список.':' из '+nf(X.length)):'Ничего не найдено. Измените фильтры.';
 $('all').textContent=$('t').querySelector('.tw[aria-expanded=true]')?'Свернуть всё':'Развернуть группы'}
$('t').addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;var d=b.dataset,sel;
 if(d.s){if(S===d.s)DIR=-DIR;else{S=d.s;DIR=T.asc.indexOf(d.s)>=0?1:-1}sel='[data-s="'+d.s+'"]'}
 else if(d.k!=null){open[d.k]=!isOpen(d.k,+d.l);sel='[data-k="'+CSS.escape(d.k)+'"]'}
 else if(d.m)lim[d.m]=(lim[d.m]||PAGE)+100;
 draw();var n=sel&&$('t').querySelector(sel);if(n)n.focus({preventScroll:true})});
['g1','g2'].forEach(function(g,i){$(g).innerHTML=Object.keys(DIM).map(function(k){return'<option value="'+k+'">'+DIM[k][0]+'</option>'}).join('');$(g).value=T.g[i];$(g).onchange=function(){open={};base=1;lim={};draw()}});
T.F.forEach(function(f){
 $(f[0]).innerHTML='<option value="">'+f[1]+'</option>'+(f[2]||D.dims[f[0]]).map(function(t,i){return'<option value="'+i+'">'+esc(t[0].toUpperCase()+t.slice(1))+'</option>'}).join('');$(f[0]).onchange=function(){open={};draw()}});
var wait;$('q').oninput=function(){clearTimeout(wait);wait=setTimeout(draw,180)};
$('reset').onclick=function(){F.concat('q').forEach(function(i){$(i).value=''});$('g1').value=T.g[0];$('g2').value=T.g[1];S='n';DIR=-1;open={};base=1;lim={};draw()};
$('all').onclick=function(){var on=$('t').querySelector('.tw[aria-expanded=true]');open={};base=on?0:1;if(on&&auto)$('t').querySelectorAll('.tw').forEach(function(b){open[b.dataset.k]=false});draw()};
var qs=new URLSearchParams(location.search);F.forEach(function(k){var v=qs.get(k);if(v!==null&&$(k).querySelector('option[value="'+CSS.escape(v)+'"]'))$(k).value=v});if(qs.get('q'))$('q').value=qs.get('q');
draw()}
})();
