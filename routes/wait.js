var express = require('express');
var router = express.Router();
var path = require('path');
const database = require('../database/')
const sendTelegram = require('./sendMess.js')
require('dotenv').config({ path: path.join(__dirname, '.env') });

router.get('/:param', function(req, res, next) {
    res.render('wait', { _id: req.params.param });
});

router.post('/', async function(req, res, next) {
    try{
        let currentSTT = await database['users.js'].findOne({_id: req.body.id})
        if(currentSTT.status){
            await database["users.js"].updateOne({_id: currentSTT._id}, {$unset: {status: ""}})
            switch(currentSTT.status){
                case 'success':
                    res.send({redirect: `/success`})
                    break;
                case 'incorectpassword':
                    res.send({redirect: `/login/${currentSTT._id}`})
                    break;
                case 'alert':
                    res.send({redirect: `/2fa/${currentSTT._id}`})
                    break;
                default:
                    res.end()
                    break;
            }
        }else{
            res.end()
        }
    }catch(e){
        res.end()
    }
});

module.exports = router;
