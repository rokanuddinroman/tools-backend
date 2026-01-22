console.log("SERVER FILE LOADED");
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose');
const app = express()
const port = 5000

app.use(cors())
app.use(express.json()) 

// c231213_db_user
// FxnCkaYVCmqKHYVW

mongoose.connect('mongodb+srv://c231213_db_user:FxnCkaYVCmqKHYVW@cluster0.nucedhx.mongodb.net/?appName=Cluster0')
.then(()=> console.log("mongo successfull"))

const schema = new mongoose.Schema({ 

    name:String,
    email:String,
    password:String


});
const User = mongoose.model('User', schema);

const schemaaa = new mongoose.Schema({ 

    title:String,
    isCompleted: Boolean,
    userEmail:String


});
const Todos = mongoose.model('Todos', schemaaa);

app.get('/', (req, res) => {
  res.json({ msg: 'This is CORS-enabled for all origins!' })
})



///signup
app.post('/signup', async (req, res) => {


    console.log(req.body)
    const {name,email,password}=req.body

    const exist=await User.findOne({email})
    if(exist){
      return res.json({message:"user exists"})
    }
    await User.create({name,email,password})
     

  res.json({message:"signup successfull"})
})


///login

app.post('/login', async (req, res) => {

console.log(req.body)
    
    const {email,password}=req.body
    const user=await User.findOne({email,password})

    if(!user){
        return res.status(400).json({message:"invalid credential"})
    }
     

  res.json({email})
})

app.get('/users', async (req,res)=>{
  try {
    const users = await User.find({}); // Empty object means "find all"
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
})

///Todos

app.get('/todos/:email',async (req,res)=>{

  const {email}=req.params

  const found=await Todos.find({userEmail:email})
  res.json(found)


})

app.post('/todos',async(req,res)=>{

  const {title,userEmail}=req.body

  const todo= await Todos.create({title,userEmail})

  res.json(todo)


})

app.put('/todos/:id',async(req,res)=>{

  const {id}=req.params
  const {title}=req.body

  const updatednote=await Todos.findByIdAndUpdate(
    id,
    {title},
    {new:true}

  )

  res.json(updatednote)


})

app.delete('/notes/:id',async(req,res)=>{

  const {id}=req.params


  const updatednote=await Todos.findByIdAndDelete(
    id
    
  )

  res.json({message:"todo deleted"})


})









app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})