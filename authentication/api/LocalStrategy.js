const passport = require('passport')
const LocalStrategy = require('passport-local').Strategy;
const users = require('../../database/')['admin.js']

passport.use(
  new LocalStrategy(async (username, password, done)=>{
    try{
      let user = await users.findOne({username: username})
      if (!user||!user.validPassword(password))
        return done(null, false, { message: 'Incorrect username or password' });
      return done(null, user);
    }catch(e){
      return done(e);
    }
  })
);