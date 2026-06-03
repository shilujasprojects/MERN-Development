const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/mern_crud_scaaffolding')
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.error("MongoDb error : ", err));

app.use('/api/posts', require('./routes/postRoutes'));
app.listen(5000, () => console.log("Server running on PORT 5000"));