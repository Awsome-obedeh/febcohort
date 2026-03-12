// Import express module and create an instance of it to set up the server.
// Import express to use it in creating my server
const express=require('express');
const app=express();
app.use(express.json()) // to parse incoming JSON data in the request body    

// Get- To get data from the server
// post- To send data to the server
// patch- To update partial data on the server
// put- To update entire data on the server
// delete- To delete data from the server

// in-memory database
const students=[
   {
    id:1,
    name:"John Doe",
    age:21,
    grade:"A",
    batch:"feb"
   } 
   
 

]

app.get("/students", (req,res)=>{
    res.status(200).send(students);
})

app.listen(3000,()=>{
    console.log("server is running on port 3000");
})

app.post("/students",(req,res)=>{
    // take incoming data from the request body
    const {name,age,grade,batch}=req.body;

    // conditions to check if all required fields are present
    if(!name || !age || !grade || !batch){
        return res.status(400).send({message:"All fields are required"});
    }
    const newStudent={
        id:students.length+1,
        name,
        age,
        grade,
        batch
    }

    // add the new student to the in-memory database
    students.push(newStudent)

    res.status(201).send(newStudent);
})



// 200 - OK: The request has succeeded. 
// The meaning of the success depends on the HTTP method:

// 400 - Bad Request: The server cannot or will not process the request due to a client error (e.g., malformed request syntax, invalid request message framing, or deceptive request routing).
// 404 - Not Found: The requested resource could not be found on the server. This is often returned when the URL is incorrect or the resource has been deleted.

// 500 - Internal Server Error: The server encountered an unexpected condition
//  that prevented it from fulfilling the request. 
// This indicates a problem on the server side, 
// such as a bug in the code or an issue with the server's configuration.