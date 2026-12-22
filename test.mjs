import {PGlite} from '@electric-sql/pglite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const db=new PGlite()
const sql=q=>db.exec(q)
await sql("create role authenticated; create role anon;create schema auth; create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql as $$ select current_setting('app.uid')::uuid $$; grant usage on schema auth to authenticated;")
await sql(readFileSync('supabase/migrations/202612220001_acertix.sql','utf8'))
const id=i=>"'00000000-0000-4000-8000-00000000000"+i+"'"
for(let i=0;i<9;i++)await sql('insert into auth.users values('+id(i)+'); insert into members values('+[id(i),i>6?1:i,id(i===7?2:1),id(3),id(4),"'teste'"]+')')
await sql('set role authenticated')
const login=i=>sql('set app.uid='+id(i))
await login(4)
await sql("insert into events(kind,detail) values('proposta','teste')")
const count=async n=>assert.equal((await db.query('select * from events')).rows.length,n)
const act=k=>sql("insert into events(kind,detail,parent) select '"+k+"','teste',id from events where kind='proposta'")
await login(7);await count(0)
await login(5);await count(0)
await login(1);await assert.rejects(act('aprovada'))
await login(3);await act('revisada')
await login(2);await act('aprovada')
await login(6);await count(3)
await assert.rejects(sql("insert into events(kind,detail) values('proposta','teste')"))
await assert.rejects(sql("update events set detail='x'"))
await assert.rejects(sql("update members set role=0"))
console.log('RLS OK')
import {tracks,checks} from './catalog.js'
tracks.flatMap(t=>t[5]).forEach((m,i)=>{
 const explanations=m[5].split('|')
 assert.equal(m[3].split('|').length,explanations.length)
 assert.ok(explanations.every(Boolean)&&explanations[m[4]])
 assert.equal(m[7].split('|').length,checks[i].length)
 assert.deepEqual(checks[i].map((v,j)=>v?-1:j).filter(x=>x>=0),[m[8]])
 assert.ok(m[9])
})
console.log('Catálogo OK')
import {clips} from './scripts.mjs'
import {drills,lessons} from './languages.js'
for (const [,lang,greeting,lines] of lessons) {
 assert.equal(lines.length,drills.length)
 assert.ok(lang && greeting)
}
for (const [,choices,index,feedback] of drills){
 assert.equal(choices.length,feedback.length)
 assert.ok(choices[index]&&feedback.every(Boolean))
}
clips.forEach(([lang,text],i)=>{
 assert.ok(lessons[lang]&&text)
 for (let j=0;j<2;j++)assert.ok(readFileSync('public/audio/'+i+'-'+j+'.mp3').length>1500)
})
console.log('Áudios OK',clips.length*2)
import region from './api/region.js'
import {profiles} from './accents.js'
for(const [country,code,expected] of [['BR','RJ','RJ'],['BR','XX',null],['US','PA',null],['BR',undefined,null]]){
 region({method:'GET',headers:{'x-vercel-ip-country':country,'x-vercel-ip-country-region':code}},{
  setHeader(k,v){assert.match(v,/no-store/)},
  status(n){assert.equal(n,200);return this},
  json(body){assert.deepEqual(body,{region:expected})}
 })
}
assert.equal(new Set(profiles.map(p=>p[0])).size,profiles.length)
for(const [, ,pass,retry] of profiles)assert.ok(pass&&retry&&pass!==retry)
console.log('Perfis OK')
