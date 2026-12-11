$ErrorActionPreference = 'Stop'
$out = Join-Path $PSScriptRoot 'evidence'
$root = Join-Path $env:RUNNER_TEMP 'Elektrik EDU R28'
$result = [ordered]@{status='NOT_RUN';exitCode=$null;launch='BASLAT.bat';target='index.html';windows=@();observedAddress=$null;reason=$null}
try {
  $p = Start-Process -FilePath $env:ComSpec -ArgumentList @('/d','/c','BASLAT.bat') -WorkingDirectory $root -PassThru
  if (-not $p.WaitForExit(20000)) {throw 'BASLAT did not return in 20s'}
  $result.exitCode=$p.ExitCode
  if ($p.ExitCode -ne 0) { $result.status='FAIL';throw 'BASLAT returned nonzero' }
  Add-Type -AssemblyName UIAutomationClient,UIAutomationTypes
  $deadline=[DateTime]::UtcNow.AddSeconds(45)
  do {
    $procs=@(Get-Process -ErrorAction SilentlyContinue | Where-Object {$_.MainWindowTitle -like '*Elektrik EDU*' -and $_.MainWindowHandle -ne 0})
    $result.windows=@($procs | ForEach-Object {@{name=$_.ProcessName;title=$_.MainWindowTitle;pid=$_.Id}})
    foreach($proc in $procs){
      try{
        $win=[System.Windows.Automation.AutomationElement]::FromHandle($proc.MainWindowHandle)
        $cond=[System.Windows.Automation.PropertyCondition]::new([System.Windows.Automation.AutomationElement]::ControlTypeProperty,[System.Windows.Automation.ControlType]::Edit)
        $edits=$win.FindAll([System.Windows.Automation.TreeScope]::Descendants,$cond)
        foreach($ed in $edits){
          $pat=$null
          if($ed.TryGetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern,[ref]$pat)){
            $v=[uri]::UnescapeDataString([string]$pat.Current.Value)
            $normalized=$v.Replace('\','/');$expected=$root.Replace('\','/')+'/index.html'
            if($normalized.EndsWith($expected,[StringComparison]::OrdinalIgnoreCase)){
              $result.observedAddress=$v;$result.status='PASS';break
            }
          }
        }
      }catch{}
      if($result.status -eq 'PASS'){break}
    }
    if($result.status -eq 'PASS'){break}
    Start-Sleep -Seconds 1
  }while([DateTime]::UtcNow -lt $deadline)
  if($result.status -ne 'PASS'){$result.reason='Shell returned zero but exact browser address was not independently observable; no native launch PASS claimed.'}
}catch{$result.reason=$_.Exception.Message}
$result | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $out 'shell.json') -Encoding utf8
Write-Output ('EDU_R28_SHELL_RESULT '+($result|ConvertTo-Json -Depth 6 -Compress))
