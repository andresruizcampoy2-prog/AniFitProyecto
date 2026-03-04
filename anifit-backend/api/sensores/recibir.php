<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
  http_response_code(200);
  echo json_encode(["status"=>"ok","mensaje"=>"Preflight OK"]);
  exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  http_response_code(405);
  echo json_encode(["status"=>"error","mensaje"=>"Método no permitido. Usa POST."]);
  exit;
}

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if ($raw === "" || $raw === false) {
  http_response_code(400);
  echo json_encode(["status"=>"error","mensaje"=>"No se ha recibido body."]);
  exit;
}

if (json_last_error() !== JSON_ERROR_NONE) {
  http_response_code(400);
  echo json_encode([
    "status"=>"error",
    "mensaje"=>"JSON inválido: " . json_last_error_msg(),
    "raw"=>$raw
  ]);
  exit;
}

// ✅ añade timestamp para “tiempo real”
$data["_ts"] = time();

// ✅ guarda el último dato recibido en un archivo
$ultimoPath = __DIR__ . "/ultimo.json";
file_put_contents($ultimoPath, json_encode($data, JSON_UNESCAPED_UNICODE));

echo json_encode([
  "status" => "ok",
  "mensaje" => "Datos recibidos",
  "datos" => $data
], JSON_UNESCAPED_UNICODE);