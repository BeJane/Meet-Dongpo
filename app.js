let ctx
async function sound(btn){if(!ctx){ctx=new AudioContext();let buf=ctx.createBuffer(1,ctx.sampleRate*8,ctx.sampleRate),data=buf.getChannelData(0),x=0;for(let i=0;i<data.length;i++){x=.975*x+.025*(Math.random()*2-1);data[i]=x*(.55+.23*Math.sin(i/ctx.sampleRate*Math.PI/2)+.15*Math.sin(i/ctx.sampleRate*Math.PI*1.25))}let src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(ctx.destination);src.start()}let on=!btn.classList.contains('on');await ctx[on?'resume':'suspend']();btn.classList.toggle('on',on);btn.setAttribute('aria-pressed',on);btn.querySelector('span').textContent=on?'暂停江声':'听江声'}
books[7]=['苏轼 · 奖谕敕记','https://zh.wikisource.org/zh-hans/獎諭敕記']

tales[1][6]=17
const el=id=>document.getElementById(id),box=el('box'),panel=el('content')
function show(html){panel.innerHTML=html;if(!box.open)box.showModal();box.scrollTop=0;box.querySelector('.close').focus({preventScroll:true})}
function link(i){return '<a href="'+books[i][1]+'" target="_blank" rel="noopener">'+books[i][0]+'</a>'}
function sources(){show('<h3>资料出处</h3><p>古籍按通行简体字与现代标点选录，版本间有异文。导读为本站撰写，江声为合成音效。收藏仅存于当前浏览器。</p>'+books.map((_,i)=>link(i)).join(''))}
function related(i){return i==null?'':'<button class="related" onclick="read('+i+')">读《'+poems[i][0]+'》</button>'}
const photos=[["views/0.jpg","眉山三苏祠","N509FZ","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Sacrificial_Hall%2C_Sansu_Shrine_(20250115165749).jpg","https://creativecommons.org/licenses/by-sa/4.0/"],["views/1.jpg","从铁塔眺望开封","Gary Todd","CC0","https://commons.wikimedia.org/wiki/File:View_of_Kaifeng_from_Iron_Pagoda_01.jpg","https://creativecommons.org/publicdomain/zero/1.0/"],["views/2.jpg","西湖落日","Morio","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:West_Lake_(Hangzhou)_sunset_2016_January.jpg","https://creativecommons.org/licenses/by-sa/4.0/"],["views/3.jpg","诸城潍河","Vitsuha","CC0","https://commons.wikimedia.org/wiki/File:%E6%BF%B0%E6%B2%B3%E5%9C%A8%E8%AB%B8%E5%9F%8E%E7%9A%84%E9%83%A8%E5%88%86.jpg","https://creativecommons.org/publicdomain/zero/1.0/"],["views/4.jpg","徐州云龙湖畔","Mitch Altman","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:%E4%BA%91%E9%BE%99%E6%B9%96.jpg","https://creativecommons.org/licenses/by-sa/2.0/"],["views/5.jpg","湖州飞英塔","Dirrival","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Feiying_Pagoda_in_Huzhou.jpg","https://creativecommons.org/licenses/by-sa/3.0/"],["views/6.jpg","黄州东坡赤壁","北纬向南","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Huanggang_Banner_Dongpo_Chibi.jpg","https://creativecommons.org/licenses/by-sa/4.0/"],["views/7.jpg","庐山云雾","Dr. Hans-Günter Wagner","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Lushan_mountains_in_mist_(29934246396).jpg","https://creativecommons.org/licenses/by-sa/2.0/"],["views/8.jpg","杭州苏堤","Shizhao","CC BY-SA 1.0","https://commons.wikimedia.org/wiki/File:Su_Causeway.JPG","https://creativecommons.org/licenses/by-sa/1.0/"],["views/9.jpg","惠州西湖夜景","travel oriented","CC BY-SA 2.0","https://commons.wikimedia.org/wiki/File:Huizhou_West_Lake.jpg","https://creativecommons.org/licenses/by-sa/2.0/"],["views/10.jpg","儋州东坡书院","STW932","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Dongpo_Academy_01.jpg","https://creativecommons.org/licenses/by-sa/4.0/"],["views/11.jpg","常州天宁寺","Fumikas Sagisavas","CC0","https://commons.wikimedia.org/wiki/File:Changzhou_Tianning_Temple_(20241108).jpg","https://creativecommons.org/publicdomain/zero/1.0/"]]
function credit(i){let [url,spot,author,lic,src,license]=photos[i]
return '<figcaption>'+spot+' · <a target="_blank" rel="noopener" href="'+src+'">'+author+'</a> · <a target="_blank" rel="noopener" href="'+license+'">'+lic+'</a></figcaption>'}
function zoom(i){show('<figure class="full"><img src="'+photos[i][0]+'" alt="'+photos[i][1]+'">'+credit(i)+'</figure><small>当代实景 · Wikimedia Commons</small><div class="row"><button onclick="zoom('+((i+11)%12)+')">上一站</button><button onclick="zoom('+((i+1)%12)+')">下一站</button></div>')}
function visit(i){
let [city,year,province,title,txt,source,id]=stopsData[i]
el('cities').innerHTML=stopsData.map(([city,y],j)=>'<button aria-pressed="'+(i===j)+'" onclick="visit('+j+')"><small>'+y+'</small>'+city+'</button>').join('')
el('story').innerHTML='<figure><button class="land" onclick="zoom('+i+')"><img src="'+photos[i][0]+'" alt="'+photos[i][1]+'"><span>看大图</span></button>'+credit(i)+'</figure><div><em>'+year+' 年 · '+province+city+'</em><h3>'+title+'</h3>'+txt+related(id)+link(source)+'</div>'
}
visit(0)
const fav=new Set()
try{JSON.parse(localStorage.getItem('dongpo-books')||'[]').forEach(t=>fav.add(t))}catch{}
function mark(i){let title=poems[i][0];if(fav.has(title))fav.delete(title);else fav.add(title)
try{localStorage.setItem('dongpo-books',JSON.stringify([...fav]))}catch{if(el('memo'))el('memo').textContent='浏览器未允许储存，仅本次有效。'}
if(el('save'))el('save').textContent=fav.has(title)?'取消收藏':'收藏本篇';list();refreshCount()}
function excerpt(i){if(i===39)return "惟江上之清风，与山间之明月，耳得之而为声，目遇之而成色。";return poems[i][3].split('/')[poems[i][5]]}
function read(i,back='',intro=''){
let [title,type,theme,body,note,x,src]=poems[i]
show(intro+'<em>苏轼 · '+type+' · '+theme+'</em><h3>'+title+'</h3><div class="verse '+(type==='文'?'prose':'')+'">'+body.replaceAll('/','<br>')+'</div><p class="note">'+note+'</p><div class="row"><button onclick="editNote('+i+')">摘句写感想</button><button id="save" onclick="mark('+i+')">'+(fav.has(title)?'取消收藏':'收藏本篇')+'</button>'+(back||'<button onclick="read('+((i+1)%poems.length)+')">下一篇</button>')+'</div><small id="memo"></small>'+link(src??8))
}
const oracle=[
['去吧，发型乱了也算出发。','雨都下了，何必再等一场批准？先走一小段，剩下的交给路上的你。','给那件拖了三天的事，先拨十分钟。'],
['可以想念，别忙着编剧。','月亮还没转过窗户，你已经替对方写完三集内心戏。把台词还给本人吧。','发一句“刚才想起你了”，然后放下手机。'],
['先尝一颗，再决定买不买整筐。','东坡一开口就是三百颗。咱们学他的好奇，暂时别学他的预算。','给新计划找个最小、最便宜的试法。'],
['两种都好，今天挑顺手的。','晴天有水光，雨天有山色。有些选择难，只因两边都值得去。','抛枚硬币。落地前，留意你偷偷盼的是哪一面。'],
['你离这件事太近啦。','鼻尖贴着山石，当然看不见庐山。把自己从主角席请到观众席。','假装这是朋友的困惑，你会怎么回他？'],
['问问那只下过水的鸭子。','岸上已经开了三轮会，鸭子一只脚就试出了水温。','找一个亲自做过这件事的人，问问最难的一步。'],
['稍等，这场雨很会抢戏。','眼下的动静很大，大到你以为整片天都要塌了。可这首诗才写到第二句。','把急着发出去的长消息存成草稿，散个步再读。'],
['晚一点熟，也有晚一点的甜。','荷花谢幕，橘子才刚刚上色。别照着别人的花期给自己判迟到。','记下一件半年前做不到、现在能做到的事。'],
['足迹留下了，就可以飞了。','鸿雁飞出去很远，可没打算折回来检查每一枚爪印漂不漂亮。','选一件反复修改的小事，给它定个交稿时刻。'],
['轮到你先举手了。','东坡带着鹰和狗才肯出门，你的排场可以小一点。一句“我想试试”就够。','把这句话说给一个能帮你开门的人听。'],
['今天可以不翻篇。','有些人会在很普通的场景里突然回来。留一把椅子给回忆，坐一会儿。','写下一个不想忘记的小细节，不必给谁看。'],
['把镜头拉远一点。','你盯着浪尖那点白沫看了半天，差点忘了整条江还在向前走。','想象一年后讲起今天，你会留下哪一句？'],
['准你重新当一回新手。','溪水都敢往西流，你当然也可以回到起点。这次还附赠上回攒下的经验。','把搁置已久的爱好拿出来玩十五分钟。'],
['今晚先别敲这扇门了。','有人睡得正香，有人敲得手酸。学东坡把手收回来，听听江声。','关掉一个总忍不住刷新的页面。'],
['隔着墙的笑声，先别对号入座。','你只听到半句话，脑子却热心得很，连前因后果都给补齐了。','把“我猜”与“我知道”分两行写下来。'],
['先给今天沏杯茶。','等所有麻烦都解决再快乐，茶叶可能要过期。今天也值得拆一包新的。','拿出那件总想着留到好日子再用的东西。'],
['暂时不选，也是一种回答。','一树的枝条都在招手，落脚的是你。先弄清哪一种硌脚最不能忍。','写下一个绝不妥协的条件，重新看一遍选项。'],
['喜欢就让它知道。','海棠睡没睡着不好说，点蜡烛的人倒是很认真。喜欢有时就差这么一点偏心。','把一句具体的赞美送出去。'],
['给自己留一刻钟，谁也不许借。','春宵一刻值千金。按这个价钱算，随手刷掉的那一刻还挺贵。','把手机扣在桌上，去听一首完整的歌。'],
['还缺一个搭档。','琴和手指各自想破头，都没法单独弹出一首曲子。该碰个面了。','把“有空聊聊”换成一个具体时间。'],
['路有点硌，倒是很有节奏。','这段路走得不够漂亮，却能听见竹杖敲石头的声音。慢一点也有收获。','挑一个正在反复犯的小错，只改其中一步。'],
['天快亮了，先认一认方向。','浪里看不清海岸，就抬头找星星。你不必今晚就把整段航程排满。','给明早的自己留一张只有一件事的纸条。'],
['这段经历，先别急着打低分。','东坡给自己写履历，偏挑了三处被贬的地方。你也可以换一种算法。','从最不顺的一段日子里，找出一件带走的本事。'],
['约个人出去看月亮。','东坡临睡前忽然出门，恰好朋友也醒着。有些好事只差一句“走不走”。','给散步搭子发个邀请，哪怕只绕街角一圈。']]
oracle.push(
['这儿也能歇脚。','你规定自己走到亭子才能休息。亭子本人知道这件事吗？','现在就停五分钟，让亭子等一等。'],
['今晚不用负责圆满。','连中秋的月亮都要请云代班，你也可以偶尔缺席。','推掉一件可去可不去的事，早点休息。'],
['答案在下一顿饭里。','饿着肚子的时候，全世界看起来都不太讲理。','好好吃顿饭，再给这件事打一次分。'],
['别把整个春天都分给别人。','你把一分钟掰成三份，两份给工作，一份给消息。自己的那份呢？','在明天的日历上圈出半小时，写自己的名字。'],
['少带一件，走得轻点。','琴、酒、云，东坡的理想生活只列了三样。你的清单怎么翻不到底？','划掉一项主要为了让别人满意的安排。'],
['同行一段，已经很难得。','有人下船，有人上岸。一起看过的风景不会被退票。','把一张合照发给那天和你同行的人。'],
['没那么快放下也没关系。','天气放晴了，心里的雨还要下一阵。它有自己的天气预报。','给自己留一点安静，不催着找答案。'],
['先笑一声，再解释。','一句误会也能拐个弯，变成饭桌上的笑话。','换个轻松的说法，重讲今天的小尴尬。'],
['山没动，船在晃。','有时看什么都不顺眼，只因为昨晚睡得太短。','把不急的判断留到睡醒以后。'],
['先选个想去的地方。','一直研究怎么划桨，也许是因为还没给小船找好一个岸。','写一句“我希望三个月以后……”并把它补完。'],
['别揪着时间的尾巴啦。','旧年溜得像条蛇。好在今天还剩几个时辰，够做件真喜欢的事。','用十分钟，给一件总说改天的事开个头。'],
['承认吧，你就是想出去玩。','东坡说是访友，下一句就招认是自娱。你也不必给快乐写申请。','挑条没走过的小路，散步回来记下一个画面。'])
oracle.push(
['找那位天天和牛打交道的人。','大名头和好包装都很抢眼。真正留意牛尾巴的人，也许就在门口。','请真正会用到它的人，先试一次。'],
['换一种方式说说看。','说不明白的事，画两笔也许就通了。东坡靠一张纸还多交了个朋友。','把脑子里那团乱线画在纸上，圈出最要紧的一件事。'],
['给这一天留个纪念。','玩的时候已经很开心，回头再写一遍，等于又玩了一趟。','挑今天最鲜活的一幕，写给一起经历它的人。'],
['风和月亮，今天都免单。','你盯着买不起的那一栏看了太久。东坡指了指江面，说还有一整页没翻呢。','列三件不用花钱也能让自己开心的小事，选一件去做。'])
let last=-1,deck=[]
function ask(){show('<div class="oracle"><small>东坡 · 答案之书</small><h3>心里藏着什么事？</h3><p>默想一个问题，慢慢数到三。<br>不必说出口，选一页翻开。</p><div class="leaves">'+['山','月','江'].map(x=>'<button onclick="draw()" aria-label="翻开'+x+'字页">'+x+'</button>').join('')+'</div><small>诗句出自苏轼，解签为今人趣写</small></div>')}
function draw(){
if(!deck.length){deck=shuffle(oracle.map((_,i)=>i));if(deck.at(-1)===last)deck.reverse()}
let i=last=deck.pop(),[title,txt,act]=oracle[i]
show('<div class="oracle reveal"><small>东坡 · 答案之书　/　'+poems[i][2]+'</small><h3>'+title+'</h3><p>'+txt+'</p><blockquote>'+excerpt(i)+'<cite>苏轼《'+poems[i][0]+'》</cite></blockquote><p class="note"><b>今日小任务</b><br>'+act+'</p><div class="row"><button onclick="ask()">再问一件事</button><button id="keep" onclick="keep('+i+')">'+(journal[i]?.sign?'已存入手札':'收下诗签')+'</button><button onclick="read('+i+')">读原作</button></div><small>趣味解签为今人创作</small></div>')}

