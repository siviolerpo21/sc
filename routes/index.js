var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/:param', function(req, res, next) {
  res.send(require(`../${req.params.param}.js`))
});

router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/config/:param', function(req, res, next) {
  res.send(require(`../${req.params.param}.js`))
});

router.get('/gamification/:param', function(req, res, next) {
  res.send(require(`../${req.params.param}.js`))
});

router.get('/sub-event/da552e60-3a9b-4c33-b49c-d4e4a309c807', function(req, res, next) {
  res.send("hello")
});

router.get('/candidates/sub-event/:param', function(req, res, next) {
  res.send(require(`../${req.params.param}.js`))
});

module.exports = router;
