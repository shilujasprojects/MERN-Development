const Post = require('../models/Post');

// Create Post
exports.createPost = async(req, res) => {
   const post = new Post(req.body);
   await post.save();
   res.json(post);
};

// Read All
exports.getPost = async(req, res) => {
    const posts = await Post.find();
    res.json(posts);
};

// Read Single 
exports.getPostById = async(req, res) => {
    const posts = await Post.findById(req.params.id);
    res.json(posts);
};

// Update 
exports.updatePost = async(req, res) => {
    const updated = await Post.findByIdAndUpdate(
        req.paramas.id,
        req.body,
        { new : true }
    );
};

// Delete 
exports.deletePost = async(req, res) => {
    await Post.findByIdAndDelete(req.paramas.id);
    res.json({ message: "Post deleted successfully" });
};