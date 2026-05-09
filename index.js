import express from "express"
import cors from "cors"
const app = express();
app.use(cors());
app.listen(5050 , ()=>{
    console.log("hi this is server")
});

app.get("/product" , (req,res)=>{
     const product=[
        {id:1, name:"keyboard", price:4500},
        {id:2, name:"mouse", price:500},
        {id:3, name:"monitor", price:55500 , imgUrl:"2wCEAAkGBxITEhUTExMWFRUXGBgXGBcYGBgYHxodFxgYGhgYGB0aHSggGBolGxgYITEhJSkrLi4uGh8zODMsNygtLisBCgoKDg0OGhAQGy0lHx8tLS0tLS0tLy8rLS0tLS0tLS0rLS0vLS0uLS0tLS0tLS0vLS0tLy0tLS0tLy0tLS0tLf"},
]
    res.send(product)
});