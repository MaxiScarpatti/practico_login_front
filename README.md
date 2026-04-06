# 🎨 Frontend de Autenticación con Angular

Este proyecto es el frontend del sistema de login desarrollado con Angular.

La idea fue practicar cómo conectar un frontend moderno con una API real, manejar estados de autenticación y construir interfaces más cercanas a algo profesional.

---

## 🚀 Funcionalidades

- Login con JWT
- Persistencia de sesión ("Recordarme")
- Recuperar contraseña con OTP
- Reset de contraseña
- Validaciones en formularios
- Mensajes de error y estados de carga
- Navegación entre vistas

---

## 🧰 Tecnologías

- Angular (standalone components)
- TypeScript
- Reactive Forms
- Angular Router
- HttpClient
- CSS personalizado

---

## ⚙️ Instalación

### 1. Clonar repo
```bash
git clone <url-del-repo>
cd practico_login_front/login-frontend
```

### 2. Instalar dependencias
```bash
npm install
```

---

## ▶️ Ejecutar app
```bash
ng serve
```

Abrir en: `http://localhost:4200`

---

## 🔗 Conexión con backend

El frontend consume:
```
http://127.0.0.1:8000/api/
```

> ⚠️ **Importante:** el backend debe estar corriendo.

---

## 🔐 Flujo de autenticación

### Login

- Usuario ingresa username + password
- Se envía al backend
- Se recibe token JWT
- Se guarda en:
  - `localStorage` → si marca "Recordarme"
  - `sessionStorage` → si no

### Recuperar contraseña

1. Usuario ingresa email
2. Backend genera OTP
3. Usuario ingresa OTP + nueva contraseña
4. Se actualiza correctamente

---

## 🧠 Cosas que practiqué

- Manejo de formularios reactivos
- Validaciones en Angular
- Consumo de APIs REST
- Manejo de tokens JWT en frontend
- Interceptores HTTP
- Separación de lógica y UI

---

## 📁 Estructura
```
src/app/
 ├── login/
 ├── home/
 ├── forgot-password/
 ├── reset-password/
 ├── interceptors/
 ├── app.routes.ts
```

---

## 🔒 Seguridad

- Uso de JWT
- Interceptor para enviar token automáticamente
- Exclusión de endpoints públicos (login, register, reset)

---

## 💡 Mejoras futuras

- Manejo de expiración de token
- Refresh automático
- Protección de rutas (guards)
- Envío real de OTP por email
- Mejoras visuales (UI/UX)

---

## 📌 Autor

Proyecto académico — Tecnicatura en Desarrollo de Software  
Orientado a frontend y desarrollo web