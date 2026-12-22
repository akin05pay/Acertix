import {encouragement} from './regional'
import {lab,controls,stop,explain} from './voice'
import './style.css'
import {tracks,checks} from './catalog'
import {createIcons,GraduationCap,BookOpen,Target,ClipboardList,Trophy,School,ArrowRight,LayoutDashboard,Volume2,Menu,Check,X,Calculator,FlaskConical,Scale,Gavel,ChevronRight,Sparkles,Languages,CalendarDays,Wallet,ChartNoAxesColumn} from 'lucide'
const icons={GraduationCap,BookOpen,Target,ClipboardList,Trophy,School,ArrowRight,LayoutDashboard,Volume2,Menu,Check,X,Calculator,FlaskConical,Scale,Gavel,ChevronRight,Sparkles,Languages,CalendarDays,Wallet,ChartNoAxesColumn}
if(location.hash==='#rede') {

 import('./rede')
} else start()
function start(){
document.body.classList.add('learning')
const root=document.querySelector('#app')
let t=0,p=0,q=0,review=false,choice=null,data
const read=()=>{data=JSON.parse(localStorage['study'+t]||'{"scores":[{},{}],"dates":{},"checked":[]}')}
const save=()=>localStorage['study'+t]=JSON.stringify(data)
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const ic=n=>'<i data-lucide="'+n+'"></i>'
const button=(name,action,cls='primary')=>'<button class="'+cls+'" data-do="'+action+'">'+name+'</button>'
const cash=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const topics=()=>tracks[t][5]
const pages=['Minha trilha','Teste e reforço','Desempenho','Cronograma','Peça prática','Mensalidades','Idiomas e vozes']
const prob=i=>{let s=data.scores[i];return (1+(s.right||0))/(2+(s.n||0))}
const priority=()=>prob(1)<prob(0)?1:0
function render(){
let [name,title,desc]=tracks[t]
let xp=data.scores.reduce((a,s)=>a+(s.pass?30:0)+(s.extra?20:0),0)
root.innerHTML='<div class="mobile"><button data-do="menu" aria-label="Abrir menu">'+ic('menu')+'</button><div class="brand">Acerti<span>X</span></div><span class="xp">'+ic('trophy')+xp+' XP</span></div><button class="shade" data-do="dismiss" aria-label="Fechar navegação"></button><nav id="navigation"><button class="dismiss" data-do="dismiss" aria-label="Fechar menu">'+ic('x')+'</button><div class="brand">'+ic('graduation-cap')+'<div>Acerti<span>X</span></div></div><small>Aprendizagem</small>'+[0,1,2,3,4,6,5].map(i=>i===4&&t!==4?'':(i===5?'<small>Institucional</small>':'')+button(ic(['layout-dashboard','book-open','chart-no-axes-column','calendar-days','graduation-cap','wallet','languages'][i])+pages[i],'p'+i,i===p?'active':'')).join('')+(t===0?'<a href="#rede" id="network">'+ic('school')+' Gestão da rede ↗</a>':'')+'</nav><main><header><label class="picker">Segmento<select aria-label="Segmento">'+tracks.map(([n],i)=>'<option value="'+i+'" '+(t===i?'selected':'')+'>'+n+'</option>').join('')+'</select></label><div class="line"><span class="demo">Demonstração</span><span class="xp">'+ic('trophy')+xp+' XP</span></div></header><section><h1>'+(p?pages[p]:title)+'</h1><p>'+([desc,'Pratique no seu ritmo e ouça a explicação do tutor.','Veja seus resultados e escolha o próximo exercício.','Organize sua preparação por data.',desc,'Compare as opções para escolas e estudantes.','Treino de compreensão oral e pronúncia • Quatro idiomas'][p])+'</p>'+[home,test,performancePage,schedule,piece,prices,lab][p]()+'<footer>Exercícios autorais de demonstração • Dados locais neste navegador • Use apenas informações fictícias.</footer></section></main>'
createIcons({icons})
root.querySelector('nav .active')?.setAttribute('aria-current','page')
document.body.classList.remove('drawer')
if(p===1&&choice!==null){root.querySelectorAll('.option').forEach(el=>el.disabled=true);document.querySelector('.mentor')?.scrollIntoView({block:'nearest'})}
}
function home(){
 const scores=data.scores
 const passed=scores.filter(s=>s.pass).length
 const earned=scores.reduce((n,s)=>n+(s.pass?30:0)+(s.extra?20:0),0)
 const next=scores.findIndex(s=>!s.pass||!s.extra)
 const index=next<0?priority():next
 const label=next<0?'Revisar trilha':scores.some(s=>s.n)?'Continuar trilha':'Começar teste'
 const activities=topics().map(([subject,skill],i)=>{
   const s=scores[i]
   const [title,code]=subject.split(' • ')
   return '<div class="lesson"><span class="tile">'+ic((t===0?['calculator','flask-conical']:t>=3?['scale','gavel']:['calculator','book-open'])[i])+'</span><div><small>'+title+(code?' · '+code:'')+'</small><h3>'+skill+'</h3><span class="meta">'+(s.pass&&s.extra?'✓ Concluída':s.n?'Em andamento':'2 questões')+' · '+((s.pass?30:0)+(s.extra?20:0))+'/50 XP</span></div>'+button((s.pass?'Revisar':'Praticar')+ic('chevron-right'),'q'+i,'soft')+'</div>'
 }).join('')
 return '<article class="hero"><div class="sky"></div><img src="/edu.svg" alt="Falcão Edu"><div class="heroText"><span class="eyebrow">'+ic('sparkles')+' FALCÃO EDU</span><h2>'+['Vamos aprender juntos?','Vamos avançar?','Foco na aprovação','Treine para a 1ª fase','Pratique sua peça'][t]+'</h2><p>'+['Resolva desafios e receba dicas a cada resposta.','Descubra quais habilidades já domina e o que revisar.','Organize os estudos até a data da prova.','Pratique questões e confira a base legal das respostas.','Treine uma apelação cível com um roteiro de revisão.'][t]+'</p>'+button((t===4?'Redigir peça':t===2?'Planejar concurso':label)+ic('arrow-right'),t===4?'p4':t===2?'p3':next>=0&&scores[index].pass?'v'+index:'q'+index,'launch')+'</div></article>'+
 '<div class="grid dash"><article><div class="row"><h2>Atividades da trilha</h2><span class="counter">'+topics().length+' atividades</span></div>'+activities+'</article>'+
 '<article class="summary"><h2>Seu progresso</h2><div class="progressRow"><div class="ring" style="--amount:'+earned+'%"><b>'+earned+'%</b></div><div><b>'+earned+' de 100 XP</b><p>'+passed+' de 2 desafios principais</p></div></div>'+button('Ver desempenho'+ic('arrow-right'),'p2','soft')+'</article></div>'+
 '<div class="shortcuts">'+[['languages','Idiomas e vozes','Pratique a escuta','p6'],['calendar-days','Cronograma','Planeje seus estudos','p3'],['target','Reforço','Treine sua prioridade','q'+priority()]].map(([icon,title,desc,action])=>button('<span class="tile">'+ic(icon)+'</span><span>'+title+'<small>'+desc+'</small></span>'+ic('chevron-right'),action,'shortcut')).join('')+'</div>'
}
function test(){
 const [subject,skill,prompt,options,correct,reasons,follow,opts,key,why]=topics()[q]
 const answer=review?key:correct
 const ok=choice===answer, answered=choice!==null
 const feedback=review?(ok?why:checks[2*t+q][choice]+' '+why):reasons.split('|')[choice]
 const letters=(review?opts:options).split('|').map((text,i)=>{
  const chosen=choice===i
  return button('<span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+text+'</span>'+(chosen?ic(ok?'check':'x'):''),'a'+i,'option '+(chosen?ok?'good':'bad':''))
 }).join('')
 const steps=topics().flatMap((_,i)=>[data.scores[i].pass,data.scores[i].extra]).map((passed,i)=>'<span class="'+(passed?'complete':i===2*q+Number(review)?'current':'')+'"></span>').join('')
 const next=review?(q===0?button('Próxima questão '+ic('arrow-right'),'q1'):button('Ver desempenho '+ic('arrow-right'),'p2')):button('Verificar aprendizado '+ic('arrow-right'),'review')
 return '<div class="grid quiz"><article><div class="row"><span class="tag">'+(review?'Verificação':'Questão '+(q+1)+' de 2')+'</span><span class="xp">'+ic('trophy')+(review?20:30)+' XP</span></div><div class="steps">'+steps+'</div><small>'+subject+' • '+skill+'</small><h2>'+(review?follow:prompt)+'</h2>'+letters+'</article>'+
 '<article class="mentor"><div class="guide"><img src="/edu.svg" alt=""><div><small>SEU TUTOR</small><h2>Falcão Edu</h2></div></div>'+
 (answered?'<div aria-live="polite"><span class="tag '+(ok?'':'warn')+'">'+(ok?'Resposta correta':'Resposta incorreta')+'</span><h3>'+(encouragement(ok)||(ok?'Muito bem!':'Vamos revisar?'))+'</h3><p id="feedback">'+feedback+'</p>'+button(ic('volume-2')+' Ouvir explicação','voice','soft')+'<small data-speaking role="status"></small><details><summary>Voz e velocidade</summary>'+controls()+'</details></div><div class="actions">'+next+button('Tentar novamente','retry','')+'</div>':'<h3>Escolha uma alternativa</h3><p>Vou explicar a sua escolha e ajudar você a decidir o que revisar.</p><small>Você pode tentar de novo sem perder pontos.</small>')+'</article></div>'
}
function performancePage(){
 const attempts=data.scores.reduce((n,r)=>n+(r.n||0),0)
 const correct=data.scores.reduce((n,r)=>n+(r.right||0),0)
 const verified=data.scores.filter(s=>s.extra).length
 return '<div class="stats">'+[['book-open','Tentativas',attempts],['target','Acertos',correct],['trophy','Verificações',verified+'/2']].map(([icon,title,n])=>'<article class="line"><span class="tile">'+ic(icon)+'</span><div><small>'+title+'</small><b>'+n+'</b></div></article>').join('')+'</div>'+
 '<div class="skills">'+topics().map(([subject,desc],i)=>{
 const r=data.scores[i],pct=r.n?Math.round((r.right||0)*100/r.n):0
 return '<article><span class="tag '+(i===priority()?'warn':'')+'">'+(i===priority()?'Próximo treino':r.extra?'Verificação concluída':'Na trilha')+'</span><h2>'+subject+'</h2><p>'+desc+'</p><progress max="100" value="'+pct+'"></progress><p>'+(r.n?(r.right||0)+' de '+r.n+' acertos • '+pct+'%':'Ainda sem tentativas')+'</p>'+(r.miss?'<div class="chat"><b>Última dica do Edu</b><br>'+esc(r.miss)+'</div>':'')+button('Praticar '+ic('arrow-right'),'q'+i,i===priority()?'primary':'soft')+'</article>'
 }).join('')+'</div><details class="method"><summary>Como o próximo treino é escolhido?</summary><p>Os cartões mostram seus acertos reais, incluindo repetições. Para escolher a prioridade, o tutor soma um acerto e um erro virtuais a cada habilidade e recomenda a menor taxa ajustada. Em caso de empate, começa pela primeira.</p></details>'
}
const iso=d=>d.toISOString().slice(0,10)
function schedule(){
let dates=data.dates,today=new Date(),day=iso(today),limit=dates.exam||iso(new Date(+today+28*86400000))
let days=Math.round((Date.parse(limit)-Date.parse(day))/86400000)
return '<div class="grid"><article><h2>'+(t===2?'Meu concurso':'Meu calendário')+'</h2><p>Preencha com as datas confirmadas pela instituição. Agenda manual.</p><form id="calendar">'+(t===2?'<label>Órgão e cargo<input name="name" maxlength="90" value="'+esc(dates.name)+'"></label>':'')+Object.entries(t>=2?{open:'Início da inscrição',close:'Fim da inscrição',fee:'Pagamento até',exam:'Prova'}:{exam:'Avaliação'}).map(([k,v])=>'<label>'+v+'<input type="date" name="'+k+'" '+(k==='exam'?'required':'')+' value="'+(k==='exam'?limit:dates[k]||'')+'"></label>').join('')+'<button class="primary">Atualizar cronograma</button></form></article><article><h2>'+esc(dates.name||'Plano de estudo')+'</h2><p>'+(dates.exam?'Agenda salva':'Exemplo de quatro semanas')+'</p>'+(days<0?'A data já passou. Atualize o calendário.':days===0?'Hoje é o dia da prova.':['Diagnóstico','Reforço • '+topics()[priority()][0],'Prática • '+topics()[1-priority()][0],'Revisão dos erros',t===4?'Redação de peça':'Miniteste'].map((task,i)=>'<div class="item"><small>'+new Date(Date.parse(day)+Math.floor(i*days/5)*86400000).toLocaleDateString('pt-BR',{timeZone:'UTC'})+'</small>'+button(task,['p1','q'+priority(),'q'+(1-priority()),'p2',t===4?'p4':'p1'][i],'')+'</div>').join(''))+'</article></div>'
}
function piece(){
return '<article><h2>Caso fictício • Apelação</h2><p>Na 2ª Vara Cível de Vila Azul, a sentença condenou Ana a pagar dívida já quitada. O recibo assinado pelo credor está nos autos e foi considerado insuficiente. A intimação ocorreu hoje. Redija a interposição e as razões para reformar a sentença.</p><textarea aria-label="Rascunho" placeholder="Escreva sua peça aqui…">'+esc(data.text)+'</textarea><h3>Autoavaliação • '+data.checked.filter(Boolean).length+'/5</h3>'+['Enderecei ao juízo de origem e identifiquei as partes','Justifiquei cabimento e tempestividade','Tratei do preparo ou da dispensa aplicável','Confrontei o fundamento da sentença com o recibo e o art. 320 do Código Civil','Pedi provimento para reformar a sentença e julgar improcedente a cobrança'].map((s,i)=>'<label class="line item"><input type="checkbox" value="'+i+'" '+(data.checked[i]?'checked':'')+'>'+s+'</label>').join('')+'<p>Rascunho salvo localmente. Sem correção oficial.</p></article>'
}
function prices(){
 const cards=tracks.map(([name,,,price,d],i)=>'<article class="plan '+(t===i?'selected':'')+'"><div class="row"><span class="tile">'+ic(['school','graduation-cap','clipboard-list','book-open','scale'][i])+'</span>'+(t===i?'<span class="tag">Trilha atual</span>':'')+'</div><h2>'+name+'</h2><div class="amount">'+cash(price)+'</div><small>por '+(i<2?'aluno ativo':'pessoa')+' / mês</small><p>'+d+'</p>'+(i<2?'<strong aria-live="polite">'+cash(price*100)+'/mês</strong>':'')+button('Ver trilha '+ic('arrow-right'),'t'+i,t===i?'primary':'soft')+'</article>')
 return '<div class="row pricing"><div><h2>Planos escolares</h2><p>Simule o total mensal para sua instituição.</p></div><label>Alunos ativos<input type="number" min="1" max="1000000" value="100" id="qty"></label></div><div class="skills">'+cards.slice(0,2).join('')+'</div><h2>Planos individuais</h2><div class="individual">'+cards.slice(2).join('')+'</div><p class="method">Preços sugeridos, sem cobrança ou contratação. Na rede pública, o orçamento depende do edital, da implantação e do suporte.</p>'
}
function switchTo(i){stop();t=i;read();p=q=0;choice=null;review=false;render()}
root.onchange=e=>{
let a=e.target
if(a.matches('[data-speed]'))return
if(a.tagName==='SELECT')switchTo(+a.value)
if(a.type==='checkbox'){data.checked[a.value]=a.checked;save();render()}
}
root.oninput=e=>{
let a=e.target
if(a.matches('[data-speed]'))return
if(a.tagName==='TEXTAREA'){data.text=a.value;save()}
if(a.id==='qty')root.querySelectorAll('strong').forEach((s,i)=>s.textContent=a.validity.valid&&a.value?cash(+a.value*tracks[i][3])+'/mês':'Confira a quantidade')
}
root.onsubmit=e=>{
e.preventDefault()
let d=Object.fromEntries(new FormData(e.target))
if(d.open&&d.close&&d.open>d.close||[d.open,d.close,d.fee].some(v=>v>d.exam))return alert('Confira a ordem das datas.')
data.dates=d;save();render()
}
function toggleMenu(open){
 document.body.classList.toggle('drawer',open)
 root.querySelector(open?'nav .dismiss':'[data-do=menu]').focus()
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('drawer'))toggleMenu(false)
})
root.onclick=e=>{
if(e.target.closest('#network')){e.preventDefault();location.hash='rede';location.reload();return}
let a=e.target.closest('button')?.dataset.do
if(!a)return
if(a==='menu'||a==='dismiss')return toggleMenu(a==='menu')
if(['p','q','t','v','r'].includes(a[0]))window.scrollTo(0,0)
let i=+a.at(-1)
if(a==='voice')return explain(document.querySelector('#feedback').innerText,choice===topics()[q][review?8:4])
stop()
if(a[0]==='t')return switchTo(i)
if(['p','q','v','t'].includes(a[0])&&location.protocol!=='file:')history.replaceState(null,'',location.pathname+location.search+(a==='p6'?'#idiomas':''))
if(a[0]==='p'||a[0]==='q'){p=a[0]==='q'?1:i;q=a[0]==='q'?i:0;review=false;choice=null}
if(a[0]==='v'){p=1;q=i;review=true;choice=null}
if(a==='review'){review=true;choice=null}
if(a==='retry')choice=null
if(a[0]==='a'){
if(choice!==null){document.querySelector('#feedback').scrollIntoView({block:'center'});return}
choice=i
let s=data.scores[q],m=topics()[q]
s.n=(s.n||0)+1
if(i===m[review?8:4]){s.right=(s.right||0)+1;s[review?'extra':'pass']=true}
else s.miss=review?checks[2*t+q][i]+' '+m[9]:m[5].split('|')[i]
save()
}
render()
}
if(location.hash==='#idiomas'){read();p=6;render()}else switchTo(0)
}
