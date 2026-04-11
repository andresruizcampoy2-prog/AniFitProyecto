<?php
// collares/lista.php - Obtener lista de collares del usuario autenticado
require_once "../../config/database.php";
require_once "../../core/response.php";
require_once "../../core/utils.php";

// Headers CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse("error", "Método no permitido");
}

$conn = getConnection();

// Obtener usuario_id del request (en un sistema real usarías JWT)
// Por ahora, aceptamos como parámetro para pruebas
$usuario_id = intval($_GET['usuario_id'] ?? 0);

if ($usuario_id <= 0) {
    jsonResponse("error", "Usuario no especificado o inválido");
}

// Traer collares del usuario
$stmt = $conn->prepare("SELECT id, nombre, mac_address, estado, bateria, temperatura, pulso, ubicacion_lat, ubicacion_lon, ultima_actualizacion FROM collares WHERE usuario_id = ? ORDER BY creado_en DESC");
$stmt->bind_param("i", $usuario_id);
$stmt->execute();
$result = $stmt->get_result();

$collares = [];
while ($row = $result->fetch_assoc()) {
    $collares[] = $row;
}

jsonResponse("success", "Collares obtenidos", ["collares" => $collares, "total" => count($collares)]);

$stmt->close();
$conn->close();
?>