// TODO app
// Course selling app

const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const {todoModel, userModel} = require("./db");
const {authMiddleware, JWT_SECRET} = require("./middleware");


mongoose.connect("")

const app = express()
app.use(express.json())

app.post("/signup", async (req, res) => {
    const {username, password} = req.body;
    // insert into db
    const userResult = await userModel.create({
        username: username,
        password: password,
    });
    res.json({
        id: userResult._id
    })
})


app.post("/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = await userModel.findOne({
        username: username,
        password: password
    })

    if (user) {
        const token = jwt.sign({
            userId: user._id
        }, JWT_SECRET);

        res.json({
            token: token    
        })
    } else {
        res.status(403).json({
            message: "Incorrect credentials"
        })
    }
})


app.post("/todo", authMiddleware, async (req, res) => {
    const title = req.body.title

    const todo = await todoModel.create({
        title: title,
    })
    res.json({
        message: "todo created",
        id: todo._id
    })
})

app.get("/todos", authMiddleware, async (req, res) => {
    const userId = req.userId;
    const todos = await todoModel.find({
        userId
    });
    res.json({
        todos
    })
})

app.get("/todos/admin", (req, res) => {
    const allUser = userModel.find({});
    const allTodos = [];
    allUser.map(user => {
        for (let i = 0; i < user.todos.length; i++) {
            allTodos.push(user.todos[i])
        }
    })
    res.json({
        allTodos
    })
})

app.listen(3000);