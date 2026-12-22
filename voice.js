import {choose,suggest,panel,encouragement} from './regional'
import {lessons,drills} from './languages'
import {answers} from './school'
import {clips} from './scripts.mjs'

const player=new Audio()
let gender=Number(localStorage.axVoice)||0
let rate=Number(localStorage.axRate)||1
let language=Number(localStorage.axLang??1)
let step=0,answer=null
const progress=JSON.parse(localStorage.axPractice||'{}')
const key=()=>language+'-'+step
const earned=i=>drills.filter((_,j)=>progress[i+'-'+j]).length
const status=text=>document.querySelectorAll('[data-speaking]').forEach(el=>el.textContent=text)
let request=0
export function stop(){
 request++
 player.pause()
 window.speechSynthesis?.cancel()
 status('')
}
export function explain(text,ok){
 const intro=encouragement(ok)
 return intro?speak(intro,'pt-BR',false,[text]):speak(text)
}
export function speakSchool(question,response){
 const prefix=[answers[1],answers[9]].find(s=>response.startsWith(s+' '))
 const win=response.startsWith('Muito bem!')
 const intro=win||prefix===answers[9]?encouragement(win):''
 const parts=prefix?[prefix,response.slice(prefix.length+1)]:[response]
 speak(question,'pt-BR',false,intro?[intro,...parts]:parts)
}
export function speak(text,lang='pt-BR',slow=false,queue=[]){
 stop()
 const id=request
 const finish=()=>{
  if(id!==request)return
  status('')
  if(queue.length)speak(queue[0],lang,slow,queue.slice(1))
 }
 player.onended=finish
 const index=clips.findIndex(([i,s])=>s===text&&lessons[i][1]===lang)
 const speed=slow ? .75 : rate
 function fallback(){
  if(id!==request)return
  if(!window.speechSynthesis){status('Áudio indisponível. Consulte a transcrição.');return}
  let u=new SpeechSynthesisUtterance(text)
  u.lang=lang
  u.rate=speed
  u.onerror=()=>{if(id===request)status('Não foi possível reproduzir a fala.')}
  u.onend=finish
  status('Voz do aparelho')
  speechSynthesis.speak(u)
 }
 if(index<0)return fallback()
 const file=index+'-'+gender+'.mp3'
 player.src=window.axAudio?.[file]||'./audio/'+file
 player.playbackRate=speed
 status('Reproduzindo • '+String(speed).replace('.',',')+'×')
 player.play().catch(fallback)
}
const btn=(label,k,css='')=>'<button class="'+css+'" data-sound="'+k+'">'+label+'</button>'
export function controls(){
 return '<div class="voices"><div class="line">'+['Feminina','Masculina'].map((label,i)=>btn(label,'gender'+i,gender===i?'active':'')).join('')+'<select aria-label="Velocidade da voz" data-speed>'+[.75,1,1.25].map(v=>'<option value="'+v+'" '+(v===rate?'selected':'')+'>'+String(v).replace('.',',')+'×</option>').join('')+'</select>'+btn('Parar','stop')+'</div><small data-speaking role="status"></small></div>'
}
export function lab(){
 const [name,lang,greet,phrases]=lessons[language]
 const [topic,options,correct,notes]=drills[step]
 const result=answer!==null
 const ok=answer===correct
 return '<div id="lab">'+panel()+'<div class="line langs">'+lessons.map(([n],i)=>btn(n,'lang'+i,language===i?'primary':'')).join('')+'</div>'+
 '<div class="grid"><article><div class="smallVoice">'+controls()+'</div><div class="row"><span class="tag">Iniciante • '+(step+1)+' de 4</span><b>'+earned(language)*20+' / 80 XP</b></div><progress value="'+earned(language)+'" max="4"></progress><h2>'+topic+'</h2><p>Ouça a frase e escolha o que ela quer dizer.</p>'+
 '<div class="record"><div class="line">'+btn('▶ Ouvir em '+name,'line','primary')+btn('Mais devagar','slow')+'</div><details '+(result?'open':'')+'><summary>Transcrição e tradução</summary><b lang="'+lang+'">'+phrases[step]+'</b><p>'+(language?lessons[0][3][step]:lessons[1][3][step])+'</p>'+btn(language?'Ouvir em português':'Ouvir em inglês','compare')+'</details></div>'+
 options.map((o,i)=>'<button data-sound="pick'+i+'" class="option '+(answer===i?ok?'good':'bad':'')+'" '+(result?'disabled':'')+'>'+o+'</button>').join('')+
 (result?'<div class="chat" role="status"><b>'+(encouragement(ok)||(ok?'Muito bem!':'Vamos ouvir outra vez?'))+'</b><p>'+notes[answer]+'</p>'+btn('Ouvir explicação','note')+'</div><div class="row">'+btn('Repetir','retry')+btn(step===3?'Voltar ao início':'Avançar','next','primary')+'</div>':'')+
 '</article><article><h2>Voz do tutor</h2><p>Escolha a voz e o ritmo das falas. A preferência vale também para as explicações das trilhas.</p><div class="largeVoice">'+controls()+'</div>'+btn('▶ Testar voz','greeting')+'<p class="sample" lang="'+lang+'">'+greet+'</p><hr><h2>Pratique em voz alta</h2><p>Ouça primeiro. Repita no mesmo ritmo e depois tente sem ler. O microfone fica desligado.</p>'+drills.map(([title],j)=>btn((progress[language+'-'+j]?'✓ ':'')+title,'lesson'+j,j===step?'active':'')).join('')+'</article></div></div>'
}
function redraw(){
 const block=document.querySelector('#lab')
 if(block)block.outerHTML=lab()
 else document.querySelectorAll('.voices').forEach(el=>el.outerHTML=controls())
}
document.addEventListener('change',e=>{
 if(e.target.id==='accent'){
  e.stopPropagation()
  stop()
  choose(e.target.value)
  redraw()
  document.querySelector('#regional').open=true
  document.querySelector('#accent').focus()
  return
 }
 if(!e.target.matches('[data-speed]'))return
 rate=Number(e.target.value)
 document.querySelectorAll("[data-speed]").forEach(el=>el.value=rate)
 localStorage.axRate=rate
 player.playbackRate=rate
 stop()
},true)
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-sound]')?.dataset.sound
 if(!a)return
 const i=Number(a.slice(-1))
 const [,lang,greet,phrases]=lessons[language]
 stop()
 if(a==='stop')return
 if(a==='compare'){
  const i=language===0?1:0
  return speak(lessons[i][3][step],lessons[i][1])
 }
 if(a==='greeting')return speak(greet,lang)
 if(a==='line'||a==='slow')return speak(phrases[step],lang,a==='slow')
 if(a==='note')return explain(drills[step][3][answer],answer===drills[step][2])
 if(a==='locate')return suggest()
 if(a==='accept'){choose(e.target.dataset.region);redraw();return}
 if(a==='cheer'||a==='again')return speak(encouragement(a==='cheer'))
 if(a.startsWith('gender')){
  gender=i;localStorage.axVoice=i;document.querySelectorAll('.voices').forEach(el=>el.outerHTML=controls())
  return document.querySelector('#lab')?speak(greet,lang):speak(lessons[0][2])
 }
 if(a.startsWith('pick')){
  if(answer!==null)return
  answer=i
  if(answer===drills[step][2]){
   progress[key()]=true
   localStorage.axPractice=JSON.stringify(progress)
  }
 }else{
  answer=null
  if(a.startsWith('lang')){language=i;localStorage.axLang=i;step=0}
  if(a.startsWith('lesson'))step=i
  if(a==='next')step=(step+1)%4
 }
 redraw()
 if(a==='next'||a.startsWith('lesson'))document.querySelector('#lab').scrollIntoView({block:'start'})
})
