const express = require("express")
const mongoose = require("mongoose")
const app = express()
const cors = require("cors")


app.use(express.json())
app.use(cors())

// connect mongodb
mongoose.connect(process.env.MONGO_URI)

// schema
const employeeSchema = new mongoose.Schema({
  name: String,
  salary: Number,
  language: String,
  city: String,
  isManager: Boolean
})

const Employee = mongoose.model("Employee", employeeSchema)

// generate random data
function randomEmployee() {
  const names = ["Harry","Rohan","Shyam","Aman","Priya","Sneha","Raj","Kunal","Anita","Vikas"]
  const languages = ["Python","JavaScript","Java","C++","Go"]
  const cities = ["New York","London","Delhi","Tokyo","Paris"]

  return {
    name: names[Math.floor(Math.random()*names.length)],
    salary: Math.floor(Math.random()*10000000),
    language: languages[Math.floor(Math.random()*languages.length)],
    city: cities[Math.floor(Math.random()*cities.length)],
    isManager: Math.random() > 0.5
  }
}
app.get("/", (req,res)=>{
  res.send("Hello World")
})
// route to generate data
app.get("/generate", async (req,res)=>{

  await Employee.deleteMany({}) // clear collection

  let employees = []

  for(let i=0;i<10;i++){
    employees.push(randomEmployee())
  }

  await Employee.insertMany(employees)

  res.send("10 Employees Generated")
})
app.get("/employees", async (req,res)=>{
  const employees = await Employee.find({})
  res.json(employees)
})

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
  console.log("Server running on port", PORT)
})