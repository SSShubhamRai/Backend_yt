const mongoose=require('mongoose')

async function connectDB(){
    try{
        await mongoose.connect(
            "mongodb://sshubhamkumar776_db_user:shubham@ac-bvupokp-shard-00-00.6kya06z.mongodb.net:27017,ac-bvupokp-shard-00-01.6kya06z.mongodb.net:27017,ac-bvupokp-shard-00-02.6kya06z.mongodb.net:27017/authenticationDB?ssl=true&replicaSet=atlas-u1e8yy-shard-0&authSource=admin&appName=Cluster0"
        )
        console.log("database connected successfully");
        

    }
    catch(err){
        console.log("database connection err :",err);
        
    }
}
module.exports=connectDB