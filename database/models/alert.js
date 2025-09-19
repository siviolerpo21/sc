var mongoose =  require('mongoose');

var newAlert = new mongoose.Schema({
  createdAt : {
    type : Date,
    required: true,
    default: Date.now
  },
  key : {
    type: String,
    required: true,
    unique: true,
    index: 1
  },
  alert : {
    type: String,
    required: true,
    unique: true,
    index: 1
  }
},{ colletion : "alert" });

module.exports = mongoose.model("alert", newAlert)
