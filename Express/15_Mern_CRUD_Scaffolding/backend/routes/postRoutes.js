const express = require('express');
const router = express.Router();
const controllers = require('../controllers/postController');

router.post('/', controllers.createPost);
router.get('/', controllers.getPost);
router.get('/:id', controllers.getPostById);
router.put('/:id', controllers.updatePost);
router.delete('/:id', controllers.deletePost);

module.exports = router();
