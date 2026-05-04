const express = require('express');
const router = express.Router();
const petController = require('../controllers/petController');

// Definir las rutas y asociarlas a los controladores

// GET /pets - Obtener todas las mascotas
router.get('/', petController.obtenerTodas);

// POST /pets - Crear una nueva mascota
router.post('/', petController.crear);

// GET /pets/:id - Obtener una mascota por ID
router.get('/:id', petController.obtenerPorId);

// PUT /pets/:id - Actualizar una mascota
router.put('/:id', petController.actualizar);

// DELETE /pets/:id - Eliminar una mascota
router.delete('/:id', petController.eliminar);

module.exports = router;
