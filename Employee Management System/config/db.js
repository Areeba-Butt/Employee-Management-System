const mongoose=require ('mongoose');
const connectDB= async()=>{
try{
    const connect= await mongoose.connect(process.env.MONGO_URL)
    console.log('MongoDB connected sucessfully!')
}catch(error){
    console.log('Error connected to MongoDB!',error)
}

}
module.exports=connectDB;
