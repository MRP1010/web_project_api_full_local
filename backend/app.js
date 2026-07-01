const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { errors } = require("celebrate");

const usersRouter = require("./routes/users");
const cardsRouter = require("./routes/cards");
const { createUser, login } = require("./controllers/users");
const auth = require("./middlewares/auth");
const errorHandler = require("./middlewares/errors");

const {
  validateUserSignUp,
  validateUserSignIn,
} = require("./middlewares/validation");
const { requestLogger, errorLogger } = require("./middlewares/logger");

const { PORT = 3001 } = process.env;
const app = express();

// Conectamos al servidor de MongoDB
mongoose
  .connect("mongodb://localhost:27017/aroundb")
  .then(() => {
    console.log("Conexión exitosa a la base de datos: aroundb");
  })
  .catch((err) => {
    console.error("Error al conectar a la base de datos:", err);
  });

app.use(
  cors(/*/{
    origin: [
      "https://examplearound.chickenkiller.com",
      "https://www.examplearound.chickenkiller.com",
      "http://localhost:3001", // Opcional, por si pruebas en local
    ],
    optionsSuccessStatus: 200,
  }/*/),
);

// Middlewares
app.use(express.json());

app.use(requestLogger);

app.post("/signup", validateUserSignUp, createUser); // Registro de usuarios
app.post("/signin", validateUserSignIn, login); // Inicio de sesión (devuelve el JWT)

//Simulamos el usuario autenticado
app.use(auth);

app.use("/users", usersRouter);
app.use("/cards", cardsRouter);

//Error 404
app.use((req, res, next) => {
  // Se crear el error y lo pasarmos a next()
  const error = new Error("Recurso no encontrado");
  error.statusCode = 404;
  next(error);
});

app.use(errorLogger);

app.use(errors());

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Aplicación escuchando en el puerto ${PORT}`);
});
