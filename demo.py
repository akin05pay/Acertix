from pathlib import Path
import base64
js=next(Path('dist/assets').glob('*.js')).read_text().replace('/edu.svg','data:image/svg+xml;base64,'+base64.b64encode(Path('public/edu.svg').read_bytes()).decode())
css=next(Path('dist/assets').glob('*.css')).read_text()
Path('../AcertiX.html').write_text(Path('index.html').read_text().split('<script')[0]+'<style>'+css+'</style><script type="module">'+js+'</script></body></html>')
