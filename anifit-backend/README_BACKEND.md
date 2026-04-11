# Backend AniFit

Este documento explica el funcionamiento del backend de AniFit, una aplicación web para monitoreo de mascotas mediante collares inteligentes.

## Estructura del Backend

El backend está desarrollado en PHP y se encuentra en la carpeta `anifit-backend/`. Se sirve desde `http://anifit.local` y utiliza una base de datos MySQL llamada `anifit`.

### Carpetas Principales
- `config/`: Configuraciones de base de datos (`config.php`, `database.php`).
- `core/`: Utilidades comunes (`response.php` para respuestas JSON, `utils.php` para sanitización).
- `api/`: Endpoints de la API.
  - `auth/`: Autenticación (registro y login).
  - `sensores/`: Manejo de datos de sensores (ubicación, temperatura, pulso).
  - `usuarios/`: Gestión de usuarios (futuro).

## Base de Datos

Tabla `usuarios`:
- `id` (INT, PRIMARY KEY, AUTO_INCREMENT)
- `username` (VARCHAR(255), UNIQUE)
- `password_hash` (VARCHAR(255))
- `rol` (VARCHAR(50), DEFAULT 'user')
- `creado_en` (DATETIME)

## Endpoints de Autenticación

### Registro de Usuario (`POST /api/auth/register.php`)
Registra un nuevo usuario en el sistema.

**Parámetros (POST):**
- `username`: Nombre de usuario (mínimo 3 caracteres).
- `password`: Contraseña (mínimo 4 letras y 4 números).

**Validaciones:**
- Username único y mínimo 3 caracteres.
- Contraseña con al menos 4 letras y 4 números.
- Contraseña se guarda hasheada con `password_hash()`.

**Respuesta JSON:**
- Éxito: `{"status": "success", "message": "Usuario registrado correctamente"}`
- Error: `{"status": "error", "message": "Descripción del error"}`

### Login de Usuario (`POST /api/auth/login.php`)
Verifica credenciales y devuelve información del usuario.

**Parámetros (POST):**
- `username`: Nombre de usuario.
- `password`: Contraseña.

**Validaciones:**
- Verificación con `password_verify()`.

**Respuesta JSON:**
- Éxito: `{"status": "success", "message": "Login correcto", "data": {"id": 1, "username": "user", "rol": "user"}}`
- Error: `{"status": "error", "message": "Credenciales incorrectas"}`

## Conexión con el Frontend React

El frontend (en `anifit-dashboard/`) debe hacer solicitudes HTTP a los endpoints del backend. Ejemplos:

### Registro desde React:
```javascript
const registerUser = async (username, password) => {
  const response = await fetch('http://anifit.local/api/auth/register.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ username, password })
  });
  const data = await response.json();
  if (data.status === 'success') {
    // Usuario registrado
  } else {
    // Mostrar error
  }
};
```

### Login desde React:
```javascript
const loginUser = async (username, password) => {
  const response = await fetch('http://anifit.local/api/auth/login.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ username, password })
  });
  const data = await response.json();
  if (data.status === 'success') {
    // Guardar token o datos en localStorage
    localStorage.setItem('user', JSON.stringify(data.data));
  } else {
    // Mostrar error
  }
};
```

## Configuración y Despliegue

1. **Base de Datos:** Asegúrate de que XAMPP esté corriendo y la DB `anifit` exista con la tabla `usuarios`.
2. **Virtual Host:** Configurado en Apache para `http://anifit.local` apuntando a `anifit-backend/`.
3. **CORS:** Headers incluidos para permitir solicitudes desde el frontend.

## Mejoras Sugeridas

- **Autenticación JWT:** Implementar tokens JWT para sesiones seguras en lugar de solo login básico.
- **Validación Avanzada:** Usar librerías como Respect/Validation para validaciones más robustas.
- **Logging:** Agregar logs de errores y actividades.
- **Rate Limiting:** Limitar intentos de login para prevenir ataques de fuerza bruta.
- **Estructura:** Considerar un framework como Slim o Laravel para mejor organización si el proyecto crece.

## Notas de Seguridad

- Contraseñas hasheadas con `password_hash()`.
- Sanitización de inputs.
- Uso de prepared statements para prevenir SQL injection.
- Headers CORS configurados, pero considera restringir origins en producción.