<?php
// register.php - Registro de usuarios para AniFit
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
$password = $_POST["password"] ?? ""; // No sanitizar password para evitar problemas con caracteres especiales

// Validaciones
if (empty($username) || empty($password)) {
    jsonResponse("error", "Faltan datos: username y password son requeridos");
}

if (strlen($username) < 3) {
    jsonResponse("error", "El username debe tener al menos 3 caracteres");
}

// Validar contraseña: al menos 4 letras y 4 números
$letras = preg_match_all('/[a-zA-Z]/', $password);
$numeros = preg_match_all('/\d/', $password);

if ($letras < 4 || $numeros < 4) {
    jsonResponse("error", "La contraseña debe contener al menos 4 letras y 4 números");
}

// Verificar si el usuario ya existe
$stmt = $conn->prepare("SELECT id FROM usuarios WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    jsonResponse("error", "El username ya está registrado");
}

// Hash de la contraseña
$password_hash = password_hash($password, PASSWORD_DEFAULT);

// Insertar nuevo usuario (rol por defecto 'user', creado_en ahora)
$stmt = $conn->prepare("INSERT INTO usuarios (username, password_hash, rol, creado_en) VALUES (?, ?, 'user', NOW())");
$stmt->bind_param("ss", $username, $password_hash);

if ($stmt->execute()) {
    jsonResponse("success", "Usuario registrado correctamente");
} else {
    jsonResponse("error", "Error al registrar usuario: " . $conn->error);
}

$stmt->close();
$conn->close();
?>
