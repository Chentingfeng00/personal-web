# 从《作品集2026（无电话版）.pdf》重新生成:
#   assets/pages/pageNN.webp   (1600x900 页面大图)
#   assets/thumbs/pageNN.webp  (480x270 缩略图)
#   assets/portfolio-web.pdf   (压缩版可下载 PDF, 栅格化 JPEG q85)
import io
import os
import pymupdf
from PIL import Image

root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
site = os.path.join(root, 'personal web', 'assets')
src = os.path.join(root, '作品集2026（无电话版）.pdf')

doc = pymupdf.open(src)
out = pymupdf.open()
print('pages:', doc.page_count)

for i, page in enumerate(doc, 1):
    # 2x 渲染 (页面宽约1440pt -> 2880px), 后续各尺寸由此缩小
    pix = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), alpha=False)
    im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)

    # 页面大图 1600 宽
    pw = 1600
    ph = round(pix.height * pw / pix.width)
    page_img = im.resize((pw, ph), Image.LANCZOS)
    page_img.save(os.path.join(site, 'pages', f'page{i:02d}.webp'), 'WEBP', quality=85, method=6)

    # 缩略图 480 宽
    tw = 480
    th = round(pix.height * tw / pix.width)
    im.resize((tw, th), Image.LANCZOS).save(
        os.path.join(site, 'thumbs', f'page{i:02d}.webp'), 'WEBP', quality=80, method=6)

    # 压缩版 PDF: 每页 1600 宽 JPEG q85
    bio = io.BytesIO()
    page_img.save(bio, 'JPEG', quality=85)
    pdfpage = out.new_page(width=page.rect.width, height=page.rect.height)
    pdfpage.insert_image(pdfpage.rect, stream=bio.getvalue())

    print(f'page{i:02d}: {pw}x{ph}')

out.save(os.path.join(site, 'portfolio-web.pdf'), garbage=4, deflate=True)
print('pdf saved:', os.path.getsize(os.path.join(site, 'portfolio-web.pdf')) // 1024, 'KB')
