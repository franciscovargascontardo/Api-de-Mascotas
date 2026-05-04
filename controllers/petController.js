const Pet = require('../models/Pet');

// Obtener todas las mascotas
exports.obtenerTodas = async (req, res) => {
    try {
        const pets = await Pet.find();
        res.json({
            cantidad: pets.length,
            mascotas: pets,
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al obtener las mascotas',
            detalles: error.message
        });
    }
};

// Obtener una mascota por ID
exports.obtenerPorId = async (req, res) => {
    try {
        const { id } = req.params;

        // Validar que el ID sea válido
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const pet = await Pet.findById(id);

        if (!pet) {
            return res.status(404).json({
                error: 'Mascota no encontrada'
            });
        }

        res.json(pet);
    } catch (error) {
        res.status(500).json({
            error: 'Error al obtener la mascota',
            detalles: error.message
        });
    }
};

// Crear una nueva mascota
exports.crear = async (req, res) => {
    try {
        // Validar que req.body exista
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'El cuerpo de la solicitud está vacío. Asegúrate de enviar JSON con Content-Type: application/json'
            });
        }

        const { name, species, mood, age } = req.body;

        // Validar que los datos requeridos estén presentes
        if (!name || !species || !age) {
            return res.status(400).json({
                error: 'Faltan datos requeridos: name, species, age'
            });
        }

        // Validar que la edad sea un número positivo
        if (isNaN(age) || age < 0) {
            return res.status(400).json({
                error: 'La edad debe ser un número positivo'
            });
        }

        const newPet = new Pet({
            name,
            species,
            mood: mood || 'feliz',
            age,
        });

        const pet = await newPet.save();

        res.status(201).json({
            mensaje: 'Mascota creada exitosamente',
            mascota: pet,
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al crear la mascota',
            detalles: error.message
        });
    }
};

// Actualizar una mascota
exports.actualizar = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, species, mood, age } = req.body;

        // Validar que el ID sea válido
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        // Construir objeto de actualización solo con campos proporcionados
        const actualizaciones = {};
        if (name !== undefined) actualizaciones.name = name;
        if (species !== undefined) actualizaciones.species = species;
        if (mood !== undefined) actualizaciones.mood = mood;
        if (age !== undefined) {
            if (isNaN(age) || age < 0) {
                return res.status(400).json({
                    error: 'La edad debe ser un número positivo'
                });
            }
            actualizaciones.age = age;
        }

        const pet = await Pet.findByIdAndUpdate(
            id,
            actualizaciones,
            { new: true, runValidators: true }
        );

        if (!pet) {
            return res.status(404).json({
                error: 'Mascota no encontrada'
            });
        }

        res.json({
            mensaje: 'Mascota actualizada exitosamente',
            mascota: pet,
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al actualizar la mascota',
            detalles: error.message
        });
    }
};

// Eliminar una mascota
exports.eliminar = async (req, res) => {
    try {
        const { id } = req.params;

        // Validar que el ID sea válido
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const pet = await Pet.findByIdAndDelete(id);

        if (!pet) {
            return res.status(404).json({
                error: 'Mascota no encontrada'
            });
        }

        res.json({
            mensaje: 'Mascota eliminada exitosamente',
            mascota: pet,
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al eliminar la mascota',
            detalles: error.message
        });
    }
};
