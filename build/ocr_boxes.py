import asyncio, sys, io
from PIL import Image
import winrt.windows.media.ocr as ocr
import winrt.windows.graphics.imaging as imaging
import winrt.windows.storage as storage

# render PIL image -> OCR with word boxes
def img_to_ocr_arg(path):
    return path

async def ocr_file(path):
    sf = await storage.StorageFile.get_file_from_path_async(path)
    stream = await sf.open_async(storage.FileAccessMode.READ)
    decoder = await imaging.BitmapDecoder.create_async(stream)
    bmp = await decoder.get_software_bitmap_async()
    engine = ocr.OcrEngine.try_create_from_user_profile_languages()
    res = await engine.recognize_async(bmp)
    return res

def dump(res, scale=1.0, label=''):
    print(f'--- {label} ---')
    for line in res.lines:
        words = []
        for w in line.words:
            r = w.bounding_rect
            words.append(f'[{w.text.strip()}@({r.x*scale:.0f},{r.y*scale:.0f} {r.width*scale:.0f}x{r.height*scale:.0f})]')
        print(' '.join(words)[:400])

async def main():
    targets = sys.argv[1:]
    for t in targets:
        res = await ocr_file(t)
        dump(res, label=t)

asyncio.run(main())
