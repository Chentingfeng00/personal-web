# 将 picture/shejishijian.png 转换为网站 CASE 3 封面 assets/case-cover-3.webp
from PIL import Image
import os

root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = Image.open(os.path.join(root, 'picture', 'shejishijian.png')).convert('RGB')
print('source size:', src.size)

dst = os.path.join(root, 'personal web', 'assets', 'case-cover-3.webp')
src.save(dst, 'WEBP', quality=88, method=6)
print('saved:', dst, os.path.getsize(dst) // 1024, 'KB')
