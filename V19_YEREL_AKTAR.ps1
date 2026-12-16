$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$zip = Join-Path $root 'Elektrik_EDU_V19_Unite4_5_3.zip'
$target = Join-Path $root 'app\v19-local'
function Confirm-V19([string]$dir) {
  $dir = (Get-Item -LiteralPath $dir).FullName
  $files = @(Get-ChildItem -LiteralPath $dir -Recurse -File -Force)
  if ($files.Count -ne 180 -or !(Test-Path -LiteralPath (Join-Path $dir 'index.html') -PathType Leaf)) { throw 'V19 dosya sayisi veya giris dosyasi uyusmuyor.' }
  $map = @{}
  foreach ($f in $files) {
    $rel = $f.FullName.Substring($dir.Length + 1).Replace('\','/')
    $map[$rel] = (Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
  }
  [string[]]$names = @($map.Keys)
  [Array]::Sort($names, [StringComparer]::Ordinal)
  $sb = New-Object System.Text.StringBuilder
  foreach ($n in $names) { [void]$sb.Append($n).Append([char]9).Append($map[$n]).Append([char]10) }
  $sha = [Security.Cryptography.SHA256]::Create()
  try { $hash = [BitConverter]::ToString($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($sb.ToString()))).Replace('-','').ToLowerInvariant() } finally { $sha.Dispose() }
  if ($hash -ne 'b6d5a2b1fe52fef39c722098ef3871f2247c9c6fb388da041d3681899ab8bd3d') { throw 'V19 dosya agaci SHA256 uyusmuyor. Mevcut dosyalar degistirilmedi.' }
}
if (Test-Path -LiteralPath $target) {
  Confirm-V19 $target
  Start-Process -FilePath (Join-Path $target 'index.html')
  exit 0
}
if (!(Test-Path -LiteralPath $zip -PathType Leaf)) { throw 'V19 ZIP dosyasini repo ana klasorune koyun.' }
if ((Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash.ToLowerInvariant() -ne '17647e64318b95aa094e79d1bda788f2c97fff13dd242f659b8bf043e7810322') { throw 'V19 ZIP SHA256 uyusmuyor. Hicbir dosya degistirilmedi.' }
$tmp = Join-Path $root ('app\v19-local-stage-' + [Guid]::NewGuid().ToString('N'))
try {
  Expand-Archive -LiteralPath $zip -DestinationPath $tmp
  Confirm-V19 $tmp
  if (Test-Path -LiteralPath $target) { throw 'Hedef zaten var; mevcut kazanimi ezmemek icin aktarim durduruldu.' }
  Move-Item -LiteralPath $tmp -Destination $target
  Start-Process -FilePath (Join-Path $target 'index.html')
} finally {
  if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp -Recurse -Force }
}
