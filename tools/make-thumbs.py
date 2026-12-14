# 추천 카드용 작은 썸네일: og/<id>.png(1200x630) 왼쪽 표지 카드만 잘라서 -> og/thumb/<id>.webp(176x228)
# 실행: python3 tools/make-thumbs.py  (og 이미지를 새로 만든 뒤 다시 실행)
import os, glob
from PIL import Image
root = os.path.join(os.path.dirname(__file__), '..', 'og')
os.makedirs(os.path.join(root, 'thumb'), exist_ok=True)
n = 0
for f in glob.glob(os.path.join(root, '*.png')):
    im = Image.open(f).convert('RGB').crop((50, 40, 480, 597)).resize((176, 228), Image.LANCZOS)
    im.save(os.path.join(root, 'thumb', os.path.basename(f)[:-4] + '.webp'), 'WEBP', quality=80, method=6)
    n += 1
print('thumbs', n)
