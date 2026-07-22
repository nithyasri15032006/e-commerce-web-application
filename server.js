const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home
app.get("/", (req, res) => {
    res.send("E-Commerce Backend Running");
});

// Register
app.post("/register", (req, res) => {

    const { name, email, password } = req.body;

    db.run(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        [name, email, password],
        function(err){

            if(err){
                return res.status(400).json({
                    message:"User already exists"
                });
            }

            res.json({
                message:"Registration Successful",
                id:this.lastID
            });

        }
    );

});

// Login
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    db.get(
        "SELECT * FROM users WHERE email=? AND password=?",
        [email,password],
        (err,user)=>{

            if(!user){
                return res.status(401).json({
                    message:"Invalid Credentials"
                });
            }

            res.json({
                message:"Login Successful",
                user:user
            });

        }
    );

});

// Get Products
app.get("/products",(req,res)=>{

    db.all("SELECT * FROM products",[],(err,rows)=>{

        res.json(rows);

    });

});

// Add Product (Admin)
app.post("/products",(req,res)=>{

    const {name,description,price,image}=req.body;

    db.run(
        "INSERT INTO products(name,description,price,image) VALUES(?,?,?,?)",
        [name,description,price,image],
        function(err){

            if(err){
                return res.json({
                    message:"Error"
                });
            }

            res.json({
                message:"Product Added",
                id:this.lastID
            });

        });

});

// Checkout / Order
app.post("/orders",(req,res)=>{

    const {user_id,product_name,quantity,total}=req.body;

    db.run(
        "INSERT INTO orders(user_id,product_name,quantity,total) VALUES(?,?,?,?)",
        [user_id,product_name,quantity,total],
        function(err){

            if(err){
                return res.json({
                    message:"Error"
                });
            }

            res.json({
                message:"Order Placed Successfully",
                id:this.lastID
            });

        });

});

// View Orders
app.get("/orders",(req,res)=>{

    db.all("SELECT * FROM orders",[],(err,rows)=>{

        res.json(rows);

    });

});

app.listen(5000,()=>{

    console.log("Server Running on http://localhost:5000");

});