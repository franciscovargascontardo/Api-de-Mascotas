# API de Mascotas - Documentación Completa

Una API REST construida con **Node.js**, **Express** y **MongoDB** para gestionar mascotas.

---

## ✨ Características

✅ **Crear mascotas** nuevas con información completa  
✅ **Listar todas las mascotas** registradas  
✅ **Buscar mascotas** por ID  
✅ **Actualizar información** de mascotas existentes  
✅ **Eliminar mascotas** de la base de datos  

---

## 🛠️ Requisitos Previos

- **Node.js** (v14 o superior)
- **npm** (normalmente viene con Node.js)
- **MongoDB** corriendo localmente en `mongodb://127.0.0.1:27017`

### Verificar si MongoDB está instalado:
```powershell
mongosh
# O si usas la versión antigua:
mongo
```

---

## 📦 Dependencias Instaladas

- **express**: Framework para crear el servidor HTTP
- **mongoose**: ODM para conectar y trabajar con MongoDB
- **nodemon**: Recarga automática del servidor durante el desarrollo

---

## 🚀 Cómo Ejecutar

### 1. Ir a la carpeta del proyecto
```powershell
cd "c:\Users\VIRRE_\Desktop\Generation\Api de Mascotas"
```

### 2. Iniciar el servidor
```powershell
npm start
```

Deberías ver algo como:
```
✅ Conectado a MongoDB
🚀 Servidor ejecutándose en http://localhost:3000
```

---

## 📚 Estructura del Proyecto

```
Api de Mascotas/
├── models/
│   └── Pet.js                    # Schema y modelo de mascota
├── controllers/
│   └── petController.js          # Lógica de negocio CRUD
├── routes/
│   └── petRoutes.js              # Definición de rutas
├── index.js                      # Archivo principal del servidor
├── package.json                  # Dependencias y configuración
└── EJEMPLOS_DE_PRUEBAS.rest      # Ejemplos HTTP para probar
```

---

## 🔌 Endpoints de la API

### 1. Obtener Ruta Principal
```http
GET http://localhost:3000/
```
**Respuesta:**
```json
{
  "mensaje": "¡Bienvenido a la API de Mascotas!",
  "version": "1.0.0",
  "endpoints": {
    "obtenerTodas": "GET /pets",
    "obtenerPorId": "GET /pets/:id",
    "crear": "POST /pets",
    "actualizar": "PUT /pets/:id",
    "eliminar": "DELETE /pets/:id"
  }
}
```

---

### 2. Obtener Todas las Mascotas
```http
GET http://localhost:3000/pets
```
**Respuesta:**
```json
{
  "cantidad": 2,
  "mascotas": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Max",
      "species": "Perro",
      "mood": "feliz",
      "age": 3,
      "createdAt": "2026-05-04T10:30:00.000Z"
    }
  ]
}
```

---

### 3. Crear una Nueva Mascota
```http
POST http://localhost:3000/pets
Content-Type: application/json

{
  "name": "Max",
  "species": "Perro",
  "mood": "feliz",
  "age": 3
}
```
**Respuesta (201 Created):**
```json
{
  "mensaje": "Mascota creada exitosamente",
  "mascota": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Max",
    "species": "Perro",
    "mood": "feliz",
    "age": 3,
    "createdAt": "2026-05-04T10:30:00.000Z"
  }
}
```

---

### 4. Obtener Mascota por ID
```http
GET http://localhost:3000/pets/507f1f77bcf86cd799439011
```
**Respuesta:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Max",
  "species": "Perro",
  "mood": "feliz",
  "age": 3,
  "createdAt": "2026-05-04T10:30:00.000Z"
}
```

---

### 5. Actualizar una Mascota
```http
PUT http://localhost:3000/pets/507f1f77bcf86cd799439011
Content-Type: application/json

{
  "mood": "triste",
  "age": 4
}
```
**Respuesta:**
```json
{
  "mensaje": "Mascota actualizada exitosamente",
  "mascota": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Max",
    "species": "Perro",
    "mood": "triste",
    "age": 4,
    "createdAt": "2026-05-04T10:30:00.000Z"
  }
}
```

---

### 6. Eliminar una Mascota
```http
DELETE http://localhost:3000/pets/507f1f77bcf86cd799439011
```
**Respuesta:**
```json
{
  "mensaje": "Mascota eliminada exitosamente",
  "mascota": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Max",
    "species": "Perro",
    "mood": "feliz",
    "age": 3,
    "createdAt": "2026-05-04T10:30:00.000Z"
  }
}
```

---

## 📋 Estados de Ánimo Disponibles

Las mascotas pueden tener los siguientes estados de ánimo:
- `feliz` ✨
- `triste` 😢
- `enojado` 😠
- `asustado` 😨
- `tranquilo` 😌
- `energético` ⚡

---

## 🐛 Manejo de Errores

### Error 400 - Datos Inválidos
```json
{
  "error": "Faltan datos requeridos: name, species, age"
}
```

### Error 404 - Mascota No Encontrada
```json
{
  "error": "Mascota no encontrada"
}
```

### Error 500 - Error del Servidor
```json
{
  "error": "Error al obtener las mascotas",
  "detalles": "..."
}
```

---

## 🧪 Herramientas Recomendadas para Probar

1. **Thunder Client** (extensión de VS Code) - La más fácil
2. **Postman** - La más popular
3. **Insomnia** - Interfaz moderna
4. **curl** - Línea de comandos

---

## 💡 Ejemplos de Uso

### Crear varias mascotas
```bash
curl -X POST http://localhost:3000/pets \
  -H "Content-Type: application/json" \
  -d '{"name":"Firulais","species":"Perro","mood":"feliz","age":5}'

curl -X POST http://localhost:3000/pets \
  -H "Content-Type: application/json" \
  -d '{"name":"Garfield","species":"Gato","mood":"tranquilo","age":4}'
```

### Obtener todas las mascotas
```bash
curl http://localhost:3000/pets
```

### Actualizar una mascota
```bash
curl -X PUT http://localhost:3000/pets/[ID] \
  -H "Content-Type: application/json" \
  -d '{"mood":"triste"}'
```

---

## 🔐 Validaciones Implementadas

✅ El **name** y **species** son obligatorios  
✅ La **edad** debe ser un número positivo  
✅ El **mood** debe estar en la lista de estados permitidos  
✅ Los IDs de MongoDB deben tener formato válido  
✅ Se valida que la mascota exista antes de actualizar/eliminar  

---

## 📝 Notas Importantes

- El servidor se ejecuta en el **puerto 3000**
- Usa **nodemon** para recarga automática (npm start)
- MongoDB debe estar corriendo en tu máquina local
- Los datos se almacenan en la base de datos `mascotasdb`

---

## 🎯 Próximos Pasos Opcionales

- Agregar validación de email (si quisieras permitir propietarios)
- Implementar autenticación con JWT
- Agregar más campos (foto, nombre del dueño, etc.)
- Crear un frontend HTML/React para consumir la API
- Desplegar a un servicio como Heroku o Vercel

---

¡Tu API está lista para usar! 🚀
