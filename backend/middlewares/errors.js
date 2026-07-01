module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  const message =
    statusCode === 500 ? "Ocurrió un error en el servidor" : err.message;

  console.error("--- ERROR ENCONTRADO ---", err);

  res.status(statusCode).send({ message });
};
