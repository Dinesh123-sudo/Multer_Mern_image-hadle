import {useEffect, useState } from "react";
import axios from 'axios'
function App() {

  const[file,setFile]=useState(null)
  const[images,setImage]=useState("")

  useEffect(()=>{
     axios.get('http://localhost:8000/getimage')
    .then(res=>{
       if(res.data.length > 0){
        setImage(res.data[2].image)
       }
       // console.log(res.data[0].image)
    })
    .catch(err=>console.log(err))
  },[])
  const handleupload=(e)=>{
    const formdata=new FormData()
    formdata.append('file',file)
    axios.post('http://localhost:8000/upload',formdata)
    .then(res=>{console.log(res)
        setImage(res.data.image)
    })
    .catch(err=>console.log(err))
  }
  return (
    <div>
    <input type="file" onChange={(e)=>setFile(e.target.files[0])}/>
    <button onClick={handleupload}>Upload</button>
    <br/>
   <img src={`http://localhost:8000/Images/${images}`} alt="" width="300"/>
    </div>

  )
}

export default App;
