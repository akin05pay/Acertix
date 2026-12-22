import './style.css'
import {createIcons,GraduationCap,LayoutDashboard,BookOpen,ShieldCheck,Users,ArrowRight,Target,Trophy,School,MessagesSquare,Download,Volume2,ClipboardList,Building2} from 'lucide'
import {createClient} from '@supabase/supabase-js'
const icons={GraduationCap,LayoutDashboard,BookOpen,ShieldCheck,Users,ArrowRight,Target,Trophy,School,MessagesSquare,Download,Volume2,ClipboardList,Building2}
const env=import.meta.env, db=env.VITE_SUPABASE_URL&&env.VITE_SUPABASE_ANON_KEY?createClient(env.VITE_SUPABASE_URL,env.VITE_SUPABASE_ANON_KEY):null
const roles=['Administrador','Secretaria','Direção','Coordenação','Professor','Aluno','Auditoria']
const scope=['Plataforma','Rede municipal','EM Horizonte','EM Horizonte','6º A','6º A','Controle interno']
const app=document.querySelector('#app'), modal=document.querySelector('dialog')
const icon=n=>'<i data-lucide="'+n+'"></i>', escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const btn=(s,a,c='')=>'<button class="'+c+'" data-action="'+a+'">'+s+'</button>'
let role=1,page=0,member,events=JSON.parse(localStorage.ax||'[]'),question=0
const missions=[
['Frações equivalentes','Matemática • EF06MA07','Qual fração representa metade de uma pizza?', ['2/3','4/8','1/4'],1,'Divida oito fatias igualmente entre duas pessoas. Quantas cada uma recebe?'],
['Pistas do texto','Português • Leitura','Lia abriu o guarda-chuva e desviou das poças. O que podemos inferir?', ['Choveu','Nevou','Está muito quente'],0,'Que fenômeno costuma formar poças de água?'],
['Misturas do cotidiano','Ciências • EF06CI01','Qual mistura tem duas fases visíveis em repouso?', ['Água e sal dissolvido','Água e açúcar dissolvido','Água e óleo'],2,'Pense no tempero da salada. Qual ingrediente fica na superfície?']]
const nav=['Visão geral','Missões','Tutor Edu','Melhorias','Governança'], symbols=['LayoutDashboard','BookOpen','MessagesSquare','ClipboardList','ShieldCheck']
const allowed=()=>role===5?[0,1,2]:role===6?[0,3,4]:[0,1,2,3,4]
const done=i=>events.some(e=>e.kind==='conclusao'&&e.detail===missions[i][0])
const total=()=>missions.filter((_,i)=>done(i)).length
function render(){
app.innerHTML='<nav><div class="brand">'+icon('graduation-cap')+'<div>Acerti<span>X</span></div></div><small>Espaço educacional</small>'+allowed().map(i=>(i===3?'<small>Gestão</small>':'')+btn(icon(symbols[i])+nav[i],'page'+i,page===i?'active':'')).join('')+'</nav><main><header><div class="line">'+icon('building-2')+escape(member?.scope||scope[role])+'</div><div class="line">'+(member?roles[role]+btn('Sair','exit'):'<span class="tag warn">Demonstração</span><select aria-label="Simular perfil">'+roles.map((r,i)=>'<option value="'+i+'" '+(role===i?'selected':'')+'>'+r+'</option>').join('')+'</select>'+(db?btn('Entrar','login'):''))+'</div></header><section><h1>'+(page?nav[page]:role===5?'Olá, estudante!':'Painel de acompanhamento')+'</h1><p>'+(member?'Ambiente institucional':'Dados fictícios • Alterações salvas neste navegador')+'</p>'+[home,list,tutor,improvements,audit][page]()+'<footer>AcertiX • Ensino público &nbsp; / &nbsp; Não informe dados pessoais nesta demonstração.</footer></section></main>'
createIcons({icons})
}
function home(){
let student=role===5
let stats=student?[['trophy','Pontos',total()*50+' XP'],['target','Missões',total()+'/3'],['graduation-cap','Nível',1+total()]]:member?[['book-open','Missões',3],['target','Conclusões',events.filter(e=>e.kind==='conclusao').length],['clipboard-list','Melhorias',events.filter(e=>e.kind==='proposta').length]]:[['school',role<2||role===6?'Escolas':'Turmas',role<2||role===6?'12':role===4?'1':'18'],['users','Estudantes',role<2||role===6?'4.860':role===4?'32':'540'],['target','Participação','84%']]
return '<div class="stats">'+stats.map(([i,l,v])=>'<article class="line"><span class="icon">'+icon(i)+'</span><div><small>'+l+'</small><b>'+v+'</b></div></article>').join('')+'</div>'+(role===6?'':'<article class="hero"><img src="./edu.svg" alt=""><span class="tag">FALCÃO EDU</span><h2>'+(student?'Vamos praticar?':'Aprender com o Edu')+'</h2><p>Explore as missões do 6º ano com a ajuda do tutor interativo.</p>'+btn('Abrir missões '+icon('arrow-right'),'page1')+'</article>')+'<div class="grid"><article>'+(student?cards():member?log():chart())+'</article><article><h2>'+(student?'Minhas conquistas':'Atividade recente')+'</h2>'+(student?missions.map(([s],i)=>'<div class="item">'+icon('trophy')+' '+s+'<br><small>'+(done(i)?'Medalha conquistada':'Conclua a missão')+'</small></div>').join(''):log(3))+'</article></div>'
}
function chart(){
return '<div class="row"><h2>Participação semanal</h2><span class="tag">+12 p.p.</span></div><small>Alunos ativos nas últimas seis semanas</small><svg viewBox="0 0 480 165" class="chart" aria-label="72, 76, 74, 81, 79 e 84 por cento"><defs><linearGradient id="grad" x2="0" y2="1"><stop stop-color="#3684ff" stop-opacity=".32"/><stop offset="1" stop-color="#3684ff" stop-opacity=".02"/></linearGradient></defs>'+[90,80,70,60].map((v,i)=>'<text x="0" y="'+(18+40*i)+'" fill="#607393" font-size="12">'+v+'%</text><path stroke="#dde6f1" stroke-dasharray="4 4" d="M40 '+(14+i*40)+'h430"/>').join('')+'<path d="M49 86L130 70 211 78 292 50 373 58 454 38V134H49Z" fill="url(#grad)"/><path d="M49 86L130 70 211 78 292 50 373 58 454 38" fill="none" stroke="#1763ed" stroke-width="4"/>'+[86,70,78,50,58,38].map((y,i)=>'<circle cx="'+(49+i*81)+'" cy="'+y+'" r="5" fill="white" stroke="#1763ed" stroke-width="3"/><text x="'+(33+i*81)+'" y="157" font-size="11" fill="#607393">Sem. '+(i+1)+'</text>').join('')+'</svg>'
}
function cards(){return '<h2>Trilha do 6º ano</h2>'+missions.map(([s,d],i)=>'<div class="row item"><div><b>'+s+'</b><br><small>'+d+'</small></div>'+btn(role!==5?'Visualizar':done(i)?'Revisar ✓':'Iniciar • 50 XP','quiz'+i,'primary')+'</div>').join('')}
function list(){return '<article>'+cards()+'</article>'}
function tutor(){return '<article><h2>Converse com o Falcão Edu</h2><p>Tutor local com respostas guiadas. Escolha uma missão e peça uma pista.</p>'+missions.map(([s],i)=>btn(s,'help'+i,'item')).join('')+'</article>'}
function quiz(help=false){
let [s,d,q,answers]=missions[question]
modal.innerHTML='<div class="row"><b>'+s+'</b>'+btn('Fechar','close')+'</div><p>'+d+'</p><h3>'+q+'</h3>'+answers.map((a,i)=>btn(a,'answer'+i,'item')).join('')+'<div class="chat" aria-live="polite">'+(help?missions[question][5]:'Edu • Como você chegou à resposta?')+'</div><form id="ask"><input aria-label="Pergunte ao Edu" maxlength="180" placeholder="Peça uma dica ou explique sua dúvida"><div class="row">'+btn('Perguntar','ask','primary')+btn(icon('volume-2')+' Ouvir','listen')+'</div></form><small>Tutor local • Respostas guiadas</small>'
if(!modal.open)modal.showModal()
createIcons({icons})
}
function log(n=100){
let rows=member?events:events.concat(['Missão de Ciências publicada','Formação de professores','Revisão da trilha do 6º ano'].map(detail=>({detail,kind:'Exemplo',role:3})))
return rows.slice(0,n).map(e=>'<div class="item"><b>'+escape(e.detail)+'</b><br><small>'+roles[e.role]+' • '+e.kind+(e.created?' • '+new Date(e.created).toLocaleString('pt-BR'):'')+'</small></div>').join('')||'Sem registros.'
}
function audit(){return '<article><div class="row"><h2>Histórico de ações</h2>'+btn(icon('download')+' Exportar JSON','export')+'</div><p>Registros de conclusões e decisões no seu escopo.</p>'+log()+'</article>'}
function improvements(){
return '<article><h2>Plano de melhoria contínua</h2><p>Proposta → Revisão pedagógica → Aprovação da gestão</p>'+(role!==6&&role>=2?'<form id="proposal"><input required maxlength="200" placeholder="Descreva uma melhoria" aria-label="Nova melhoria">'+btn('Registrar proposta','submit','primary')+'</form>':(role===6?'Somente leitura':'Acompanhamento e aprovação'))+ (events.filter(e=>e.kind==='proposta').map(e=>{
let last=events.find(a=>a.parent===e.id)||e
return '<div class="item"><b>'+escape(e.detail)+'</b> <span class="tag">'+last.kind+'</span><p>'+escape(last===e?'':last.detail)+'</p>'+((last===e&&[2,3].includes(role))||(last.kind==='revisada'&&[0,1,2].includes(role))?btn(last===e?'Revisar':'Aprovar','move'+e.id):'')+'</div>'
}).join('')||'<p>Nenhuma proposta registrada.</p>')+'</article>'
}
async function load(){
if(db&&(await db.auth.getSession()).data.session){
let {data}=await db.from('members').select().single()
if(!data){await db.auth.signOut();alert('Conta sem vínculo autorizado.');return}
member=data;role=data.role
let result=await db.from('events').select().order('created',{ascending:false})
if(result.error)throw result.error
events=result.data
}
render()
}
async function save(kind,detail,parent=null){
let e={kind,detail,parent}
if(member){
let {error}=await db.from('events').insert(e)
if(error)return alert('Operação recusada. Confira o perfil e a etapa.')
await load()
}else{
events.unshift({...e,id:crypto.randomUUID(),role,created:new Date().toISOString()})
localStorage.ax=JSON.stringify(events);render()
}
}
app.onchange=e=>{if(e.target.tagName!=='SELECT')return;role=+e.target.value;page=0;render()}
document.addEventListener('click',async e=>{
let a=e.target.closest('button')?.dataset.action
if(!a||['ask','submit','auth'].includes(a))return
e.preventDefault()
let i=Number(a.at(-1))
if(a.startsWith('page')&&allowed().includes(i)){page=i;render()}
if(a.startsWith('quiz')||a.startsWith('help')){question=i;quiz(a.startsWith('help'))}
let chat=modal.querySelector('.chat')
if(a==='close')modal.close()
if(a==='listen'){
if(!window.speechSynthesis)return alert('Leitura indisponível neste navegador.')
let u=new SpeechSynthesisUtterance(missions[question][2]+' '+chat.textContent);u.lang='pt-BR';speechSynthesis.cancel();speechSynthesis.speak(u)}
if(a.startsWith('answer')){
let m=missions[question],award=role===5&&!done(question)
chat.textContent=i===m[4]?'Muito bem! '+(award?'':'Resposta correta.'):'Tente outra vez. '+m[5]
if(i===m[4]&&award){await save('conclusao',m[0]);if(done(question))chat.textContent+='Você ganhou 50 XP e uma medalha!'}
}
if(a.startsWith('move')){
let id=a.slice(4),note=prompt('Registre a justificativa da decisão')
if(note?.trim())await save(events.some(e=>e.parent===id)?'aprovada':'revisada',note.trim().slice(0,200),id)
}
if(a==='export'){
let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(events,null,2)],{type:'application/json'}));link.download='acertix-registros.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)}
if(a==='exit'){await db.auth.signOut();location.reload()}
if(a==='login'){modal.innerHTML='<form id="signin"><h2>Acesso institucional</h2><input required type="email" placeholder="E-mail"><input required type="password" placeholder="Senha">'+btn('Entrar','auth','primary')+btn('Cancelar','close')+'</form>';modal.showModal()}
})
document.onsubmit=async e=>{
e.preventDefault()
let form=e.target,input=form.querySelector('input').value.trim()
if(form.id==='proposal'&&input)await save('proposta',input)
if(form.id==='signin'){
let {error}=await db.auth.signInWithPassword({email:input,password:form.querySelector('[type=password]').value})
if(error)return alert('Não foi possível entrar.')
location.reload()}
if(form.id==='ask'){
modal.querySelector('.chat').textContent=reply(input);form.reset()}
}
// Nearest example classification with character trigrams. No conversation leaves the browser.
function reply(input){
const grams=s=>new Set((' '+s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')+' ').match(/(?=(...))/g)?.map((_,i)=>(' '+s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')+' ').slice(i,i+3))||[])
let samples=[
['oi ola bom dia tudo bem','Olá! Vamos resolver a questão juntos?'],
['qual resposta certa gabarito resultado','Antes de escolher, explique o que você já sabe. '+missions[question][5]],
['não sei ajuda dica pista não entendi',missions[question][5]],
['fração frações denominador pizza metade dividir','O número de baixo indica o total de partes iguais. O de cima conta quantas usamos. Metade significa usar uma de cada duas.'],
['inferir leitura texto pista lia chuva','Inferir é descobrir algo pelas pistas. O que as poças dizem sobre o tempo?'],
['mistura fases óleo água sal','Cada porção visivelmente diferente é uma fase. Veja se algum líquido fica separado do outro.']]
let best=.09,out='Posso ajudar com frações, leitura e misturas. Peça uma dica ou converse com seu professor.'
let a=grams(input)
for(let [s,r] of samples){let b=grams(s),score=[...a].filter(g=>b.has(g)).length/Math.sqrt(a.size*b.size);if(score>best){best=score;out=r}}
return out
}
load().catch(()=>{app.textContent='Falha ao carregar o vínculo institucional. Recarregue a página.'})
