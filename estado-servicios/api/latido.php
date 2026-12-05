<?php
// Recibe el "latido" de equipos detrás de VPN. NO está activo hasta que se decida el método.
// Cada equipo hace: curl -fsS -X POST -H "Authorization: Bearer TOKEN" "https://.../api/latido.php?id=correo1"
// Requiere api/config.php con 'latido_token' => 'OTRO-TOKEN-LARGO'
header('Content-Type: application/json; charset=utf-8');
$cfg = is_file(__DIR__.'/config.php') ? require __DIR__.'/config.php' : [];
$auth = $_SERVER['HTTP_AUTHORIZATION'] ?? ($_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || empty($cfg['latido_token']) || !hash_equals('Bearer '.$cfg['latido_token'], $auth)) { http_response_code(401); exit('{"error":"no autorizado"}'); }
$id = $_GET['id'] ?? '';
if (!preg_match('/^[a-z0-9_-]{1,32}$/', $id)) { http_response_code(400); exit('{"error":"id inválido"}'); }
$f = dirname(__DIR__).'/latidos.json';
$fh = fopen($f, 'c+'); flock($fh, LOCK_EX);
$d = json_decode(stream_get_contents($fh), true) ?: [];
$d[$id] = date('c');
ftruncate($fh, 0); rewind($fh); fwrite($fh, json_encode($d)); flock($fh, LOCK_UN); fclose($fh);
echo '{"ok":true}';
