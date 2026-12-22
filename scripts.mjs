import {lessons,drills} from './languages.js'
import {tracks,checks} from './catalog.js'
export const clips=lessons.flatMap(([,lang,greet,lines],i)=>[greet,...lines].map((text,j)=>[i,text]))
for(const track of tracks)for(const m of track[5]){
 const i=tracks.flatMap(t=>t[5]).indexOf(m)
 for(const text of [...m[5].split('|'),...checks[i].map(x=>(x?x+' ':'')+m[9])])clips.push([0,text])
}
for(const d of drills)for(const text of d[3])clips.push([0,text])
import {missions,answers} from './school.js'
for(const m of missions)clips.push([0,m[2]],[0,m[5]])
for(const a of answers)clips.push([0,a])
import {profiles} from './accents.js'
for(const [, ,pass,retry] of profiles)clips.push([0,pass],[0,retry])
