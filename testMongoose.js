const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/Mouse2025');

var Mouse = require('./models/mouse.js').Mouse

var mouse = new Mouse({
    title: "Logitech G Pro",
    nick: "logitech_gpro",
})

mouse.save();

