# Gera o logo do Studio Cazza em SVG, tudo em caminho, e a página de prévia.
#   CAZZA  = as 5 primeiras letras do wordmark da Cazzabela (site/assets/logos.svg), recortadas, sem redesenho.
#   STUDIO = contornos da Owners XWide Bold (kit Adobe Fonts ngd2fww), baixados para %TEMP%; fonte nunca entra no projeto.
# Aprovado pelo Wilker em 20/11/2026: versão A (STUDIO centrado em cima), preto, branco e cinzas, sem símbolo.
# Uso: python _fonte/gerar.py      -> logo/*.svg + previa.html
#      node _fonte/png.mjs         -> logo/avatar-*.png (1080 px, para subir no Instagram)
import os, re, base64, tempfile, urllib.request
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.svgLib.path import parse_path

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)                       # studio-cazza/
LOGOS = os.path.join(RAIZ, '..', 'site', 'assets', 'logos.svg')

# Paleta do Studio Cazza (20/11/2026): preto, branco e tons de cinza
PALETA = [('Preto', '#111111'), ('Grafite', '#3D3D3D'), ('Cinza', '#8C8C8C'), ('Névoa', '#E4E4E4'), ('Branco', '#FFFFFF')]
PRETO, GRAFITE, CINZA, NEVOA, BRANCO = (h for _, h in PALETA)

# ---------- fontes ----------
CACHE = os.path.join(tempfile.gettempdir(), 'owners-ngd2fww')

def fonte(familia, peso):
    os.makedirs(CACHE, exist_ok=True)
    arq = os.path.join(CACHE, f'{familia}-{peso}.otf')
    if not os.path.exists(arq):
        css = urllib.request.urlopen('https://use.typekit.net/ngd2fww.css').read().decode()
        for bloco in re.findall(r'@font-face\s*{(.*?)}', css, re.S):
            if f'font-family:"{familia}"' in bloco and 'font-style:normal' in bloco and f'font-weight:{peso}' in bloco:
                url = re.search(r'url\("([^"]+)"\)\s*format\("opentype"\)', bloco).group(1)
                req = urllib.request.Request(url, headers={'Referer': 'https://cazzabela.vercel.app/', 'User-Agent': 'Mozilla/5.0'})
                open(arq, 'wb').write(urllib.request.urlopen(req).read())
                break
        else:
            raise SystemExit(f'fonte {familia} {peso} não está no kit')
    return TTFont(arq)

def kern(f, a, b):
    # ponytail: só PairPos da feature kern; basta para "STUDIO"
    gpos = f['GPOS'].table
    total = 0
    for fr in gpos.FeatureList.FeatureRecord:
        if fr.FeatureTag != 'kern':
            continue
        for li in fr.Feature.LookupListIndex:
            lk = gpos.LookupList.Lookup[li]
            for st in lk.SubTable:
                if lk.LookupType == 9:
                    st = st.ExtSubTable
                if getattr(st, 'LookupType', 2) != 2 or a not in st.Coverage.glyphs:
                    continue
                v = None
                if st.Format == 1:
                    for r in st.PairSet[st.Coverage.glyphs.index(a)].PairValueRecord:
                        if r.SecondGlyph == b:
                            v = r.Value1
                else:
                    c1 = st.ClassDef1.classDefs.get(a, 0)
                    c2 = st.ClassDef2.classDefs.get(b, 0)
                    v = st.Class1Record[c1].Class2Record[c2].Value1
                if v is not None:
                    total += getattr(v, 'XAdvance', 0) or 0
                    break
    return total

# ---------- formas (RecordingPen em coordenadas de tela, y para baixo) ----------
def transformar(rec, m):
    out = RecordingPen()
    rec.replay(TransformPen(out, m))
    return out

def mover(rec, dx, dy):
    return transformar(rec, (1, 0, 0, 1, dx, dy))

def escalar(rec, s):
    return transformar(rec, (s, 0, 0, s, 0, 0))

def caixa(*recs):
    bp = BoundsPen(None)
    for r in recs:
        r.replay(bp)
    return bp.bounds  # xmin, ymin, xmax, ymax

