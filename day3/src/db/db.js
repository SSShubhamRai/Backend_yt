const mongoose = require("mongoose");

async function connectDB() {

    await mongoose.connect(
        "mongodb://yt:F1a2i3z4%40@ac-zcsvtck-shard-00-00.bqjbu1p.mongodb.net:27017,ac-zcsvtck-shard-00-01.bqjbu1p.mongodb.net:27017,ac-zcsvtck-shard-00-02.bqjbu1p.mongodb.net:27017/halley?ssl=true&replicaSet=atlas-4by8gb-shard-0&authSource=admin&appName=completeBackend"
    )

    console.log("Connected to DB");
}


module.exports = connectDB;