"""Fabrique les pages du site à partir de public/a/fiches.js.
Besoin de : node, poppler-utils, imagemagick, playwright et Chrome.
Usage : python3 outils/build.py   (ajouter --img pour refaire les images des fiches)"""
import json,re,subprocess,shutil,os,html,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=R+'/public';B=O
SITE='https://fildubac.vercel.app'   # adresse du site
CHROME=os.environ.get('CHROME','/usr/bin/google-chrome')
F=json.loads(subprocess.check_output(['node','-e',"global.window={};require('%s/a/fiches.js');console.log(JSON.stringify(window.FICHES))"%B]))
svg=open(R+'/outils/icones.svg').read().strip()
def page(t,d,slug,pre=False):
    a='a/' if pre else '/a/';e=html.escape
    og='' if pre else f'<meta property="og:title" content="{e(t)}"><meta property="og:description" content="{e(d)}"><meta property="og:type" content="website">'+(f'<meta property="og:url" content="{SITE}/{slug}"><meta property="og:image" content="{SITE}/a/partage-{slug or "accueil"}.jpg"><meta name="twitter:card" content="summary_large_image">' if SITE else '')
    cs='<meta name="claude:search" content="Bibliothèque de fiches de révision gratuites de la chaîne Le Fil du Bac. L\'élève cherche un mot, filtre par classe, ouvre une fiche, écrit son prénom et la lit. Chaque fiche a sa page avec un petit test. Fond bleu, baobabs et soleil jaune. Page de ressources, catalogue de fiches.">' if pre else ''
    return f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8">
<title>{e(t)}</title>
{cs}<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="{e(d)}">{og}
<link rel="icon" href="{a}logo.png"><link rel="stylesheet" href="{a}style.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap">
</head><body>
<main id="app"></main>
{svg}
<script>{"window.APERCU=true" if pre else "window.SLUG="+json.dumps(slug)}</script>
<script src="{a}fiches.js"></script>
<script src="{a}app.js"></script>
</body></html>
'''
def w(p,s):os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w').write(s)
for f in F:
    s=f['slug']
    if not os.path.exists(f'{B}/a/{s}-2.png') or '--img' in sys.argv:
        subprocess.run(['pdftoppm','-r','150','-png',f'{B}/a/{s}.pdf','/tmp/pg'],stderr=subprocess.DEVNULL)
        for i in(1,2):subprocess.run(['convert',f'/tmp/pg-{i}.png','-colors','128',f'PNG8:{B}/a/{s}-{i}.png'])
D='Le Fil du Bac : des fiches de révision gratuites, en français simple, pour la terminale et la 3e.'
w(O+'/index.html',page('Fiches gratuites du Fil du Bac',D,''))
for f in F:w(f"{O}/{f['slug']}/index.html",page(f['titre'],f['carte']+' Fiche gratuite, 2 pages.',f['slug']))
w(O+'/404.html',page('Fiches gratuites du Fil du Bac',D,''))
def partage():
    from playwright.sync_api import sync_playwright as P
    with P() as p:
        g=p.chromium.launch(executable_path=CHROME,args=['--allow-file-access-from-files']).new_page(viewport={'width':1200,'height':630})
        for t,s in [('Toutes les fiches gratuites du Fil du Bac','accueil')]+[(f['titre'],f['slug']) for f in F]:
            g.goto('file://'+R+'/outils/partage.html');g.evaluate('([t,s])=>montre(t,s)',[t,s]);g.wait_for_timeout(250);g.screenshot(path=f'{O}/a/partage-{s}.jpg',type='jpeg',quality=86)
partage()
print(len(F),'fiches')
