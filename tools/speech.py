"""Rebuild neural speech. Run from repository root, with model and voices paths."""
import subprocess,os,json,sys
from pathlib import Path
from kokoro_onnx import Kokoro
k=Kokoro(sys.argv[1],sys.argv[2])
lines=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {clips} from './scripts.mjs';console.log(JSON.stringify(clips))"]))
Path('public/audio').mkdir(exist_ok=True,parents=True)
for i,(lang,text) in enumerate(lines):
 for v,voice in enumerate([['pf_dora','pm_alex'],['af_heart','am_michael'],['ef_dora','em_alex'],['if_sara','im_nicola']][lang]):
  path=f'public/audio/{i}-{v}.mp3'
  if os.path.exists(path) and "--replace" not in sys.argv:continue
  for a,b in [('§','parágrafo'),('art.','artigo'),('×','vezes'),('R$ 90','noventa reais'),('R$ 9','nove reais'),('R$ 81','oitenta e um reais'),('1.009','mil e nove'),('1.010','mil e dez'),('1.022','mil e vinte e dois'),('LXXIII','setenta e três'),('LXXII','setenta e dois'),('LXVIII','sessenta e oito'),('inciso II','inciso dois'),('3x','três vezes xis'),('0,9','zero vírgula nove')]:text=text.replace(a,b)
  samples,sr=k.create(text,voice=voice,lang=['pt-br','en-us','es','it'][lang],speed=.97)
  subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','64k',path],input=samples.astype('float32').tobytes(),check=True)
 print(i,flush=True)
