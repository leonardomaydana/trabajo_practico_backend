# 📦 CLI de Gestión de Usuarios (Node.js + MySQL)

## 📌 Descripción

Aplicación de línea de comandos (CLI) desarrollada en Node.js que permite gestionar usuarios mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar) utilizando una base de datos MySQL.

---

## ⚙️ Requisitos

- Node.js instalado
- XAMPP o MySQL en ejecución
- Visual Studio Code (recomendado)

---

## 🗄️ Base de datos

Ejecutar las siguientes consultas en phpMyAdmin:

```sql
CREATE DATABASE trabajo_practico_backend;

USE trabajo_practico_backend;

CREATE TABLE users (
  id VARCHAR(255) PRIMARY KEY,
  username VARCHAR(255),
  email VARCHAR(255),
  password VARCHAR(255)
);
```

## 📁 Estructura del proyecto
├── config.js
├── index.js
├── controllers/
│   └── userController.js
├── package.json
└── README.md

## 📥 Instalación
Clonar o descargar el proyecto
Abrir la carpeta en VS Code
Instalar dependencias:

npm install mysql2

## 🔌 Configuración 
En el archivo config.js configurar la conexión a MySQL:

import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "trabajo_practico_backend"
});

## ▶️ Uso
Ejecutar comandos desde la terminal:

node index.js <operacion> [parametros]

## 🧩 Comandos disponibles

🔹 Obtener todos los usuarios
node index.js get
🔹 Crear usuario
node index.js add <username> <email> <password>

## 📌 Validaciones:

Todos los campos son obligatorios
El email debe terminar en @gmail.com
🔹 Actualizar usuario
node index.js update <username> <email> <password> <id>
🔹 Eliminar usuario
node index.js delete <id>

## ⚠️ Manejo de errores

Validación de datos obligatorios
Validación de formato de email
Mensajes si el usuario no existe
Control de errores con try/catch

## 🧠 Detalles técnicos

Uso de async/await
Base de datos MySQL con mysql2/promise
Generación de ID con crypto.randomUUID()
Proyecto modularizado (separación en controladores)

## 🚀 Estado del proyecto

✔ CRUD funcional
✔ Validaciones implementadas
✔ Conexión a base de datos operativa
✔ Estructura modular