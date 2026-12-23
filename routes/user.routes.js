const router = require("express").Router();
const ctrl = require("../controllers/user.controller");

router.post("/users/signup", ctrl.signup);
router.put("/users/:id", ctrl.upsertUser);
router.get("/users/by-email", ctrl.getUserByEmail);
router.get("/user/:id", ctrl.getUserById);

module.exports = router;