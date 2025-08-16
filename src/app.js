const express =require('express');
const app = express();

app.get((req,res)=>{
    res.send('Hello World');
})

app.get('/about',(req,res)=>{
    res.send('About Page');
})

app.get("/profile",(req,res)=>{
    res.send({
        name: "umarziya",
        age: 22,
        city: "Kudchi",
    });
})

app.post('/profile',(req,res)=>{
    console.log("data is saved successfully");
    res.send('Profile Created ');
})

app.put('/profile',(req,res)=>{
    console.log("data is updated successfully");
    res.send('Profile Updated with PUT');
})

app.patch('/profile',(req,res)=>{
    console.log("data is updated successfully");
    res.send('Profile Updated with PATCH');
})

app.delete('/profile',(req,res)=>{
    console.log("data is deleted successfully");
    res.send('Profile Deleted');
})

app.get('/about/abc',(req,res)=>{
    res.send('About Page');
})


app.post('/contact',(req,res)=>{
    res.send('Contact Page');
})

app.use('/',(req,res)=>{
    res.send('Welcome to the / Page');
})
app.listen(7000, ()=>{
    console.log('Server is running on port 7000');
})




