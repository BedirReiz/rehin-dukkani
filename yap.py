"""Kaynaktan tek dosyalık sürümü üretir: python3 yap.py"""
import re
h=open('index.html',encoding='utf8').read();o=lambda f:open(f,encoding='utf8').read()
h=re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>\n','',h)
h=h.replace('<link rel="stylesheet" href="css/style.css">','<style>\n'+o('css/style.css')+'</style>')
h=re.sub(r'<script src="(js/\w+\.js)"></script>',lambda m:'<script>\n'+o(m[1]).replace('</script','<\\/script')+'</script>',h)
open('rehin-dukkani-tek-dosya.html','w',encoding='utf8').write(h)
