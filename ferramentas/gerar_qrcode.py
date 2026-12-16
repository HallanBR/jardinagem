#!/usr/bin/env python3
"""Gera o QR Code do cartão. Uso: python gerar_qrcode.py https://SEUUSUARIO.github.io/jardinagem/
Requer: pip install segno"""
import sys, segno
url = sys.argv[1]
q = segno.make(url, error= 'h')   # correção de erro alta: funciona mesmo com cartão sujo/arranhado
q.save('qrcode-cartao.png', scale=40, border=4, dark='#1f4d36')
q.save('qrcode-cartao.svg', scale=40, border=4, dark='#1f4d36')
print('Gerado para', url)
