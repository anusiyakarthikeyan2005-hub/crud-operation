const express = require("express")

const path = require("path")

const mongoose = require("mongoose")

const app = express()

app.use(express.urlencoded({ extended: true }))

app.use(express.json())

mongoose.connect("mongodb://localhost:27017/test-db")

.then(() => {

console.log("MongoDB connected")

})

.catch((err) => {

console.log("Connection error:", err)

})

const datas = new mongoose.Schema({

name: String,

mark: Number

})

const usermark = mongoose.model("usermark", datas)

app.get("/", (req, res) => {

res.sendFile(path.join(__dirname, "./public/index.html"))

})

app.get("/home", (req, res) => {

res.send("This is home page")

})
app.get("/edit",(req,res)=>{
    res.sendFile(path.join(__dirname,"./public/edit.html"))
})

app.get("/user", (req, res) => {

res.sendFile(path.join(__dirname, "./public/read.html"))

})

app.post("/submit", async (req, res) => {

console.log(req.body)



const { username, mark } = req.body



try {

    const newdata = new usermark({

        name: username,

        mark: mark

    })



    await newdata.save()



    res.send("Form Submitted Successfully")

} catch (err) {

    console.log(err)

    res.send("Error while saving data")

}

})

app.get("/read/:id",async(req,res)=>{

try{

    const {id}=req.params

    const data= await usermark.findById(id)

    // console.log(data)

    if(!data){

        return res.send("user not found")

    }

    res.json(data)



}catch(err){

    console.log(err)

    res.send("error on reading")

}

})
app.post("/update", async (req, res) => {
    try {
        const { username, mark, id } = req.body;  // get values from request

        console.log(username, mark, id);

        const data = await usermark.findByIdAndUpdate(
            id,
            {
                name: username,
                mark: mark
            },
            { new: true } // optional: returns updated document
        );

        if (!data) {
            return res.send("User not found");
        }

        res.send("User updated successfully");

    } catch (err) {
        console.log(err);
        res.send("Error in updating");
    }
});

app.get("/data", async(req,res)=>{
 try{
    const data =await usermark.find()
    res.json(data)
 }
 catch(error){
    res.send("Error on reading")
 }
 

})


// Server
app.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
});
