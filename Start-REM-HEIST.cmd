@echo off
setlocal
cd /d "%~dp0"
if exist "app\plugin\manifest.json" cd app
title REM HEIST - RemNote plugin
if not exist "plugin\manifest.json" (
  echo Extract the whole ZIP before opening the launcher.
  pause
  exit /b 1
)
echo REM HEIST - local RemNote plugin
echo Settings / Plugins / Build / Develop from localhost
echo Enter http://localhost:8091
echo Setup guide: http://localhost:8091/setup.html
echo Leave this window open while using RemNote.
echo.
set "RH_SETUP="
if not exist ".setup-shown" (
  set "RH_SETUP=--setup"
  echo 1 > ".setup-shown"
)
where node.exe >nul 2>&1
if not errorlevel 1 (
  node.exe serve.cjs %RH_SETUP%
  if errorlevel 1 pause
  exit /b
)
powershell.exe -NoProfile -Command ^
 "$ErrorActionPreference='Stop'; $root=Join-Path (Get-Location) 'plugin';" ^
 "$type=@{'.js'='application/javascript';'.json'='application/json';'.html'='text/html; charset=utf-8';'.css'='text/css';'.svg'='image/svg+xml';'.txt'='text/plain'};" ^
 "$listener=[System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback,8091);$listener.Start();Write-Host 'Running on localhost:8091. Close this window to stop.';" ^
 "if($env:RH_SETUP){try{Start-Process 'http://localhost:8091/setup.html'}catch{Write-Host 'Setup guide: http://localhost:8091/setup.html'}};$seen=@{};" ^
 "try{while($true){" ^
 "  $client=$listener.AcceptTcpClient();$client.ReceiveTimeout=1700;" ^
 "  try{" ^
 "    $stream=$client.GetStream();$reader=[IO.StreamReader]::new($stream);$first=$reader.ReadLine();if(!$first){continue};" ^
 "    while($reader.ReadLine()){};" ^
 "    $parts=$first.Split(' ');$verb=$parts[0];$file=$parts[1].Split('?')[0].TrimStart('/');if(!$file){$file='index.html'};" ^
 "    $status='404 Not Found';$mime='text/plain';$data=[byte[]]@();" ^
 "    if($verb -eq 'OPTIONS'){$status='204 No Content'}elseif(($verb -in 'GET','HEAD') -and ($file -match '^[a-zA-Z0-9_-]+[.][a-z]+$')){" ^
 "      $ext=[IO.Path]::GetExtension($file);$item=Join-Path $root $file;" ^
 "      if($type[$ext] -and [IO.File]::Exists($item)){$data=[IO.File]::ReadAllBytes($item);$status='200 OK';$mime=$type[$ext]}" ^
 "    };" ^
 "    if($verb -eq 'GET' -and $status -eq '200 OK' -and $file -match '^(index|progress|hideout)(-sandbox)?[.]js$' -and !$seen[$file]){$seen[$file]=1;Write-Host 'Requested' $file};" ^
 "    $nl=[Environment]::NewLine;$lines=@(('HTTP/1.1 '+$status),('Content-Type: '+$mime),('Content-Length: '+$data.Length),'Connection: close','Cache-Control: no-store','Access-Control-Allow-Origin: *','Access-Control-Allow-Private-Network: true','Access-Control-Allow-Methods: GET, HEAD, OPTIONS','Access-Control-Allow-Headers: sentry-trace, baggage, content-type','','');" ^
 "    $header=[Text.Encoding]::ASCII.GetBytes(($lines -join $nl));$stream.Write($header,0,$header.Length);if($verb -eq 'GET'){$stream.Write($data,0,$data.Length)}" ^
 "  }catch [System.IO.IOException]{}finally{$client.Close()}" ^
 "}}finally{$listener.Stop()}"
if errorlevel 1 (
  echo Could not start. If port 8091 is busy, close the other local plugin server and retry.
  pause
)
endlocal
