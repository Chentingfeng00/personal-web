[CmdletBinding()]
param(
    [string]$Dir = "E:\work\作品集\personal web\build\pages",
    [string]$OutDir = "E:\work\作品集\personal web\build\ocr"
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Media.Ocr.OcrEngine,Windows.Foundation,ContentType=WindowsRuntime]
[void][Windows.Graphics.Imaging.BitmapDecoder,Windows.Foundation,ContentType=WindowsRuntime]
[void][Windows.Storage.StorageFile,Windows.Foundation,ContentType=WindowsRuntime]
[void][Windows.Storage.Streams.IRandomAccessStream,Windows.Foundation,ContentType=WindowsRuntime]

$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and
    $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Await($WinRtTask, $ResultType) {
    $asTask = $asTaskGeneric.MakeGenericMethod($ResultType)
    $netTask = $asTask.Invoke($null, @($WinRtTask))
    $netTask.Wait(-1) | Out-Null
    $netTask.Result
}

$lang = [Windows.Media.Ocr.OcrEngine]::AvailableRecognizerLanguages | Where-Object { $_.LanguageTag -like 'zh-Hans*' } | Select-Object -First 1
if (-not $lang) { $lang = [Windows.Media.Ocr.OcrEngine]::AvailableRecognizerLanguages | Select-Object -First 1 }
$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage($lang)
if (-not $engine) { throw "no OCR engine for $($lang.LanguageTag)" }

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
# OCR the middle crop of a page for a quick smoke test when -TestOnly is set
$files = Get-ChildItem -Path $Dir -Filter '*.png' | Sort-Object Name
foreach ($f in $files) {
    $outFile = Join-Path $OutDir ($f.BaseName + '.txt')
    $file = Await([Windows.Storage.StorageFile]::GetFileFromPathAsync($f.FullName), [Windows.Storage.StorageFile])
    $stream = Await($file.OpenAsync([Windows.Storage.FileAccessMode]::Read), [Windows.Storage.Streams.IRandomAccessStream])
    $decoder = Await([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream), [Windows.Graphics.Imaging.BitmapDecoder])
    $bmp = Await($decoder.GetSoftwareBitmapAsync(), [Windows.Graphics.Imaging.SoftwareBitmap])
    $result = Await($engine.RecognizeAsync($bmp), [Windows.Media.Ocr.OcrResult])
    $lines = ($result.Lines | ForEach-Object { $_.Text }) -join "`n"
    [System.IO.File]::WriteAllText($outFile, $lines, [System.Text.Encoding]::UTF8)
    Write-Host "OCR $($f.Name) -> $($result.Lines.Count) lines"
    $stream.Dispose()
}
Write-Host 'ALL DONE'
