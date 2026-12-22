from pathlib import Path
import base64,json
js=next(Path('dist/assets').glob('*.js')).read_text().replace('/edu.svg','data:image/svg+xml;base64,'+base64.b64encode(Path('public/edu.svg').read_bytes()).decode())
audio={f.name:'data:audio/mpeg;base64,'+base64.b64encode(f.read_bytes()).decode() for f in Path('public/audio').glob('*.mp3')}
js='window.axAudio='+json.dumps(audio)+';'+js
css=next(Path('dist/assets').glob('*.css')).read_text()
Path('../AcertiX.html').write_text(Path('index.html').read_text().split('<script')[0]+'<style>'+css+'</style><script type="module">'+js+'</script></body></html>')
