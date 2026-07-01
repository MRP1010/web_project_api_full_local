const mongoose = require("mongoose");
const validator = require("validator");

// Expresión regular para que cumpla con todos los formatos solicitados
const avatarRegex = /^(https?:\/\/)(www\.)?[\w\-.~:/?%#[\]@!$&'()*+,;=]+#?$/;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "El nombre es obligatorio"],
    minlength: [2, "El nombre debe tener al menos 2 caracteres"],
    maxlength: [30, "El nombre no puede exceder los 30 caracteres"],
    default: "Jacques Cousteau",
  },

  about: {
    type: String,
    required: [true, "La información de usuario es obligatoria"],
    minlength: [2, "La información debe tener al menos 2 caracteres"],
    maxlength: [30, "La información no puede exceder los 30 caracteres"],
    default: "Explorador",
  },

  avatar: {
    type: String,
    validate: {
      validator(v) {
        return !v || avatarRegex.test(v);
      },
      message: "El enlace al avatar no es una URL válida.",
    },
    default: "https://pictures.s3.yandex.net/resources/avatar_1604080799.jpg", // Enlace por defecto
  },

  email: {
    type: String,
    required: [true, "El correo electrónico es obligatorio"],
    unique: true,
    validate: {
      validator(v) {
        return validator.isEmail(v);
      },
      message: "El formato del correo electrónico no es válido.",
    },
  },

  password: {
    type: String,
    required: [true, "La contraseña es obligatoria"],
    select: false,
  },
});

module.exports = mongoose.model("user", userSchema);
