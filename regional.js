import {profiles} from './accents'
const find=code=>profiles.find(row=>row[0]===code)
let selected=find(localStorage.axRegion)
export const encouragement=ok=>selected?.[ok?2:3]||''
export function panel(){
 return '<details id="regional" '+(selected?'open':'')+'><summary>Expressões regionais • '+(selected?.[1]||'Desativadas')+'</summary><p>Escolha um jeito de incentivar em português. As pronúncias são experimentais e variam dentro de cada região.</p><div class="line"><select id="accent" aria-label="Perfil regional"><option value="">Padrão • sem gírias</option>'+profiles.map(([code,label])=>'<option value="'+code+'" '+(selected?.[0]===code?'selected':'')+'>'+label+' ('+code+')</option>').join('')+'</select><button data-sound="locate">Sugerir pelo IP</button></div><small>Ao clicar, a hospedagem poderá sugerir um perfil pelo estado aproximado da conexão. Só sua escolha fica salva neste navegador.</small><div id="suggestion" role="status"></div>'+(selected?'<div class="line"><button data-sound="cheer">▶ Acerto</button><button data-sound="again">▶ Revisão</button><button data-sound="stop">Parar áudio</button></div><p>“'+selected[2]+'” • “'+selected[3]+'”</p>':'')+'</details>'
}
export function choose(code){
 selected=find(code)
 if(selected)localStorage.axRegion=code
 else localStorage.removeItem('axRegion')
}
export async function suggest(){
 const output=document.querySelector('#suggestion')
 output.textContent='Consultando a disponibilidade…'
 try{
  if(location.protocol==='file:')throw Error()
  const response=await fetch('/api/region',{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(5000)})
  if(!response.ok)throw Error()
  const match=find((await response.json()).region)
  if(!match){output.textContent='Sem perfil correspondente. Escolha manualmente.';return}
  output.innerHTML='<button data-sound="accept" data-region="'+match[0]+'">Usar sugestão • '+match[1]+'</button>'
 }catch{output.textContent='Localização indisponível nesta versão. Escolha manualmente.'}
}
