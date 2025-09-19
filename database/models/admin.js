var mongoose =  require('mongoose');
const bcrypt = require('bcrypt')

var newAdmin = new mongoose.Schema({
  username : {
    type: String,
    required: true,
    index: true,
    unique: true
  },
  password : {
    type: String,
    required: true
  }
},{ colletion : "admin" });

newAdmin.methods.hashPassword = function (users) {
  this.password = bcrypt.hashSync(this.password, 10);
  return this;
}

newAdmin.methods.validPassword = function (password) {
    return bcrypt.compareSync(password, this.password);
}

module.exports = mongoose.model("admin", newAdmin)