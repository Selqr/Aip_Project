var express = require('express');
var router = express.Router();
var Mouse = require('../models/mouse').Mouse;
var checkAuth = require("../middlewares/checkAuth.js");

/* GET users listing. */
router.get('/', function(req, res, next) {
    res.send('Новый маршрутизатор, для маршрутов, начинающихся с mice');
});

/* Страница мышей */
router.get("/:nick", checkAuth, async function(req, res, next) {
    var mice = await Mouse.find({nick: req.params.nick});
    console.log(mice);
    
    if(!mice.length) return next(new Error("Нет такой мыши в каталоге компьютерных мышей"));
    
    var mouse = mice[0];
    res.render('mouse', {
        title: mouse.title,
        picture: mouse.avatar,
        desc: mouse.desc
    });
});

module.exports = router;