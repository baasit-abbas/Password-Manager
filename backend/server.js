import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import { Password } from './models/password.js'


const app = express()
const port = 3000

dotenv.config()

app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI+'Passwords')

app.get('/', async (req, res) => {
  const data = await Password.find({});
  res.json(data);
});

app.post('/',async (req,res) => {
    await Password.insertMany(req.body)
})

app.delete('/',async (req,res) => {
    console.log(req.body);
    
    await Password.deleteMany(req.body)
})

app.put('/',async (req,res) => {
    console.log(req.body);
    let old_data = req.body[0]
    let new_data = req.body[1]
    await Password.updateMany({site:old_data.site},{$set : new_data})
})


app.listen(port,() => {
    console.log(`App listening on port ${port}`);
})