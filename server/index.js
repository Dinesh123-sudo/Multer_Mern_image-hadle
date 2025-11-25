const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
const multer=require('multer')
const path=require('path')
const UserModel=require('./models/User.js')
const app=express()
app.use(express.json())
app.use(cors())
app.use('/Images',express.static('public/Images'))
mongoose.connect('mongodb://127.0.0.1:27017/fileupload')
const storage=multer.diskStorage({
    destination: (res,file,cb)=>{
        cb(null,'public/Images')
    },
    filename:(req,file,cb)=>{
       cb(null, Date.now() + '_' + file.originalname)
    }
})

const upload=multer({
    storage
})

app.get('/getimage',(req,res)=>{
       
    UserModel.find()
    .then(result=>res.json(result))
    .catch(err=>res.json(err))
})
app.post('/upload',upload.single('file'),(req,res)=>{

  UserModel.create({image:req.file.filename})
  .then(result=>res.json(result))
  .catch(err=>console.log(err))  
  console.log(req.file);
  
})
app.listen(8000,()=>{
    console.log("srever is running");
    
})