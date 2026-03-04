<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
  http_response_code(200);
  echo json_encode(["status"=>"ok","mensaje"=>"Preflight OK"]);
  exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
  http_response_code(405);
  echo json_encode(["status"=>"error","mensaje"=>"Método no permitido. Usa GET."]);
  exit;
}

$ultimoPath = __DIR__ . "/ultimo.json";

if (!file_exists($ultimoPath)) {
  echo json_encode(["status"=>"ok","datos"=>null,"mensaje"=>"Aún no hay datos"]);
  exit;
}

$contenido = file_get_contents($ultimoPath);
$data = json_decode($contenido, true);

echo json_encode(["status"=>"ok","datos"=>$data], JSON_UNESCAPED_UNICODE);