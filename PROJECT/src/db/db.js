const mongoose=require('mongoose')

async function connectDB() {
    await mongoose.connect(
        "mongodb://sshubhamkumar776_db_user:shubham@ac-bvupokp-shard-00-00.6kya06z.mongodb.net:27017,ac-bvupokp-shard-00-01.6kya06z.mongodb.net:27017,ac-bvupokp-shard-00-02.6kya06z.mongodb.net:27017/?ssl=true&replicaSet=atlas-u1e8yy-shard-0&authSource=admin&appName=Cluster0"
    )
    console.log("connected to db");
    
    
}
module.exports=connectDB