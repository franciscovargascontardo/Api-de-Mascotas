const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// Middlewares para procesar JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Conectar a MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/mascotasdb')
    .then(() => {
        console.log('✅ Conectado a MongoDB');
    })
    .catch((error) => {
        console.error('❌ Error conectando a MongoDB:', error);
    });

// Ruta inicial (GET /)
app.get('/', (req, res) => {
    res.json({
        mensaje: '¡Bienvenido a la API de Mascotas!',
        version: '1.0.0',
        endpoints: {
            obtenerTodas: 'GET /pets',
            obtenerPorId: 'GET /pets/:id',
            crear: 'POST /pets',
            actualizar: 'PUT /pets/:id',
            eliminar: 'DELETE /pets/:id'
        }
    });
});

// Importar y usar las rutas
const petRoutes = require('./routes/petRoutes');
app.use('/pets', petRoutes);

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
