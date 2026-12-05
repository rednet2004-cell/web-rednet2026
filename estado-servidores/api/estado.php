<?php
// Guarda estado.json. Requiere api/config.php con: <?php return ['token'=>'UN-TOKEN-LARGO'];
// Subir esta carpeta a tu servidor con PHP; estado.json debe ser escribible por PHP.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
$cfgFile = __DIR__ . '/config.php';
if (!is_file($cfgFile)) { http_response_code(500); exit('{"error":"falta api/config.php"}'); }
$cfg = require $cfgFile;
$auth = $_SERVER['HTTP_AUTHORIZATION'] ?? ($_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !hash_equals('Bearer ' . $cfg['token'], $auth)) {
  http_response_code(401); exit('{"error":"no autorizado"}');
}
$d = json_decode(file_get_contents('php://input'), true);
$ok = is_array($d) && isset($d['equipos'], $d['racks']);
if ($ok) foreach ($d['equipos'] as $e) {
  if (!in_array($e['estado'] ?? '', ['ok','yellow','red'], true) || empty($e['id'])) { $ok = false; break; }
}
if (!$ok) { http_response_code(400); exit('{"error":"datos inválidos"}'); }
unset($d['demo']);
$d['actualizado'] = date('c');
$file = dirname(__DIR__) . '/estado.json';
$tmp = $file . '.tmp';
file_put_contents($tmp, json_encode($d, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
rename($tmp, $file);
// Historial simple de cambios (una línea JSON por guardado)
file_put_contents(dirname(__DIR__) . '/historial.log', json_encode(['t'=>$d['actualizado'],'ip'=>$_SERVER['REMOTE_ADDR'] ?? '','estados'=>array_column($d['equipos'],'estado','id')]) . "\n", FILE_APPEND | LOCK_EX);
echo '{"ok":true,"actualizado":"' . $d['actualizado'] . '"}';
