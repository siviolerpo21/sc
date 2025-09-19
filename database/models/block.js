var mongoose =  require('mongoose');

var newBlock = new mongoose.Schema({
  createdAt : {
    type : Date,
    required: true,
    default: Date.now
  },
  ipAddress : {
    type: String,
    required: true,
    unique: true,
    index: 1
  }
},{ colletion : "block" });

newBlock.index({ createdAt: 1 }, { expireAfterSeconds: 7 * 24 * 60 * 60 });

module.exports = mongoose.model("block", newBlock)