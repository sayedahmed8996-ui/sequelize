const router = require("express").Router();
const ctrl = require("../controllers/post.controller");

router.post("/posts", ctrl.createPost);
router.delete("/posts/:postId", ctrl.deletePost);
router.get("/posts/details", ctrl.getPostsDetails);
router.get("/posts/comment-count", ctrl.getCommentCount);

module.exports = router;