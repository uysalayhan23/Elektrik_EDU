$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$m = Get-Content -LiteralPath (Join-Path $root 'V29_KONTROL.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$commit = '15df7063d04ec42a6069a7426e9a2af65c1aba30'
if ($m.commit -cne $commit -or $m.archiveUrl -cne ('https://github.com/uysalayhan23/Elektrik_EDU/archive/'+$commit+'.zip')) { throw 'Surum kimligi uyusmuyor.' }
$dest = Join-Path $root ('Elektrik_EDU-main-'+$commit.Substring(0,8))
function GitBlobSha([string]$path) {
    $data = [IO.File]::ReadAllBytes($path)
    $head = [Text.Encoding]::ASCII.GetBytes(('blob '+$data.Length)+[char]0)
    $all = New-Object byte[] ($head.Length+$data.Length)
    [Array]::Copy($head,0,$all,0,$head.Length)
    [Array]::Copy($data,0,$all,$head.Length,$data.Length)
    $sha = [Security.Cryptography.SHA1]::Create()
    try { return ([BitConverter]::ToString($sha.ComputeHash($all))).Replace('-','').ToLowerInvariant() } finally { $sha.Dispose() }
}
function CheckCode([string]$folder) {
    foreach ($r in $m.criticalGitBlobs.PSObject.Properties) {
        $p = Join-Path $folder $r.Name
        if (!(Test-Path -LiteralPath $p -PathType Leaf) -or (GitBlobSha $p) -cne $r.Value) { throw ('Git kaynak kimligi uyusmuyor: '+$r.Name) }
    }
}
function CheckImages([string]$folder,[bool]$original) {
    foreach ($r in $m.assets) {
        $name = [IO.Path]::GetFileName($r.path)
        if ($r.path -cne ('app/learning-index/recovered/assets/'+$name)) { throw 'Gorsel yolu gecersiz.' }
        $p = if ($original) { Join-Path $folder ('assets/'+$name) } else { Join-Path $folder $r.path }
        if (!(Test-Path -LiteralPath $p -PathType Leaf)) { throw ('Gorsel bulunamadi: '+$name) }
        if ((Get-Item -LiteralPath $p).Length -ne $r.bytes -or (Get-FileHash -LiteralPath $p -Algorithm SHA256).Hash.ToLowerInvariant() -cne $r.sha256) { throw ('Gorsel kimligi uyusmuyor: '+$name) }
    }
}
try {
    if (Test-Path -LiteralPath $dest) {
        CheckCode $dest
        CheckImages $dest $false
        Start-Process -FilePath (Join-Path $dest 'index.html')
        exit 0
    }
    CheckImages (Join-Path $root 'Orijinal_V20') $true
    $stage = Join-Path $root ('.edu29-stage-'+[Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $stage | Out-Null
    try {
        $zip = Join-Path $stage 'main-pinned.zip'
        Write-Host 'GitHub V29 sabit surumu indiriliyor. Ilk calistirmada internet gerekir.'
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        Invoke-WebRequest -UseBasicParsing -Uri $m.archiveUrl -OutFile $zip -TimeoutSec 120
        Add-Type -AssemblyName System.IO.Compression.FileSystem
        $archive = [IO.Compression.ZipFile]::OpenRead($zip)
        $prefix = 'Elektrik_EDU-'+$commit+'/'
        try {
            [long]$total = 0
            foreach ($entry in $archive.Entries) {
                $name = $entry.FullName.Replace('\','/')
                if (!$name.StartsWith($prefix,[StringComparison]::Ordinal) -or ($name -split '/') -contains '..' -or $name.Contains(':')) { throw 'Beklenmeyen ZIP yolu.' }
                $total += $entry.Length
                if ($total -gt 2147483648) { throw 'ZIP boyut siniri asildi.' }
            }
        } finally { $archive.Dispose() }
        $unpack = Join-Path $stage 'unpack'
        Expand-Archive -LiteralPath $zip -DestinationPath $unpack
        $app = Join-Path $unpack ('Elektrik_EDU-'+$commit)
        CheckCode $app
        $target = Join-Path $app 'app/learning-index/recovered/assets'
        New-Item -ItemType Directory -Path $target -Force | Out-Null
        foreach ($r in $m.assets) {
            $name = [IO.Path]::GetFileName($r.path)
            $from = Join-Path $root ('Orijinal_V20/assets/'+$name)
            $to = Join-Path $target $name
            if (Test-Path -LiteralPath $to) {
                if ((Get-FileHash -LiteralPath $to -Algorithm SHA256).Hash.ToLowerInvariant() -cne $r.sha256) { throw ('Depodaki farkli dosya korunuyor: '+$name) }
            } else { Copy-Item -LiteralPath $from -Destination $to }
        }
        CheckImages $app $false
        CheckCode $app
        if (Test-Path -LiteralPath $dest) { throw 'Hedef klasor zaten mevcut; uzerine yazilmadi.' }
        Move-Item -LiteralPath $app -Destination $dest
        Write-Host 'Kaynak ve 131 gorsel kimlikleri dogrulandi. Sonraki acilislar cevrimdisi.'
        Start-Process -FilePath (Join-Path $dest 'index.html')
    } finally { if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force } }
} catch { Write-Host ('V29 butunlesmesi tamamlanamadi: '+$_.Exception.Message) -ForegroundColor Red; Write-Host 'Orijinal 75 ders icin BASLAT_ORIJINAL.bat kullanilabilir. Mevcut dosyalar silinmedi.'; exit 1 }
