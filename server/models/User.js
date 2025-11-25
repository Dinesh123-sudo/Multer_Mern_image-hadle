const mongoose=require('mongoose')

const addressSchema=new mongoose.Schema({
    image:String,
  
})
module.exports=mongoose.model('User',addressSchema)