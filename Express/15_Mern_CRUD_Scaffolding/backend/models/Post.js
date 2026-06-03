const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title : String,
    content : String
}, { timestamps: true });     // timestamps is used to view and use createdAt and updatedAt time of each row inserted

module.exports = mongoose.model('Post',postSchema);
