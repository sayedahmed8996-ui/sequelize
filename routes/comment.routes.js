const router = require("express").Router();
const ctrl = require("../controllers/comment.controller");

router.post("/comments", ctrl.createBulkComments);
router.patch("/comments/:commentId", ctrl.updateComment);
router.post("/comments/find-or-create", ctrl.findOrCreateComment);
router.get("/comments/search", ctrl.searchComments);
router.get("/comments/newest/:postId", ctrl.getNewestComments);
router.get("/comments/details/:id", ctrl.getCommentDetails);

module.exports = router;