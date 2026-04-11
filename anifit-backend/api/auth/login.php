<?php
// login.php - Login de usuarios para AniFit
require_once "../../config/database.php";
require_once "../../core/response.php";
require_once "../../core/utils.php";

// Headers CORS para permitir solicitudes desde el frontend
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Manejar preflight OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Solo aceptar POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse("error", "Método no permitido");
}

$conn = getConnection();

// Obtener datos del POST
$username = sanitize($_POST["username"] ?? "");
$password = $_POST["password"] ?? ""; // No sanitizar password

// Validaciones básicas
if (empty($username) || empty($password)) {
    jsonResponse("error", "Faltan datos: username y password son requeridos");
}

// Buscar usuario por username
$stmt = $conn->prepare("SELECT id, username, password_hash, rol FROM usuarios WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    jsonResponse("error", "Credenciales incorrectas");
}

$user = $result->fetch_assoc();

// Verificar contraseña
if (!password_verify($password, $user['password_hash'])) {
    jsonResponse("error", "Credenciales incorrectas");
}

// Login exitoso
jsonResponse("success", "Login correcto", [
    "id" => $user['id'],
    "username" => $user['username'],
    "rol" => $user['rol']
]);

$stmt->close();
$conn->close();
?>
