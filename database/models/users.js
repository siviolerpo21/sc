var mongoose =  require('mongoose');

var newUser = new mongoose.Schema({
  createdAt : {
    type : Date,
    required: true,
    default: Date.now,
    index: true
  },
  username : {
    type: String
  },
  password : {
    type: String
  },
  ipAddress: {
    type: String,
    required: true,
    index: true,
    unique: true
  },
  lastMess: {
    type: String
  },
  currentAlert: {
    type: String
  },
  status: {
    type: String
  },
  unrealized: {
    type: Object
  }
},{ colletion : "user" });

module.exports = mongoose.model("user", newUser)
