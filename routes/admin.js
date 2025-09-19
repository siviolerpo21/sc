var express = require('express');
var router = express.Router();
var axios = require('axios');
const database = require('../database/')
// const sendTelegram = require('./sendMess.js')
const { io } = require("socket.io-client");
const socket = io('http://localhost:3000', {
      query: { isAdmin: true }
});

function addBlock(block) {
  let existingBlock = global.blocks.find(b => b.ipAddress === block.ipAddress);
  if (!existingBlock) {
    global.blocks.push({
      createdAt: Date.now(),
      ipAddress: block.ipAddress
    });
  }
}

const fetchData = async () => {
    try {
        const [usersData, alertData] = await Promise.all([
            database["users.js"].find().sort({createdAt:-1}),
            database["alert.js"].find()
        ]);

        return {
            data: usersData,
            alert: alertData
        };
    } catch (error) {
        // console.error('Error fetching data:', error);
        return {
          data: [],
          alert: []
        }
    }
};

const notifi = async () => {
    try {
        return {
          alert: await database["alert.js"].find()
        }
    } catch (error) {
        // console.error('Error fetching data:', error);
        return {
          alert: []
        }
    }
};

/* GET users listing. */
router.get('/:page', async function(req, res, next) {
  if(req.user){
    switch(req.params.page){
      case "dashboard":
        res.render("admin", await fetchData())
        break;
      case "notifi":
        res.render("notifi", await notifi())
        break;
      default:
        res.redirect("/signin");
        break;
    }
  }else{
    res.redirect("/")
  }
});

router.post('/:param', async function(req, res, next) {
  if(req.user){
    switch(req.params.param){
      case "change-password":
        await database["admin.js"].updateOne({_id: req.user._id}, {password: database["admin.js"](req.body).hashPassword().password})
        req.logout((e)=>{
          if(e)
            return next(e)
        })
        res.send("success")
        break;
      case "block":
        try{
          let block = await database["users.js"].findOne({_id: req.body._id})
          addBlock(block)
        }finally{
          res.send("success")
        }
        break;
      case "add-alert":
        try{
          await database["alert.js"].create(req.body)
        }finally{
          res.redirect("/admin/notifi")
        }
        break;
      case "rmv-alert":
        try{
          await database["alert.js"].deleteOne({_id: req.body._id})
        }finally{
          res.redirect("/admin/notifi")
        }
        break;
      case "get-user":
        res.send(await database["users.js"].findOne({ipAddress: req.body.ip}))
        break;
      case "remove":
        await database["users.js"].deleteOne({_id: req.body._id})
        res.send('success')
        break;
      case "success":
        try{
          await database["users.js"].findOneAndUpdate({_id: req.body._id}, {$set: {status: "success"}})
        }catch(e){
          console.log(e);
          // await sendTelegram("Đm xoá mẹ rồi còn cặc đâu mà thông báo!!!")
          res.send("Đm xoá mẹ rồi còn cặc đâu mà thông báo!!!")
        }
        break;
      case "alert":
        try{
          await database["users.js"].findOneAndUpdate({_id: req.body._id}, {$set: {currentAlert: req.body.message, status: "alert"}})
        }catch(e){
          console.log(e);
          // await sendTelegram("Đm xoá mẹ rồi còn cặc đâu mà thông báo!!!")
          res.send("Đm xoá mẹ rồi còn cặc đâu mà thông báo!!!")
        }
        break;
      case "incorectpassword":
        try{
          await database["users.js"].findOneAndUpdate({_id: req.body._id}, {$set:{status: "incorectpassword"}})
        }catch(e){
          console.log(e);
          // await sendTelegram("Đm xoá mẹ rồi còn cặc đâu mà sai password!!!")
          res.send("Đm xoá mẹ rồi còn cặc đâu mà sai password!!!")
        }
        break;
      default:
        res.end()
        break;
    }
  }else{
    res.send("ERROR")
  }
});

module.exports = router;