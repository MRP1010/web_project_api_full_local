const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

// GET /users — Devuelve todos los usuarios
const getUsers = (req, res) => {
  User.find({})
    .then((users) => res.status(200).send(users))
    .catch((err) => {
      res.status(500).send({
        message: "Error interno del servidor al obtener usuarios",
        error: err.message,
      });
    });
};

// GET /users/:userId — devuelve un usuario por _id
const getUserById = (req, res) => {
  const { userId } = req.params;

  User.findById(userId)
    .orFail(() => {
      const error = new Error("Usuario no encontrado");
      error.name = "DocumentNotFoundError";
      throw error;
    })
    .then((user) => res.status(200).send(user))
    .catch((err) => {
      if (err.name === "DocumentNotFoundError") {
        return res.status(404).send({ message: err.message });
      }
      if (err.name === "CastError") {
        return res
          .status(400)
          .send({ message: "Se pasaron datos inválidos (ID inválido)" });
      }
      return res.status(500).send({
        message: "Error predeterminado del servidor",
        error: err.message,
      });
    });
};

// GET /users/me
const getCurrentUser = (req, res, next) => {
  // <-- Añadimos 'next'
  const userId = req.user._id;

  User.findById(userId)
    .orFail(() => {
      const error = new Error("Usuario no encontrado");
      error.statusCode = 404;
      throw error;
    })
    .then((user) => {
      // Envolvemos al usuario dentro de la propiedad 'data' para cumplir con lo que espera tu React (App.jsx)
      res.status(200).send(user);
    })
    .catch((err) => {
      if (err.name === "CastError") {
        err.statusCode = 400;
        err.message = "ID de usuario inválido";
      }
      next(err); // Lo mandamos al manejador centralizado de errores
    });
};

// Registro / Signup
const createUser = (req, res) => {
  const { name, about, avatar, email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({
      message: "El correo electrónico y la contraseña son obligatorios.",
    });
  }

  bcrypt
    .hash(password, 10)
    .then((hashedPassword) => {
      return User.create({
        name,
        about,
        avatar,
        email,
        password: hashedPassword,
      });
    })
    .then((user) => {
      const userResponse = user.toObject();
      delete userResponse.password;

      res.status(201).send(userResponse);
    })
    .catch((err) => {
      if (err.code === 11000) {
        return res.status(409).send({
          message: "Este correo electrónico ya está registrado.",
        });
      }
      if (err.name === "ValidationError") {
        return res.status(400).send({
          message: "Se pasaron datos inválidos a los campos del usuario",
          error: err.message,
        });
      }
      return res.status(500).send({
        message: "Error predeterminado del servidor",
        error: err.message,
      });
    });
};

// POST /signin
const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({
      message: "El correo electrónico y la contraseña son obligatorios.",
    });
  }

  User.findOne({ email })
    .select("+password")
    .then((user) => {
      if (!user) {
        return res
          .status(401)
          .send({ message: "Correo electrónico o contraseña incorrectos." });
      }

      return bcrypt.compare(password, user.password).then((matched) => {
        if (!matched) {
          return res
            .status(401)
            .send({ message: "Correo electrónico o contraseña incorrectos." });
        }

        const token = jwt.sign(
          { _id: user._id },
          "super-strong-secret",
          { expiresIn: "7d" }, // Expira en una semana
        );

        res.status(200).send({ token });
      });
    })
    .catch((err) => {
      return res.status(500).send({
        message:
          "Error predeterminado del servidor durante el inicio de sesión",
        error: err.message,
      });
    });
};

//Actualizar perfil
const updateProfile = (req, res) => {
  const { name, about } = req.body;

  const userId = req.user._id;

  User.findByIdAndUpdate(
    userId,
    { name, about },
    { returnDocument: "after", runValidators: true },
  )
    .orFail(() => {
      const error = new Error("Usuario no encontrado");
      error.name = "DocumentNotFoundError";
      throw error;
    })
    .then((user) => res.status(200).send(user))
    .catch((err) => {
      if (err.name === "ValidationError") {
        return res.status(400).send({
          message: "Se pasaron datos inválidos al actualizar el perfil",
          error: err.message,
        });
      }
      return res.status(500).send({
        message: "Error predeterminado del servidor",
        error: err.message,
      });
    });
};

//Actualizar avatar
const updateAvatar = (req, res) => {
  const { avatar } = req.body;
  const userId = req.user._id;

  User.findByIdAndUpdate(
    userId,
    { avatar },
    { returnDocument: "after", runValidators: true },
  )
    .orFail(() => {
      const error = new Error("Usuario no encontrado");
      error.name = "DocumentNotFoundError";
      throw error;
    })
    .then((user) => res.status(200).send(user))
    .catch((err) => {
      if (err.name === "ValidationError") {
        return res.status(400).send({
          message: "Se pasaron datos inválidos al actualizar el avatar",
          error: err.message,
        });
      }
      return res.status(500).send({
        message: "Error predeterminado del servidor",
        error: err.message,
      });
    });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateProfile,
  updateAvatar,
  login,
  getCurrentUser,
};
