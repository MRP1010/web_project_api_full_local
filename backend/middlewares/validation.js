const { celebrate, Joi } = require("celebrate");
const validator = require("validator");

const validateURL = (value, helpers) => {
  //COR 1.0
  if (validator.isURL(value, { require_protocol: true })) {
    return value;
  }
  return helpers.error("string.uri");
};

const validateUserSignUp = celebrate({
  body: Joi.object().keys({
    email: Joi.string().required().email().messages({
      "string.empty": "El campo 'email' no puede estar vacío",
      "string.email": "El formato del 'email' es inválido",
    }),
    password: Joi.string().required().min(8).messages({
      "string.empty": "El campo 'password' no puede estar vacío",
      "string.min": "La contraseña debe tener al menos 8 caracteres",
    }),
    name: Joi.string().min(2).max(30).default("Jacques Cousteau"),
    about: Joi.string().min(2).max(30).default("Explorador"),
    avatar: Joi.string()
      .custom(validateURL)
      .default(
        "https://practicum-content.s3.us-west-1.amazonaws.com/resources/moved_avatar_1604080790.jpg",
      ),
  }),
});

const validateUserSignIn = celebrate({
  body: Joi.object().keys({
    email: Joi.string().required().email(),
    password: Joi.string().required(),
  }),
});

const validateCardCreate = celebrate({
  body: Joi.object().keys({
    name: Joi.string().required().min(2).max(30).messages({
      "string.empty": "El nombre de la tarjeta es obligatorio",
    }),
    link: Joi.string().required().custom(validateURL).messages({
      "string.empty": "El enlace de la imagen es obligatorio",
      "any.custom": "El formato del enlace no es una URL válida",
    }),
  }),
});

const validateId = celebrate({
  params: Joi.object().keys({
    cardId: Joi.string().hex().length(24).messages({
      "string.hex": "El ID de la tarjeta debe ser hexadecimal",
      "string.length":
        "El ID de la tarjeta debe tener exactamente 24 caracteres",
    }),
    userId: Joi.string().hex().length(24).messages({
      "string.hex": "El ID de usuario debe ser hexadecimal",
      "string.length": "El ID de usuario debe tener exactamente 24 caracteres",
    }),
  }),
});

const validateProfileUpdate = celebrate({
  body: Joi.object().keys({
    name: Joi.string().required().min(2).max(30),
    about: Joi.string().required().min(2).max(30),
  }),
});

const validateAvatarUpdate = celebrate({
  body: Joi.object().keys({
    avatar: Joi.string().required().custom(validateURL),
  }),
});

module.exports = {
  validateUserSignUp,
  validateUserSignIn,
  validateCardCreate,
  validateId,
  validateProfileUpdate,
  validateAvatarUpdate,
};
