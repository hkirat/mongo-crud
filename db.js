const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: { type: String, unique: true },
    password: String,
})

const todoSchema = new mongoose.Schema({
    title: String,
    done: Boolean,
    userId: {type: mongoose.Types.ObjectId, "ref": "users"}
})

const userModel = mongoose.model("users", userSchema);
const todoModel = mongoose.model("todos", todoSchema);

module.exports = {
    userModel: userModel,
    todoModel: todoModel
}