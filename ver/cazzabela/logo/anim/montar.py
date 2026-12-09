# Gera as composições da animação "Encaixe" a partir do vetor oficial (logo/*.svg). Nada é redesenhado.
# Uso: python montar.py  ->  story/ (1080x1920, empilhado) e wide/ (1920x1080, horizontal)
# Render: cd story && npx --yes hyperframes@0.9.69 render
import re, shutil
from pathlib import Path
AQUI = Path(__file__).parent
modelo = (AQUI / 'modelo.html').read_text(encoding='utf-8')
FORMATOS = {  # pasta: (W, H, arquivo do logo, largura do logo no quadro, escala do par no começo, entrada lateral em unidades do logo)
    'story': (1080, 1920, 'studio-cazza-empilhado-preto.svg', 820, 2.2, 420),
    'wide': (1920, 1080, 'studio-cazza-preto.svg', 1500, 3.2, 300),
}
DUR = 4.5
for nome, (w, h, arq, larg, zs, entra) in FORMATOS.items():
    svg = (AQUI / '..' / arq).read_text(encoding='utf-8')
    vb = re.search(r'viewBox="([^"]+)"', svg).group(1).split()
    paths = ''.join(re.findall(r'<path[^>]*/>', svg))
    html = (modelo.replace('__LOGO__', paths).replace('__VB__', ', '.join(vb)).replace('__W__', str(w)).replace('__H__', str(h))
            .replace('__LARG__', str(larg)).replace('__ZS__', str(zs)).replace('__ENTRA__', str(entra)).replace('__DUR__', str(DUR)))
    pasta = AQUI / nome; pasta.mkdir(exist_ok=True)
    (pasta / 'index.html').write_text(html, encoding='utf-8')
    shutil.copy(AQUI / 'hyperframes.json', pasta / 'hyperframes.json')
    print(nome, w, h, len(re.findall('<path', paths)), 'paths')
