var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Logitech */
router.get('/logitech', function(req, res, next) {
    res.send("<h1> Страница Logitech G Pro X Superlight</h1>");
});

/* Страница Razer мыши */
router.get('/razer', function(req, res, next) {
    res.send("<h1>Страница Razer DeathAdder V3 Pro</h1>");
});

/* Страница Lamzu */
router.get('/lamzu', function(req, res, next) {
    res.send("<h1>Страница Lamzu Atlantis V2 PRO</h1>");
});

/* Страница Wlmouse */
router.get('/wlmouse', function(req, res, next) {
    res.send("<h1>Страница Wlmouse Best X Max</h1>");
});

module.exports = router;
