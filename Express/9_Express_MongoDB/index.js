import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

const app = express();
dotenv.config();

const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;

mongoose.connect(MONGOURL).then(() => {                     // mongodb database creation and connection done
    console.log("Database is connected successfully..");

    app.listen(PORT, () => {                                // Server running on the given port
        console.log(`Server is running on PORT : ${PORT}`);
    });
})
.catch((error) => console.log(error));

const userSchema = new mongoose.Schema({            // Schema creation in the mongodb database (like table creation in SQL)
    name : String,                                  // 2 Fields in the schema 
    age : Number
});

const userModel = mongoose.model("user", userSchema);   // Model creation

app.get("/getUser", async(req, res) => { //The route app.get("/getUser",..) is publicly accessible to anyone who can make a GET request to that endpoint. 
    const userData = await userModel.find();
    res.json(userData);
});

// Output on terminal :

// Database is connected successfully..
// Server is running on PORT : 8000

// Output on browser (http:localhost:8000/getUser) :

// [{"_id":"69b10b7ccff968915ac028f1","name":"shilu","age":23},
// {"_id":"69b10c22cff968915ac028f3","name":"aneena","age":24},
// {"_id":"69b10c61cff968915ac028f4","name ":"anjana","age":23},
// {"_id":"69b10cb2cff968915ac028f5","name":"sajanya","age":24},
// {"_id":"69b10ce1cff968915ac028f6","name ":"reshma","age":24}]
