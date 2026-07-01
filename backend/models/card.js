const mongoose = require("mongoose");

const linkRegex = /^(https?:\/\/)(www\.)?[\w\-.~:/?%#[\]@!$&'()*+,;=]+#?$/;

const cardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "El nombre de la tarjeta es obligatorio"],
    minlength: [2, "El nombre de la tarjeta debe tener al menos 2 caracteres"],
    maxlength: [
      30,
      "El nombre de la tarjeta no puede exceder los 30 caracteres",
    ],
  },
  link: {
    type: String,
    required: [true, "El enlace a la imagen es obligatorio"],
    validate: {
      validator(v) {
        return linkRegex.test(v);
      },
      message: "El enlace a la imagen no es una URL válida.",
    },
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: [true, "El autor de la tarjeta es obligatorio"],
  },
  likes: {
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      },
    ],
    default: [], // Array vacío por defecto
  },
  createdAt: {
    type: Date,
    default: Date.now, // Asigna la fecha actual automáticamente
  },
});

module.exports = mongoose.model("card", cardSchema);
