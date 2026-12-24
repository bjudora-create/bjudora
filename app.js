function invite(k,d,demo){
 const host=document.getElementById('root'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const to=esc(d.to),from=esc(d.from),find=s=>host.querySelector(s)
 document.title=d.title+' · '+d.to
 function show(html){
 host.innerHTML='<div class="stage '+k+'">'+(demo?'<a class="back" href="#valentine">← Bjudora · Alla hjärtans dag</a>':'')+html+(demo?'<p class="note">Visningsexempel · '+d.title+' · '+d.price+' kr</p><button class="ask demoask" data-ask>Vill du ha en egen design?</button>':'')+'</div>';window.scrollTo(0,0)}
 function hearts(){
 if(reduced)return
 for(let i=0;i<38;i++){let p=document.createElement('span');p.className='petal';p.setAttribute('aria-hidden','true');p.textContent=i%3?'♥':'✦';p.style.cssText='left:'+Math.random()*96+'%;color:'+['#e02957','#ff8eb2','#d99c44'][i%3]+';font-size:'+(10+Math.random()*20)+'px;animation-delay:'+Math.random()+'s';find('.stage').append(p);p.onanimationend=()=>p.remove()}}
 function reset(){find('.again').onclick=start}
 function finish(yes){
 show('<div class="letter"><small>'+from+' &amp; '+to+'</small><h1>'+(yes?'Det blir vi två!':'Tack för ditt svar')+'</h1><p>'+(yes?esc(d.message):'Det är helt okej. Hoppas du får en fin dag!')+'</p><p class="note">Ditt svar visas bara här. Skriv till '+from+' för att svara personligen.</p><hr><button class="vb again">Visa igen</button></div>')
 reset();if(yes)hearts()}
 function letter(){
 let days=Math.floor((Date.parse(new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Stockholm'}))-Date.parse(d.since))/86400000)
 const count=k==='mon'&&days>=0?'<p>'+days+' dagar tillsammans</p>':''
 const pics=d.photos.length?'<div class="photos"><img alt="Personligt foto"><button aria-label="Föregående bild">‹</button><small></small><button aria-label="Nästa bild">›</button></div>':''
 show('<div class="letter"><small>'+ (k==='dark'?'En kväll för två':'Mitt brev till dig')+'</small><h1>'+to+'</h1>'+count+pics+'<p>'+esc(d.message)+'</p><hr><small>Vår dejt</small><p>'+esc(d.date)+'<br>'+esc(d.place)+'</p><h1>Din '+from+'</h1><button class="vb again">Visa igen</button></div>')
 reset();if(k==='dark')hearts()
 if(pics){let i=0;function photo(){find('.photos img').src=d.photos[i];find('.photos small').textContent=(i+1)+' / '+d.photos.length}
 find('.photos').querySelectorAll('button').forEach((b,j)=>{b.hidden=d.photos.length===1;b.onclick=()=>{i=(i+(j?1:-1)+d.photos.length)%d.photos.length;photo()}});photo()}
 }
 function lock(){
 show('<div class="letter"><small>After Dark</small><h1>En liten hemlighet</h1><p>'+esc(d.hint)+'</p><form><label>Fyrsiffrig kod<input inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off" style="width:100%;display:block;background:transparent;border:1px solid;padding:12px;text-align:center;letter-spacing:.5em;margin:15px 0"></label><button class="vb solid">Lås upp</button></form><p role="status"></p>'+(demo?'<small>Demokod · 1402</small>':'')+'</div>')
 find('form').onsubmit=e=>{e.preventDefault();if(find('input').value===d.code)letter();else{find('[role=status]').textContent='Prova en annan kod ♥';find('input').select()}}}
 function start(){
 let mine=k==='mine',tag=mine?'div':'button'
 show('<div class="frame"><'+tag+' class="cover"><small style="font-size:'+Math.min(3,60/d.to.length)+'cqw">Till '+to+'</small>'+(mine?'<div class="mineq">Will you be<br>my Valentine?</div><div class="answers"><button class="vb solid">Ja ♥</button><button class="vb no">Nej</button></div>':'<strong>'+d.title+'</strong><div class="low"><span>'+(k==='mon'?'Öppna brevet':'Avslöja dejten')+'</span></div>')+'</'+tag+'></div>')
 if(mine){find('.solid').onclick=()=>finish(true);const no=find('.no');no.onclick=()=>finish(false)
 if(!reduced){no.animate([{transform:'translateX(0)'},{transform:'translateX(18px) rotate(6deg)'},{transform:'translateX(0)'}],{duration:700,delay:800});no.onpointerenter=()=>{if(matchMedia('(hover:hover)').matches)no.animate([{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'},{transform:'none'}],350)}}}
 else find('.cover').onclick=k==='mon'?letter:lock}
 start()
}
const customBox='<div class="custombox"><div><small>Custom made · Pris på förfrågan</small><h2>En design helt från grunden</h2><p>Har du en egen idé? Vi skapar en unik digital inbjudan med dina färger, bilder och texter. Du behöver inte välja en av våra mallar.</p></div><button data-ask>Be om pris via DM →</button></div>'
const popup=document.getElementById('custom'),draft=document.getElementById('dmtext'),feedback=document.getElementById('msgcopy')
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-ask]'))return
 const id=location.hash.slice(1)
 const theme=cards.get(id)?.title || (Object.hasOwn(items,id)?items[id].title:Object.hasOwn(designs,id)?designs[id].title:'')
 draft.value='Hej Bjudora! Jag vill ha en skräddarsydd digital inbjudan. '+(theme?'Jag gillar '+theme+' och har en egen idé. ':'')+'Vad skulle det kosta?'+String.fromCharCode(10)+'Tillfälle: '+(e.target.closest('[data-ask]').dataset.ask||cards.get(id)?.type||(Object.hasOwn(designs,id)?'Bröllop':id==='valentine'||Object.hasOwn(items,id)||!id?'Alla hjärtans dag':id==='surprise'?'Överraskning':id==='custom'?'':Object.hasOwn(groups,id)?groups[id]:''))+String.fromCharCode(10)+'Min idé: '+String.fromCharCode(10)+'Jag behöver den senast: '
 feedback.textContent='';popup.showModal()
})
document.getElementById('closebox').onclick=()=>popup.close()
document.getElementById('copydm').onclick=async()=>{
 try{await navigator.clipboard.writeText(draft.value);feedback.textContent='Kopierat! Klistra in texten i ett DM till Bjudora.'}
 catch{draft.focus();draft.select();feedback.textContent='Texten är markerad. Välj Kopiera och klistra in den i ett DM.'}
}
function nav(){
 let active=location.hash.slice(1)||'valentine'
 return '<nav class="vnav">'+Object.entries(groups).map(([id,label])=>'<a href="#'+id+'" '+(active===id||active==='surprise'&&id==='valentine'?'class="active" aria-current="page"':'')+'>'+label+'</a>').join('')+'</nav>'+(['valentine','surprise'].includes(active)?'<div class="subnav"><a href="#valentine" class="'+(active==='valentine'?'on':'')+'">Valentinkort</a><a href="#surprise" class="'+(active==='surprise'?'on':'')+'">Överraskningar</a></div>':'')
}
function face(d){
 return `<div class="sample ${d.g} n${d.n}" style="color:${d.color}"><small>${d.type}</small><b>${d.name}</b>${d.g==='surprise'?'<i>'+['✈︎','♡','✧'][d.n]+'</i>':''}<span>${d.date}</span></div>`
}
function listMore(g){
 document.title='Bjudora · '+(groups[g]||'Överraskningar')
 root.innerHTML=tabs(false)+'<div class="vc">'+more[g].map(([id])=>{let d=cards.get(id);return `<a href="#${id}">${face(d)}<div class="pr">${d.title}<small>Visa kort ›</small></div></a>`}).join('')+'</div><p class="vfoot">Visningsexempel · Be om pris via DM på Instagram eller TikTok.</p>'+customBox
 scrollTo(0,0)
}
function detail(d){
 let secret=d.g==='surprise'
 document.title='Bjudora · '+d.title
 root.innerHTML=`<a class="back" href="#${d.g}">← ${groups[d.g]||'Överraskningar'}</a><div class="showcase"><div>${face(d)}</div><article><small>${d.type} · Demo</small><h2>${d.name}</h2><p>${d.text}</p>${secret?'<button class="cta" id="reveal">Öppna överraskningen</button><h2 hidden id="secret">'+d.extra+'</h2>':`<hr><small>${d.date} · kl. ${d.time}</small><p>${d.place}</p><p><i>${d.extra}</i></p><button class="cta" id="reply">Testa OSA</button><div hidden id="choices"><button class="cta">Jag kommer</button> <button class="cta">Kan inte komma</button></div><p role="status" id="testmsg"></p>`}<hr><button class="ask" data-ask>Fråga om ${d.title} via DM ›</button></article></div>`
 if(secret)document.getElementById('reveal').onclick=e=>{e.target.hidden=true;let h=document.getElementById('secret');h.hidden=false;h.style.animation='up .7s both'}
 else{document.getElementById('reply').onclick=e=>{e.target.hidden=true;document.getElementById('choices').hidden=false}
 document.querySelectorAll('#choices button').forEach(b=>b.onclick=()=>{document.getElementById('choices').hidden=true;document.getElementById('testmsg').textContent='Du valde ”'+b.textContent+'”. Det här är en demo. Inget svar skickades.'})}
 scrollTo(0,0)
}
function bespoke(){
 document.title='Bjudora · Custom Made'
 root.innerHTML=tabs(false)+customBox+'<div class="options"><h2>Vad vill du fira?</h2><p>Välj ett tillfälle för att förbereda ditt meddelande till oss på Instagram eller TikTok.</p>'+['Förlovning','Save the date','Dop','Graviditetsbesked','Eid & iftar','Företagsevent','Releasefest','Årsdag','Annat tillfälle'].map(x=>'<button class="cta" data-ask="'+x+'">'+x+'</button>').join(' ')+'</div>';scrollTo(0,0)
}

function tabs(w){return '<header><img src="assets/logo.png" alt="Bjudora">'+nav()+'<div class="tailor">Vi skapar också helt egna designer.<button class="ask" data-ask>Fråga om skräddarsytt ›</button></div></header>'}
function gallery(){
 document.title='Bjudora · Alla hjärtans dag'
 root.innerHTML=tabs(false)+'<div class="vc">'+Object.entries(items).map(([k,d])=>'<a class="'+k+'" href="#'+k+'"><div class="cover"><small>14 februari 2027</small><strong>'+d.title+'</strong><div class="low">'+d.tease+'<em>Prova kortet ›</em></div></div><div class="pr">'+d.title+'<small>'+d.price+' kr</small></div></a>').join('')+'</div>'+customBox+'<div class="vfoot">Vill du beställa? Skicka designens namn till Bjudora via DM på Instagram eller TikTok.</div>';scrollTo(0,0)}
const root=document.querySelector('#root'),fmt=(d,year=true)=>new Date(d).toLocaleDateString('sv-SE',{day:'numeric',month:'long',year:year?'numeric':undefined,timeZone:'Europe/Stockholm'})
let timer
function paper(k){
 const d=designs[k],size=Math.max(...d.names.map(x=>x.length))
 return `<div class="paper"><div class="ink"><small>${d.type}</small><h1 style="${size>7?'font-size:'+90/size+'cqw':''}">${d.names.join('<i>&amp;</i>')}</h1><time>${fmt(d.date)}</time><div class="tag">${d.city}</div></div></div>`
}
function render(){
 clearInterval(timer)
 const k=document.body.dataset.design||location.hash.slice(1)
 if(Object.hasOwn(more,k))return listMore(k)
 if(cards.has(k))return detail(cards.get(k))
 if(k==='custom')return bespoke()
 if(Object.hasOwn(items,k))return invite(k,items[k],true)
 if(k!=='wedding'&&!Object.hasOwn(designs,k))return gallery()
 if(!Object.keys(designs).includes(k)){
 document.title='Bjudora · Bröllopskollektionen'
 root.innerHTML=`${tabs(true)}<main>${Object.keys(designs).filter(k=>designs[k].demo).map(k=>`<a class="tile ${k}" href="#${k}">${paper(k)}<div class="caption">${designs[k].title}<small>Visa inbjudan ›</small></div></a>`).join('')}</main>${customBox}<footer>Visningsexempel · Fiktiva par och datum</footer>`
 window.scrollTo(0,0);return}
 const d=designs[k],names=d.names.join(' & '),date=new Date(d.date),where=d.place+', '+d.address
 document.title=names+' · '+fmt(date)
 root.innerHTML=`<div class="page ${k}">${d.demo?'<a class="back" href="'+(document.body.dataset.design?'index.html':'#wedding')+'">← Bjudora · Alla designer</a>':''}
 <div class="layout"><div class="left">${paper(k)}<button class="cta" id="open">Öppna inbjudan ↓</button></div>
 <div class="details"><section id="welcome"><small>${d.type}</small><h2>Vi hoppas du kommer</h2><p>${d.intro}</p><button id="reply" class="cta primary">Svara på inbjudan</button><div class="clock"></div></section>
 <section><small>${fmt(date)}</small><h2>Dagens program</h2>${d.events.map((v,i)=>`<div class="row"><time>${d.times[i]}</time>${v}</div>`).join('')}</section>
 <section><small>Här ses vi</small><h2>${d.place}</h2><p>${d.address}</p><div class="links"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where)}">Vägbeskrivning ›</a><a id="cal" download="${k}.ics">Spara i kalendern ↓</a></div><details><summary>Klädkod</summary><p>${d.dress}</p></details></section>
 <section id="osa"><small>OSA senast ${fmt(d.osa,false)}</small><h2>Kan du komma?</h2>${d.demo?'<p class="note">Prova med ett påhittat namn. I den här demon sparas eller skickas inga svar.</p>':''}
 <form name="${k}" method="post"><input type="hidden" name="form-name" value="${k}"><label>Ditt namn<input required maxlength="80" name="namn" placeholder="För- och efternamn" autocomplete="off"></label>
 <label>Ditt svar<select required name="svar"><option value="">Välj svar</option><option>Ja, jag kommer gärna</option><option>Nej, jag kan tyvärr inte komma</option></select></label><button class="cta primary">${d.demo?'Testa OSA':'Skicka svar'}</button></form><div role="status" id="msg"></div></section>
 <div class="end">${names}</div>${d.demo?'<button class="ask demoask" data-ask>Vill du ha en egen design?</button>':''}</div></div></div>`
 const el=s=>root.querySelector(s)
 const go=s=>el(s).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 el('#open').onclick=()=>go('#welcome');el('#reply').onclick=()=>go('#osa')
 function tick(){let t=Math.floor((date-Date.now())/1000);el('.clock').innerHTML=t<=0?'♥':[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map((n,i)=>'<div><b>'+String(n).padStart(2,'0')+'</b><small>'+['Dagar','Tim','Min','Sek'][i]+'</small></div>').join('')}
 tick();timer=setInterval(tick,1000)
 const utc=t=>t.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 el('#cal').href='data:text/calendar;charset=utf-8,'+encodeURIComponent(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bjudora//SV','BEGIN:VEVENT','UID:'+utc(date)+'-'+k+'@bjudora','DTSTAMP:'+utc(new Date()),'DTSTART:'+utc(date),'SUMMARY:'+d.type+' – '+names,'LOCATION:'+where.replaceAll(',','\\,'),'END:VEVENT','END:VCALENDAR',''].join('\r\n'))
 const f=el('form'),msg=el('#msg')
 f.onsubmit=async e=>{e.preventDefault()
 if(!f.namn.value.trim())return f.namn.focus()
 if(d.demo){msg.textContent='Tack! Du har provat OSA. Inget svar skickades.';f.reset();return}
 const btn=f.querySelector('button');btn.disabled=true
 try{const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});if(!res.ok)throw Error();f.hidden=true;msg.textContent='Tack för ditt svar!'}catch{btn.disabled=false;msg.textContent='Svaret kunde inte skickas. Försök igen eller kontakta paret.'}}
 window.scrollTo(0,0)
}
window.onhashchange=render;render()
