const express = require("express");
const { getUsers, getUser, patchUser, removeUser } = require("../controller/userController");
const {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
  userCannotChangeRole
} = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/")
  .get(protect, authorizeRoles("ADMIN"), getUsers);

router.route("/:id")
  .get(protect, ownProfileOrAdmin, getUser)
  .patch(protect, ownProfileOrAdmin, userCannotChangeRole, patchUser)
  .delete(protect, authorizeRoles("ADMIN"), removeUser);

module.exports = router;