def d(rec):
    p = SVGPathPen(None, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
    rec.replay(p)
    return p.getCommands()

def texto(familia, peso, s, cap, track=0):
    """Texto com topo das maiúsculas em y=0 e tinta começando em x=0."""
    f = fonte(familia, peso)
    gs, cmap = f.getGlyphSet(), f.getBestCmap()
    k = cap / f['OS/2'].sCapHeight
    nomes = [cmap[ord(c)] for c in s]
    rec, x = RecordingPen(), 0
    for i, n in enumerate(nomes):
        gs[n].draw(TransformPen(rec, (k, 0, 0, -k, x, cap)))
        x += gs[n].width * k
        if i < len(nomes) - 1:
            x += kern(f, n, nomes[i + 1]) * k + track
    return mover(rec, -caixa(rec)[0], 0)

# ---------- CAZZA, recortado do wordmark ----------
def simbolo(nome):
    src = open(LOGOS, encoding='utf8').read()
    bloco = re.search(rf'<symbol id="{nome}".*?</symbol>', src, re.S).group(0)
    out = []
    for m in re.finditer(r'<path transform="matrix\(([^)]*)\)" d="([^"]*)"', bloco):
        rec = RecordingPen()
        parse_path(m.group(2), TransformPen(rec, tuple(float(v) for v in m.group(1).split(','))))
        out.append(rec)
    return out

WM = simbolo('wordmark')      # 0 C, 1 E, 2 L, 3 A, 4 A final, 5 Z, 6 Z, 7 Z (duplicado), 8 B, 9 A do meio, 10 bloco do A do meio
CAZZA = RecordingPen()
for i in (0, 3, 5, 6, 9, 10):
    CAZZA.value.extend(WM[i].value)
x0 = caixa(CAZZA)[0]
CAZZA = mover(CAZZA, -x0, -502.5)     # topo das letras retas em y=0; o C passa um pouco (compensação ótica do original)
H = 75.0                               # altura das maiúsculas do wordmark
W = caixa(CAZZA)[2]

def logo():
    """Versão A aprovada: STUDIO em XWide Bold (34% da altura do CAZZA, espaço 0,4), centrado em cima."""
    cap = H * 0.34
    st = texto('owners-xwide', 700, 'STUDIO', cap, cap * 0.4)
    return [(mover(st, (W - caixa(st)[2]) / 2, 0), 'studio'), (mover(CAZZA, 0, cap + H * 0.34), 'marca')]

# nome: (cores, fundo só na prévia, uso)
VARIACOES = {
    'preto':      ({'marca': PRETO, 'studio': PRETO}, BRANCO, 'Principal. Letras pretas, para fundo branco ou claro.'),
    'branco':     ({'marca': BRANCO, 'studio': BRANCO}, PRETO, 'Letras brancas, para fundo preto ou escuro.'),
    'duo-claro':  ({'marca': PRETO, 'studio': CINZA}, NEVOA, 'STUDIO em Cinza, CAZZA em Preto. Fundo claro.'),
    'duo-escuro': ({'marca': BRANCO, 'studio': CINZA}, GRAFITE, 'STUDIO em Cinza, CAZZA em Branco. Fundo escuro.'),
}
AVATARES = {
    'avatar-preto':  (PRETO, {'marca': BRANCO, 'studio': BRANCO}, 'Fundo Preto. Destaca no tema claro do Instagram; no escuro, o círculo some e ficam as letras.'),
    'avatar-branco': (BRANCO, {'marca': PRETO, 'studio': PRETO}, 'Fundo Branco, como o de hoje. Destaca no tema escuro; no claro, o círculo some.'),
    'avatar-grafite': (GRAFITE, {'marca': BRANCO, 'studio': BRANCO}, 'Fundo Grafite. O círculo aparece nos dois temas do Instagram.'),
}

def svg_logo(itens, cores, fundo=None):
    """Caixa justa na tinta; sem fundo = transparente."""
    x0, y0, x1, y1 = caixa(*[r for r, _ in itens])
    w, h = x1 - x0, y1 - y0
    bg = f'<rect x="{x0:.2f}" y="{y0:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fundo}"/>' if fundo else ''
    corpo = ''.join(f'<path fill="{cores[p]}" d="{d(r)}"/>' for r, p in itens)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.2f} {y0:.2f} {w:.2f} {h:.2f}">{bg}{corpo}</svg>'

