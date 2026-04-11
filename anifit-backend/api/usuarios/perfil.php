<?php
// perfil.php - GET: obtener datos del usuario, POST: cambiar contraseña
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

$conn = getConnection();

// Obtener user_id (en un sistema real usarías JWT)
$user_id = intval($_GET['id'] ?? $_POST['id'] ?? 0);

if ($user_id <= 0) {
    jsonResponse("error", "Usuario no especificado o inválido");
}

// GET: obtener datos del perfil
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $conn->prepare("SELECT id, username, rol, creado_en FROM usuarios WHERE id = ?");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
        jsonResponse("error", "Usuario no encontrado");
    }

    $user = $result->fetch_assoc();
    jsonResponse("success", "Perfil obtenido", $user);
}

// POST: cambiar contraseña
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $password_actual = $_POST['password_actual'] ?? "";
    $password_nueva = $_POST['password_nueva'] ?? "";
    $password_confirmar = $_POST['password_confirmar'] ?? "";

    if (empty($password_actual) || empty($password_nueva) || empty($password_confirmar)) {
        jsonResponse("error", "Faltan datos requeridos");
    }

    if ($password_nueva !== $password_confirmar) {
        jsonResponse("error", "Las nuevas contraseñas no coinciden");
    }

    // Validar contraseña nueva (al menos 4 letras y 4 números)
    $letras = preg_match_all('/[a-zA-Z]/', $password_nueva);
    $numeros = preg_match_all('/\d/', $password_nueva);

    if ($letras < 4 || $numeros < 4) {
        jsonResponse("error", "La contraseña debe contener al menos 4 letras y 4 números");
    }

    // Obtener contraseña actual del usuario
    $stmt = $conn->prepare("SELECT password_hash FROM usuarios WHERE id = ?");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
        jsonResponse("error", "Usuario no encontrado");
    }

    $user = $result->fetch_assoc();

    // Verificar contraseña actual
    if (!password_verify($password_actual, $user['password_hash'])) {
        jsonResponse("error", "Contraseña actual incorrecta");
    }

    // Actualizar contraseña
    $password_hash_nueva = password_hash($password_nueva, PASSWORD_DEFAULT);
    $stmt = $conn->prepare("UPDATE usuarios SET password_hash = ? WHERE id = ?");
    $stmt->bind_param("si", $password_hash_nueva, $user_id);

    if ($stmt->execute()) {
        jsonResponse("success", "Contraseña actualizada correctamente");
    } else {
        jsonResponse("error", "Error al actualizar contraseña");
    }
}

$conn->close();
?>