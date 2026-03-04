<?php
require_once "../../config/database.php";
require_once "../../core/response.php";
require_once "../../core/utils.php";

$conn = getConnection();

$usuario = sanitize($_POST["usuario"] ?? "");
$password = sanitize($_POST["password"] ?? "");

if ($usuario === "" || $password === "") {
    jsonResponse("error", "Faltan datos");
}

$sql = "SELECT * FROM usuarios WHERE usuario = '$usuario' AND password = '$password'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    jsonResponse("success", "Login correcto", ["usuario" => $usuario]);
} else {
    jsonResponse("error", "Credenciales incorrectas");
}