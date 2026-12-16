#!/usr/bin/env python3
"""Adiciona fotos novas ao portfólio.

Uso:   python ferramentas/adicionar_fotos.py CAMINHO_DA_PASTA_COM_FOTOS [categoria]
       categoria: jardins (padrão) ou manutencao
Requer: pip install pillow
O script reduz as fotos, copia para site/fotos e acrescenta em fotos.json.
Depois é só editar os títulos no fotos.json, fazer commit e push.
"""
import sys, os, json, re
from PIL import Image, ImageOps

raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pasta = sys.argv[1]; cat = sys.argv[2] if len(sys.argv) > 2 else 'jardins'
jpath = os.path.join(raiz, 'fotos.json'); dest = os.path.join(raiz, 'fotos')
lista = json.load(open(jpath, encoding='utf-8'))
usados = {x['arquivo'] for x in lista}
for f in sorted(os.listdir(pasta)):
    if not f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')): continue
    base = re.sub(r'[^a-z0-9]+', '-', os.path.splitext(f)[0].lower()).strip('-')
    nome = base + '.jpg'; n = 2
    while nome in usados: nome = f'{base}-{n}.jpg'; n += 1
    im = ImageOps.exif_transpose(Image.open(os.path.join(pasta, f))).convert('RGB')
    im.thumbnail((1600, 1600))
    im.save(os.path.join(dest, nome), quality=80, optimize=True, progressive=True)
    lista.append({'arquivo': nome, 'largura': im.size[0], 'altura': im.size[1], 'titulo': 'Novo trabalho (edite o título)', 'categoria': cat})
    usados.add(nome); print('adicionada', nome)
json.dump(lista, open(jpath, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
