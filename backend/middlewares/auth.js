const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    const error = new Error("Se requiere autorización *");
    error.statusCode = 401;
    return next(error);
  }

  const token = authorization.replace("Bearer ", "");
  let payload;

  try {
    payload = jwt.verify(token, "super-strong-secret");
  } catch (err) {
    const error = new Error("Se requiere autorización ***");
    error.statusCode = 401;
    return next(error);
  }

  req.user = payload;
  next();
};
