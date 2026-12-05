# Latido (preparado, NO activo)
Para equipos detrás de VPN que no se pueden "pingear" desde fuera. Cada equipo avisa cada minuto; si no llega en 2-3 minutos, se marca caído.
Pendiente de decidir método (latido vs Uptime Kuma dentro de la VPN). `api/latido.php` guarda la hora en `latidos.json`; falta el paso que cambia el estado a rojo según esa hora.
Equipos con `"vpn": true` en estado.json: correo1-3, rndvps1, dns1, vps2 (Windows).
