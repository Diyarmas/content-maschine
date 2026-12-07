"""Entfernt die doppelte Cover-Seite p001 aus einem Fixed-Layout-EPUB und setzt die page-spread-Eigenschaften neu.
usage: python3 epub_fix_titel.py in.epub out.epub"""
import sys, zipfile, re
src, dst = sys.argv[1], sys.argv[2]
zin = zipfile.ZipFile(src)
names = zin.namelist()
files = {n: zin.read(n) for n in names}
opf_name = [n for n in names if n.endswith('.opf')][0]
opf = files[opf_name].decode()
# p001-Item finden
m = re.search(r'<item [^>]*href="(p0*1\.xhtml)"[^>]*/>', opf)
item = m.group(0); href = m.group(1); iid = re.search(r'id="([^"]+)"', item).group(1)
img_item = re.search(r'<item [^>]*href="img/(p0*1\.jpg)"[^>]*/>', opf)
opf = opf.replace(item, '')
if img_item: opf = opf.replace(img_item.group(0), '')
opf = re.sub(r'<itemref idref="%s"[^>]*/>' % re.escape(iid), '', opf)
# spreads neu: nach dem Cover beginnt rechts, dann abwechselnd
k = [0]
def rs(mm):
    k[0] += 1
    side = 'right' if k[0] % 2 == 1 else 'left'
    return re.sub(r'page-spread-(left|right)', 'page-spread-' + side, mm.group(0))
opf = re.sub(r'<itemref idref="(?!cover)[^"]*"[^>]*page-spread-[^>]*/>', rs, opf)
files[opf_name] = opf.encode()
d = opf_name.rsplit('/', 1)[0] + '/'
drop = {d + href}
if img_item: drop.add(d + 'img/' + img_item.group(1))
for n in names:
    if n.endswith('nav.xhtml') or n.endswith('.ncx'):
        t = files[n].decode()
        nxt = re.sub(r'0*1\.xhtml$', lambda m: m.group(0).replace('1.xhtml', '2.xhtml'), href)
        t2 = t.replace('href="%s"' % href, 'href="%s"' % nxt)
        files[n] = t2.encode()
        if href in t2: print('WARN: Verweis auf', href, 'in', n)
zout = zipfile.ZipFile(dst, 'w')
zout.writestr(zipfile.ZipInfo('mimetype'), files['mimetype'], compress_type=zipfile.ZIP_STORED)
for n in names:
    if n == 'mimetype' or n in drop: continue
    zout.writestr(n, files[n], compress_type=zipfile.ZIP_DEFLATED)
zout.close()
print(dst, 'entfernt:', sorted(drop))
