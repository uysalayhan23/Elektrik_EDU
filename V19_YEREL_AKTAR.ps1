$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$zip = Join-Path $root 'Elektrik_EDU_V19_Unite4_5_3.zip'
$target = Join-Path $root 'app\v19-local'
if (!(Test-Path -LiteralPath $zip -PathType Leaf)) { throw 'V19 ZIP dosyasini repo ana klasorune koyun.' }
if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash.ToLowerInvariant() -ne '17647e64318b95aa094e79d1bda788f2c97fff13dd242f659b8bf043e7810322') { throw 'V19 ZIP SHA256 uyusmuyor. Hicbir dosya degistirilmedi.' }
if (Test-Path -LiteralPath $target) { throw 'app/v19-local zaten var. Mevcut kazanimi ezmemek icin aktarim durduruldu.' }
$tmp = Join-Path $root ('app\v19-local-stage-' + [Guid]::NewGuid().ToString('N'))
try {
  Expand-Archive -LiteralPath $zip -DestinationPath $tmp
  $files = @(Get-ChildItem -LiteralPath $tmp -Recurse -File)
  if ($files.Count -ne 180 -or !(Test-Path -LiteralPath (Join-Path $tmp 'index.html'))) { throw 'V19 dosya sayisi veya giris dosyasi uyusmuyor.' }
  Move-Item -LiteralPath $tmp -Destination $target
  Start-Process -FilePath (Join-Path $target 'index.html')
} finally {
  if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp -Recurse -Force }
}