def svg_avatar(itens, cores, fundo, lado=1080, raio=0.84):
    """Quadrado com fundo cheio (o Instagram recorta o círculo). Os cantos da tinta ficam em `raio` do raio."""
    x0, y0, x1, y1 = caixa(*[r for r, _ in itens])
    w, h = x1 - x0, y1 - y0
    s = raio * lado / (w * w + h * h) ** 0.5
    dx, dy = lado / 2 - (x0 + w / 2) * s, lado / 2 - (y0 + h / 2) * s
    corpo = ''.join(f'<path fill="{cores[p]}" d="{d(mover(escalar(r, s), dx, dy))}"/>' for r, p in itens)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {lado} {lado}">'
            f'<rect width="{lado}" height="{lado}" fill="{fundo}"/>{corpo}</svg>')

def gravar(nome, svg):
    open(os.path.join(RAIZ, 'logo', nome), 'w', encoding='utf8').write(svg)

def previa(variacoes, avatares):
    """previa.html: a página que o Wilker abre no iPhone (também publicada como Artifact)."""
    sem_xmlns = lambda s: s.replace('<svg xmlns="http://www.w3.org/2000/svg" ', '<svg aria-hidden="true" ')
    hoje = base64.b64encode(open(os.path.join(AQUI, 'avatar-hoje.png'), 'rb').read()).decode()
    hoje = f'<img src="data:image/png;base64,{hoje}" alt="">'
    paleta = ''.join(f'<li><span class="amostra" style="background:{h}"></span><b>{n}</b><span>{h}</span></li>' for n, h in PALETA)
    linhas = [('Hoje', hoje)] + [(('Novo, fundo ' + k.split('-')[1]), sem_xmlns(v)) for k, v in avatares.items()]
    ig = ''.join(f'<div class="linha"><span class="circ s86">{s}</span><span class="circ s32">{s}</span>'
                 f'<div class="nome"><b>{n}</b><span>studiocazza.design</span></div></div>' for n, s in linhas)
    var = ''.join(f'<figure><div class="quadro" style="background:{VARIACOES[k][1]}">{sem_xmlns(v)}</div>'
                  f'<figcaption><b>studio-cazza-{k}.svg</b> {VARIACOES[k][2]}</figcaption></figure>' for k, v in variacoes.items())
    av = ''.join(f'<figure><span class="circ">{sem_xmlns(v)}</span>'
                 f'<figcaption><b>{k}.svg e .png</b> {AVATARES[k][2]}</figcaption></figure>' for k, v in avatares.items())
    tpl = open(os.path.join(AQUI, 'previa.tpl.html'), encoding='utf8').read()
    for marca, html in (('<!--PALETA-->', paleta), ('<!--INSTAGRAM-->', ig), ('<!--VARIACOES-->', var), ('<!--AVATARES-->', av)):
        tpl = tpl.replace(marca, html)
    open(os.path.join(RAIZ, 'previa.html'), 'w', encoding='utf8').write(tpl)

if __name__ == '__main__':
    os.makedirs(os.path.join(RAIZ, 'logo'), exist_ok=True)
    itens = logo()
    variacoes = {k: svg_logo(itens, cores) for k, (cores, _, _) in VARIACOES.items()}
    avatares = {k: svg_avatar(itens, cores, fundo) for k, (fundo, cores, _) in AVATARES.items()}
    for k, v in variacoes.items():
        gravar(f'studio-cazza-{k}.svg', v)
    for k, v in avatares.items():
        gravar(f'{k}.svg', v)
    previa(variacoes, avatares)
    print('logo/:', len(variacoes) + len(avatares), 'SVGs; previa.html')
