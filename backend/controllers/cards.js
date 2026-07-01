const Card = require("../models/card");

// GET /cards — Devuelve todas las tarjetas
const getCards = (req, res, next) => {
  Card.find({})
    .populate("owner", "name")
    .then((cards) => res.status(200).send(cards))
    .catch((err) => {
      next(err);
    });
};

// POST /cards — Crea una nueva tarjeta
const createCard = (req, res, next) => {
  const { name, link } = req.body;

  const owner = req.user._id; // middleware temporal

  Card.create({ name, link, owner })
    .then((card) => card.populate("owner", "name"))
    .then((populatedCard) => res.status(201).send(populatedCard))
    .catch((err) => {
      if (err.name === "ValidationError") {
        err.statusCode = 400; // Asignamos el código correspondiente
        err.message = "Se pasaron datos inválidos a los campos de la tarjeta";
      }
      next(err);
    });
};

// DELETE /cards/:cardId — elimina una tarjeta por _id
const deleteCard = (req, res, next) => {
  const { cardId } = req.params;
  const currentUserId = req.user._id;

  Card.findById(cardId)
    .orFail(() => {
      const error = new Error("Tarjeta no encontrada");
      error.statusCode = 404; // Código asignado para orFail
      throw error;
    })
    .then((card) => {
      if (card.owner.toString() !== currentUserId) {
        const error = new Error(
          "No tienes permisos para eliminar las tarjetas de otros usuarios.",
        );
        error.statusCode = 403;
        throw error;
      }
      return Card.findByIdAndDelete(cardId).then((deletedCard) =>
        res
          .status(200)
          .send({ message: "Tarjeta eliminada con éxito", card: deletedCard }),
      );
    })
    .catch((err) => {
      if (err.name === "CastError") {
        err.statusCode = 400;
        err.message = "Se pasaron datos inválidos (ID de tarjeta inválido)";
      }
      next(err); // Centraliza errores
    });
};

const likeCard = (req, res, next) => {
  Card.findByIdAndUpdate(
    req.params.cardId,
    { $addToSet: { likes: req.user._id } }, // Agrega el ID al array si no existe
    { new: true },
  )
    .populate("owner", "name")
    .orFail(() => {
      const error = new Error("Tarjeta no encontrada");
      error.statusCode = 404;
      throw error;
    })
    .then((card) => res.status(200).send(card))
    .catch((err) => {
      if (err.name === "CastError") {
        err.statusCode = 400;
        err.message = "ID de tarjeta inválido para dar like";
      }
      next(err);
    });
};

const dislikeCard = (req, res, next) => {
  Card.findByIdAndUpdate(
    req.params.cardId,
    { $pull: { likes: req.user._id } }, // Elimina el ID del array
    { new: true },
  )
    .populate("owner", "name")
    .orFail(() => {
      const error = new Error("Tarjeta no encontrada");
      error.statusCode = 404;
      throw error;
    })
    .then((card) => res.status(200).send(card))
    .catch((err) => {
      if (err.name === "CastError") {
        err.statusCode = 400;
        err.message = "ID de tarjeta inválido para quitar like";
      }
      next(err);
    });
};

module.exports = {
  getCards,
  createCard,
  deleteCard,
  likeCard,
  dislikeCard,
};
