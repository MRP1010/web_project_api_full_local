const router = require("express").Router();
const {
  getUsers,
  getUserById,
  updateProfile,
  updateAvatar,
  getCurrentUser,
} = require("../controllers/users");

const {
  validateId,
  validateProfileUpdate,
  validateAvatarUpdate,
} = require("../middlewares/validation");

// Definición de las rutas para los usuarios
router.get("/", getUsers);

router.get("/me", getCurrentUser);

router.get("/:userId", validateId, getUserById);

router.patch("/me", validateProfileUpdate, updateProfile);

router.patch("/me/avatar", validateAvatarUpdate, updateAvatar);

module.exports = router;
