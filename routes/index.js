var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Logitech */
router.get('/logitech', function(req, res, next) {
    res.render('mouse', 
    { 
      title: 'Logitech G Pro X Superlight', 
      picture: "/images/logitech.jpg", 
      desc: "Logitech G Pro X Superlight — ультралёгкая беспроводная игровая мышь для профессиональных киберспортсменов. Вес всего 63 грамма, технология беспроводной связи LIGHTSPEED, сенсор HERO 25K, время отклика 1 мс."
    });
});

/* Страница Razer мыши */
router.get('/razer', function(req, res, next) {
    res.render('mouse', 
    { 
      title: 'Razer DeathAdder V3 Pro', 
      picture: "/images/razer.jpg", 
      desc: "Razer DeathAdder V3 Pro — профессиональная беспроводная игровая мышь с эргономичной формой для правшей. Оснащена оптическим сенсором Focus Pro 30K, вес 64 грамма, беспроводная технология HyperSpeed, время работы до 90 часов."
    });
});

/* Страница Lamzu */
router.get('/lamzu', function(req, res, next) {
    res.render('mouse', 
    { 
      title: 'Lamzu Atlantis V2 PRO', 
      picture: "/images/lamzu.jpg", 
      desc: "Lamzu Atlantis V2 PRO — высокопроизводительная игровая мышь с сенсором PAW3395, механическими кнопками Huano Blue Shell Pink Dot, RGB-подсветкой, весом 55 грамм и беспроводным соединением 2.4 GHz."
    });
});

/* Страница Wlmouse */
router.get('/wlmouse', function(req, res, next) {
    res.render('mouse', 
    { 
      title: 'Wlmouse Best X Max', 
      picture: "/images/wlmouse.jpg", 
      desc: "Wlmouse Best X Max — игровая мышь премиум-класса с уникальным дизайном, высокоточным сенсором, ультралёгкой конструкцией и кастомизируемыми параметрами для требовательных геймеров."
    });
});

module.exports = router;
