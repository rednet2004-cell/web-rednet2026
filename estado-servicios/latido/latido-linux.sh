#!/bin/sh
# Latido para equipos Linux detrás de VPN. Ejecutar cada minuto con cron:
#   * * * * * /opt/rednet/latido-linux.sh
ID="correo1"                     # id del equipo en estado.json
URL="https://www.rednetspa.cl/estado-servicios/api/latido.php?id=$ID"
TOKEN="PON-AQUI-EL-latido_token"
curl -fsS -m 10 -X POST -H "Authorization: Bearer $TOKEN" "$URL" >/dev/null