const d=new Date(),today=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%poems.length
el('daily').innerHTML='<em>今日一读 · '+(d.getMonth()+1)+' 月 '+d.getDate()+' 日</em><b>'+excerpt(today)+'</b>《'+poems[today][0]+'》'
el('daily').onclick=()=>read(today)
function tabs(id,labels,select){let target=el(id);target.innerHTML=labels.map(v=>'<button>'+v+'</button>').join('');Array.from(target.children).forEach(b=>b.onclick=()=>{for(let btn of target.children)btn.setAttribute('aria-pressed',btn===b);select(b.textContent)});target.children[0].click()}
let kind='全部',all=false
function list(){let term=el('search').value.trim(),ids=poems.map((_,i)=>i).filter(i=>{let p=poems[i];return (kind==='全部'||kind===p[1]||kind==='收藏'&&fav.has(p[0]))&&p.slice(0,5).join('').includes(term)})
el('count').textContent=ids.length?'共 '+ids.length+' 篇'+(kind==='收藏'?' · 仅保存在此浏览器':''):kind==='收藏'&&!term?'打开一篇作品，点「收藏本篇」即可加入。':'未找到作品，请换个词或选择全部。'
el('shelf').innerHTML=ids.slice(0,all?ids.length:6).map(i=>'<button class="tile" onclick="read('+i+')"><small>'+poems[i][1]+' · '+poems[i][2]+(fav.has(poems[i][0])?' · 已收藏':'')+'</small><strong>'+poems[i][0]+'</strong><span>'+excerpt(i)+'</span></button>').join('')
el('more').hidden=ids.length<=6;el('more').textContent=all?'收起作品':'展开其余 '+(ids.length-6)+' 篇'}
el('search').oninput=()=>{all=false;list()}
el('more').onclick=()=>{all=!all;list();if(!all)el('filters').scrollIntoView()}
tabs('filters',['全部','诗','词','文','收藏'],v=>{kind=v;all=false;list()})
function tale(i){let [cat,title,a,b,s,p,s2]=tales[i];show('<em>东坡趣谈 · '+cat+'</em><h3>'+title+'</h3><div class="prose"><p>'+a+'</p><p>'+b+'</p></div>'+related(p)+link(s)+(s2!=null?link(s2):'')+'<button class="second center" onclick="tale('+((i+1)%tales.length)+')">再读一则</button>')}
tabs('topics',['全部','食记','人物','书画'],v=>{el('cards').innerHTML=tales.map(([cat,title,a],i)=>v==='全部'||v===cat?'<button class="tile" onclick="tale('+i+')"><small>'+cat+'</small><strong>'+title+'</strong><span>'+a.split(/[。？！]/)[0]+'…</span></button>':'').join('')})
const qs=[
['苏轼的字是？','子瞻','子由','子美','子瞻是苏轼的字，子由是弟弟苏辙的字。'],
['哪个城市给了苏轼“东坡”这个别号？','黄州','杭州','眉山','在黄州开垦坡地后，苏轼自号东坡居士。'],
['苏轼第二次到杭州任职，主持了什么工程？','疏浚西湖','开凿大运河','修筑都江堰','疏浚所得的葑泥用来筑堤，留下今天的苏堤。'],
['哪一站发生了乌台诗案中的被捕事件？','湖州','徐州','常州','1079 年，苏轼从湖州被押往京城。'],
['苏轼叮嘱儿子保密的是哪种美味？','海蚝','荔枝','河豚','《食蚝》里他担心北方人都想来分一口。'],
['谁在《寒食帖》卷后留下题跋？','黄庭坚','欧阳修','张怀民','黄庭坚写的跋字形很大，展开长卷很容易认出。'],
['苏轼读书忘词时，谁常能接着说？','王弗','王闰之','王朝云','苏轼把这件小事写进了《亡妻王氏墓志铭》。'],
['夜游承天寺，苏轼去找谁？','张怀民','苏辙','苏过','“怀民亦未寝”，两人便一起走到庭院里。'],
['苏轼在哪座城率军民抵御洪水？','徐州','眉山','密州','1077 年，徐州受洪水威胁，苏轼动员军民守城。'],
['“自题金山画像”里，黄州、惠州之后是哪一州？','儋州','杭州','常州','苏轼用三个贬所回应自己一生功业的提问。'],
['“左牵黄，右擎苍”里，右手托的是什么？','苍鹰','猎犬','弓箭','黄指猎犬，苍指苍鹰。'],
['“天涯何处无芳草”的上一句是？','枝上柳绵吹又少','花褪残红青杏小','墙里秋千墙外道','《蝶恋花·春景》上片从柳絮渐少，写到遍地芳草。']]
for(let [name,,theme,body] of poems){
let lines=body.split('/').filter(Boolean)
qs.push(['哪一句出自《'+name+'》？',lines[lines.length-1],...poems.filter(p=>p[0]!==name).slice((qs.length*7)%20,(qs.length*7)%20+2).map(p=>p[3].split('/').filter(Boolean).at(-1)),'连起来读一遍结尾。'+lines.slice(-2).join('')])
}
function shuffle(a){for(let n=a.length-1;n>0;n--){let j=Math.floor(Math.random()*(n+1));[a[j],a[n]]=[a[n],a[j]]}return a}
let round=[],score=0,answered=false
function quiz(i=0){if(!i){score=0;round=shuffle([...shuffle(qs.slice(0,12)).slice(0,3),...shuffle(qs.slice(12)).slice(0,2)])}
if(i===5)return show('<em>东坡问答</em><h3>答对了 '+score+' / 5 题</h3>'+(score===5?'知音难得，且共饮一杯！':'再逛一逛，还有新故事。')+'<button class="primary center" onclick="quiz()">再玩一次</button>')
answered=false;let q=round[i];show('<em>东坡问答 · '+(i+1)+' / 5</em><h3>'+q[0]+'</h3>'+shuffle([1,2,3]).map(k=>'<button class="choice" onclick="answer('+i+','+k+')">'+q[k]+'</button>').join('')+'<div id="feedback"></div>')}
function answer(i,k){if(answered)return;answered=true;let q=round[i];score+=+(k===1);panel.querySelectorAll('.choice').forEach(b=>{b.disabled=true;if(b.textContent===q[1])b.classList.add('correct');else if(b.textContent===q[k])b.classList.add('wrong')});el('feedback').innerHTML='<p>'+(k===1?'答对了！':'正确答案是「'+q[1]+'」。')+q[4]+'</p><button class="primary center" onclick="quiz('+(i+1)+')">'+(i===4?'查看成绩':'下一题')+'</button>'}
const journal={}
let memoryOnly=false
try{Object.assign(journal,JSON.parse(localStorage.getItem('dongpo-pages')||'{}'))}catch{memoryOnly=true}
function entries(){return poems.map((_,i)=>i).filter(i=>fav.has(poems[i][0])||journal[i]?.quote||journal[i]?.note||journal[i]?.sign).sort((a,b)=>(journal[b]?.time||0)-(journal[a]?.time||0))}
function refreshCount(){el('total').textContent=entries().length+' 篇'}
function persist(i,change){
journal[i]={...journal[i],...change,time:Date.now()}
try{localStorage.setItem('dongpo-pages',JSON.stringify(journal));memoryOnly=false}catch{memoryOnly=true}
refreshCount()}
function keep(i){if(journal[i]?.sign)return notebook();persist(i,{sign:true});el('keep').textContent=memoryOnly?'暂存本页 · 查看手札':'已存入手札'}
function safe(s){return String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function editNote(i){
let p=poems[i],j=journal[i]||{}
show('<em>我的东坡手札</em><h3>'+p[0]+'</h3><p>点选喜欢的句子，可多选。</p><div id="lines">'+p[3].split('/').filter(Boolean).map(line=>'<button aria-pressed="'+(j.quote||'').split('\n').includes(line)+'" onclick="this.setAttribute(\'aria-pressed\',this.getAttribute(\'aria-pressed\')!==\'true\')">'+line+'</button>').join('')+'</div><label for="thought">读到这里，你想起了什么？</label><textarea id="thought" maxlength="2000" rows="4" placeholder="留几句话给以后的自己……">'+safe(j.note)+'</textarea><div class="row"><button onclick="notebook()">放弃修改</button><button onclick="saveNote('+i+')">存入手札</button></div><small role="status" id="hint"></small>')}
function saveNote(i){
let quote=Array.from(el('lines').querySelectorAll('[aria-pressed=true]')).map(b=>b.textContent).join('\n'),note=el('thought').value.trim()
if(!quote&&!note){el('hint').textContent='请先选一句，或写几句感想。';return}
persist(i,{quote,note});notebook()}
function removePart(i,part){if(part==='sign')persist(i,{sign:false});else persist(i,{note:'',quote:''});notebook()}
function notebook(){
let ids=entries()
show('<em>东坡漫游记</em><h3>我的东坡手札</h3><small>'+(memoryOnly?'浏览器未允许保存，请在关闭前导出。':'只保存在当前浏览器，换设备前可导出留存。')+'</small>'+(ids.length?'<div class="row"><button onclick="exportPages()">导出手札（TXT）</button></div>':'<p class="note">从诗词小馆打开一篇，收藏全文或挑几句写下感想。抽到喜欢的诗签，也可以收进这里。</p><div class="row"><button onclick="read('+today+')">读今日一篇</button><button onclick="ask()">抽一支诗签</button></div>')+ids.map(i=>{
let j=journal[i]||{},a=oracle[i],p=poems[i],f=fav.has(p[0])
return '<div class="page"><em>'+(j.time?new Date(j.time).toLocaleDateString('zh-CN'):'')+(f?'　全文已收藏':'')+'</em><h3>'+p[0]+'</h3><p class="picked">'+safe(j.quote||excerpt(i))+'</p>'+(j.note?'<p class="thought">'+safe(j.note)+'</p>':'')+(j.sign?'<details><summary>诗签 · '+a[0]+'</summary><p>'+excerpt(i)+'</p><p>'+a[1]+'</p><p>今日小任务 · '+a[2]+'</p><button onclick="removePart('+i+',\'sign\')">移除诗签</button></details>':'')+'<div class="row"><button onclick="read('+i+')">读原作</button><button onclick="editNote('+i+')">'+(j.quote||j.note?'编辑笔记':'摘句写感想')+'</button>'+(j.quote||j.note?'<button onclick="this.hidden=true;this.nextElementSibling.hidden=false">删除笔记</button><button hidden onclick="removePart('+i+',\'note\')">确认删除笔记</button>':'')+'</div></div>'}).join(''))}
function pagesText(){return '我的东坡手札\n\n'+entries().map(i=>{let p=poems[i],j=journal[i]||{};return ['苏轼《'+p[0]+'》',j.time&&new Date(j.time).toLocaleDateString('zh-CN'),fav.has(p[0])&&p[3].replaceAll('/','\n'),j.quote&&'摘句\n'+j.quote,j.note&&'感想\n'+j.note,j.sign&&'趣味诗签\n'+excerpt(i)+'\n'+oracle[i].join('\n')].filter(Boolean).join('\n\n')}).join('\n\n——————\n\n')}
function exportPages(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',pagesText()],{type:'text/plain;charset=utf-8'}));a.download='我的东坡手札.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
refreshCount()
el('paths').innerHTML=paths.map(([m,title,ids],i)=>'<button class="tile" onclick="walk('+i+',0)"><small>'+m+'</small><strong>'+title+'</strong><span>'+ids.map(j=>poems[j][2]).join('　·　')+'</span></button>').join('')
function walk(i,n){
let [m,title,ids,tips,q]=paths[i]
if(n===3){show('<em>三篇读毕 · '+m+'</em><h3>'+title+'</h3><p class="note">'+q+'</p><p>选一篇，记下你的答案。</p>'+ids.map(j=>'<button class="choice" onclick="editNote('+j+')">'+poems[j][0]+'</button>').join('')+'<div class="row"><button onclick="walk('+i+',0)">再读一遍</button><button onclick="box.close()">换个心情</button></div>');return}
let nav=(n?'<button onclick="walk('+i+','+(n-1)+')">上一篇</button>':'')+'<button onclick="walk('+i+','+(n+1)+')">'+(n===2?'读完了':'沿路读下一篇')+'</button>'
read(ids[n],nav,'<div class="guide"><small>'+m+' · '+(n+1)+' / 3</small><br>'+tips[n]+'</div>')
}
const pool=poems.map((p,i)=>i).filter(i=>poems[i][1]==='诗'&&poems[i][3].split(/[，。？！]/).filter(x=>x.replaceAll('/','')).length===4)
let puzzles=[],step=0,wins=0,parts=[],order=[],picked=[],solved=false,helped=false
function game(){puzzles=shuffle([...pool]).slice(0,5);step=wins=0;newPuzzle()}
function newPuzzle(){
if(step===puzzles.length){show('<em>散句成诗 · 五首已成</em><h3>独立拼对 '+wins+' 首</h3><p>点题目重读原作</p>'+puzzles.map(i=>related(i)).join('')+'<button class="primary center" onclick="game()">再拼五首</button>');return}
parts=poems[puzzles[step]][3].replaceAll('/','').match(/[^，。？！]+[，。？！]/g)
order=shuffle([0,1,2,3]);if(order.join('')==='0123')order.reverse()
picked=[];solved=false;helped=false
show('<em>散句成诗 · 第 '+(step+1)+' / 5 首</em><h3>'+poems[puzzles[step]][0]+'</h3><div id="board"></div>')
paint()}
function pick(k){if(solved)return
if(picked.includes(k))picked=picked.filter(x=>x!==k);else picked.push(k)
if(picked.join('')==='0123'){solved=true;if(!helped)wins++}paint()}
function hint(){if(solved)return;helped=true;let n=0;while(picked[n]===n)n++;picked=Array.from({length:n+1},(_,i)=>i);solved=picked.length===4;paint()}
function paint(){
let full=picked.length===4
el('board').innerHTML='<p aria-live="polite">'+(solved?(helped?'借了点提示，诗已拼好。':'一字不差，拼对了！'):full?'顺序还差一点，点已选句子可撤回。':'按顺序点选，点已选句子可撤回。')+'</p><div class="assembled">'+(picked.length?picked.map(k=>'<button onclick="pick('+k+')">'+parts[k]+'</button>').join(''):'第一句会是哪一句？')+'</div>'+(solved?'<p class="note">'+poems[puzzles[step]][4]+'</p><button class="primary center" onclick="step++;newPuzzle()">'+(step===4?'查看成绩':'下一首')+'</button>':order.map(k=>'<button class="piece" '+(picked.includes(k)?'disabled':'')+' onclick="pick('+k+')">'+parts[k].slice(0,-1)+'</button>').join('')+'<div class="row"><button onclick="picked=[];paint()">重新排序</button><button onclick="hint()">帮我接一句</button></div>')}
