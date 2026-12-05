# Latido para equipos Windows detrás de VPN. Crear tarea programada cada 1 minuto:
#   schtasks /create /tn "RednetLatido" /sc minute /mo 1 /ru SYSTEM /tr "powershell -NoProfile -ExecutionPolicy Bypass -File C:\rednet\latido-windows.ps1"
$Id    = "vps2"                  # id del equipo en estado.json
$Token = "PON-AQUI-EL-latido_token"
$Url   = "https://www.rednetspa.cl/estado-servicios/api/latido.php?id=$Id"
try { Invoke-RestMethod -Method Post -Uri $Url -Headers @{Authorization="Bearer $Token"} -TimeoutSec 10 | Out-Null } catch {}
