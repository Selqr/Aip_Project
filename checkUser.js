var mongoose = require("mongoose")
mongoose.connect("mongodb://localhost/miceDB")
var User = require("./models/user.js").User

var first_user = new User({
    username: "Vasya",
    password: "qwerty"
})

first_user.save().then(() => {
    console.log("Пользователь создан");
    mongoose.connection.close();
}).catch(err => {
    console.error("Ошибка:", err.message);
    mongoose.connection.close();
});