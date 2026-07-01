const router = require("express").Router();
const {
  getCards,
  createCard,
  deleteCard,
  likeCard,
  dislikeCard,
} = require("../controllers/cards");

const { validateCardCreate, validateId } = require("../middlewares/validation");

// Definición de las rutas para las tarjetas
router.get("/", getCards);
router.post("/", validateCardCreate, createCard);
router.delete("/:cardId", validateId, deleteCard);

router.put("/:cardId/likes", validateId, likeCard);
router.delete("/:cardId/likes", validateId, dislikeCard);

module.exports = router;
