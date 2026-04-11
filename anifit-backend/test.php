<?php
// test.php - Endpoint de prueba para verificar la conexión y los datos
require_once "config/database.php";

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = getConnection();

// Verificar tabla usuarios
$usuarios = $conn->query("SELECT id, username FROM usuarios LIMIT 5");
$users_list = [];
while ($row = $usuarios->fetch_assoc()) {
    $users_list[] = $row;
}

// Verificar tabla collares
$collares = $conn->query("SELECT id, nombre, usuario_id, estado FROM collares LIMIT 5");
$collares_list = [];
while ($row = $collares->fetch_assoc()) {
    $collares_list[] = $row;
}

echo json_encode([
    "status" => "OK",
    "database" => "anifit",
    "usuarios" => $users_list,
    "collares" => $collares_list,
    "message" => "Todo está funcionando correctamente"
]);

$conn->close();
?>