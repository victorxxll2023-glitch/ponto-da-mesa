import json
import os
from pathlib import Path
import shutil
from urllib.parse import urlparse

root = Path(__file__).resolve().parents[1]
api = os.environ.get('API_BASE_URL', '').strip().rstrip('/')
parsed = urlparse(api)
if parsed.scheme != 'https' or not parsed.netloc or parsed.username or parsed.password or parsed.query or parsed.fragment:
    raise SystemExit('Configure API_BASE_URL com o endereço HTTPS público do backend Java.')
destination = root / 'dist-pages'
shutil.copytree(root / 'src/main/resources/static', destination, dirs_exist_ok=True)
(destination / 'config.js').write_text('window.PONTO_API_BASE = ' + json.dumps(api) + ';\n', encoding='utf-8')
(destination / '.nojekyll').touch()
print('Frontend preparado para o GitHub Pages.')
