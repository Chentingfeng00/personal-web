import asyncio, glob, os
import winrt.windows.media.ocr as ocr
import winrt.windows.graphics.imaging as imaging
import winrt.windows.storage as storage

DIR = r"E:\work\作品集\personal web\build\pages"
OUT = r"E:\work\作品集\personal web\build\ocr"
os.makedirs(OUT, exist_ok=True)

async def main():
    engine = ocr.OcrEngine.try_create_from_user_profile_languages()
    if engine is None:
        raise RuntimeError("no OCR engine")
    files = sorted(glob.glob(os.path.join(DIR, "*.png")))
    for f in files:
        sf = await storage.StorageFile.get_file_from_path_async(f)
        stream = await sf.open_async(storage.FileAccessMode.READ)
        decoder = await imaging.BitmapDecoder.create_async(stream)
        bmp = await decoder.get_software_bitmap_async()
        result = await engine.recognize_async(bmp)
        lines = [ln.text for ln in result.lines]
        out = os.path.join(OUT, os.path.basename(f).replace(".png", ".txt"))
        with open(out, "w", encoding="utf-8") as fh:
            fh.write("\n".join(lines))
        print(f"{os.path.basename(f)}: {len(lines)} lines")
        stream.close()

asyncio.run(main())
