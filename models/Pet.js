const mongoose = require('mongoose');

// Definir el schema de mascota
const petSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    species: {
        type: String,
        required: true,
        trim: true,
    },
    mood: {
        type: String,
        required: true,
        enum: ['feliz', 'triste', 'enojado', 'asustado', 'tranquilo', 'energético'],
        default: 'feliz',
    },
    age: {
        type: Number,
        required: true,
        min: 0,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Crear y exportar el modelo
const Pet = mongoose.model('Pet', petSchema);

module.exports = Pet;
