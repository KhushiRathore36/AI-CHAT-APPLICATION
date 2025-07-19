import mongoose from 'mongoose';
import dotenv from "dotenv"
dotenv.config();
//connection to database
function connect(){
    mongoose.connect(process.env.MONGODB_URI).then(()=>{
        console.log("connected to Mongodb");
    }).catch(err=>{
        console.log(err);
    })
    
}

export default connect;