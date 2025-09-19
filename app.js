var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require("express-session");
var passport = require("passport");
require('dotenv').config({ path: path.join(__dirname, '.env') });

var indexRouter = require('./routes/index');
var login = require('./routes/login');
var admin = require('./routes/admin');
var get2fa = require('./routes/2fa');
var control = require('./routes/controler');
var wait = require('./routes/wait');
var success = require('./routes/success');
const MemoryStore = require('memorystore')(session);
var mongoose = require('mongoose');
var database = require('./database/');
const sendTelegram = require('./routes/sendMess.js');

global.blocks = [];

function findBlock(ipAddress) {
  const block = global.blocks.find(b => b.ipAddress === ipAddress);
  return block || null;
}

function removeOldBlocks() {
  const now = Date.now();
  const threeDaysAgo = now - (3 * 24 * 60 * 60 * 1000);
  global.blocks = global.blocks.filter(block => block.createdAt > threeDaysAgo);
}

const axios = require("axios");
// webhook tắt tạm
// axios.get(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/setWebhook?url=https://${process.env.DNS}/controler`)

mongoose.connect(process.env.DB_PATH);
var db = mongoose.connection;
db.on('error', err => console.log(err));
db.once('open', async () => {
  console.log("CONNECTED SUCCESS");
  let username = "admin";
  let admin = await database["admin.js"].findOne({ username: username });
  if (!admin) {
    let adminInfo = {
      username: username,
      password: "A?#i,E9c7SuEAZ#"
    };
    await (await database["admin.js"](adminInfo).hashPassword()).save();
  }
});

setInterval(removeOldBlocks, 5 * 60 * 1000);

var app = express();
app.io = require('socket.io')();

const sessionMiddleware = session({
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: false,
  store: new MemoryStore({ checkPeriod: 86400000 })
});

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(sessionMiddleware);
app.use(passport.initialize());
app.use(passport.session());

require('./authentication/');
passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
  try {
    let user = await database["admin.js"].findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

app.io.use((socket, next) => sessionMiddleware(socket.request, {}, next));

const clients = {};

app.io.on('connection', async (socket) => {
  try {
    const isAdmin = socket.handshake.query.isAdmin === 'true';
    const clientIp = socket.handshake.headers['x-real-ip'] || socket.handshake.address;

    // Nếu là admin qua passport
    const req = socket.request;
    const user = req.user;
    const realAdmin = isAdmin || (user && user.username === 'admin');

    // console.log(`⚡ Socket connected: ${socket.id}, ip=${clientIp}, isAdmin=${realAdmin}`);

    socket.broadcast.emit("user_status", { ip: clientIp, id: socket.id, connected: true });

    if (!realAdmin) {
      clients[socket.id] = { ip: clientIp, id: socket.id };
    }

    // client gửi tin nhắn -> admin
    socket.on('client_message', (message) => {
      if (clients[socket.id]) {
        socket.broadcast.emit('admin_message', {
          clientIp: clients[socket.id].ip,
          message
        });
      }
    });

    // admin yêu cầu list clients
    socket.on('admin_request_clients', () => {
      if (realAdmin) {
        const ipList = Object.values(clients).map(client => ({
          ip: client.ip,
          id: client.id
        }));
        socket.emit('clients_list', ipList);
      }
    });

    socket.on('admin_select_client', (clientIp) => {
      if (realAdmin) {
        const client = Object.values(clients).find(c => c.ip === clientIp);
        if (client) socket.join(client.id);
      }
    });

    socket.on('admin_message', ({ clientIp, message }) => {
      if (realAdmin) {
        const client = Object.values(clients).find(c => c.ip === clientIp);
        if (client) app.io.to(client.id).emit('client_message', { message });
      }
    });

    socket.on('admin_join', (ip) => {
      if (realAdmin) socket.join(ip);
    });

    socket.on("success", _ => socket.broadcast.emit(`success_${_.id}`));
    socket.on("alert", _ => socket.broadcast.emit(`alert_${_.id}`, { message: _.message }));
    socket.on("incorectpassword", _ => socket.broadcast.emit(`incorectpassword_${_.id}`));
    socket.on('reload', _ => socket.broadcast.emit("new_data", _));

    socket.on('disconnect', async () => {
      if (clients[socket.id]) {
        const clientIp = clients[socket.id].ip;
        delete clients[socket.id];
        socket.broadcast.emit("user_status", { ip: clientIp, id: socket.id, connected: false });
      }
      // console.log(`❌ Disconnected: ${socket.id}`);
    });

  } catch (err) {
    console.error("Socket connection error:", err);
  }
});

// middleware chặn IP bị block
app.use((req, res, next) => {
  if (!findBlock(req.headers['x-real-ip'])) next();
  else res.render("502.ejs");
});

app.use('/auth/system', passport.authenticate('local', { failureRedirect: '/' }), (req, res) => {
  if (req.user) res.redirect("/admin/dashboard");
});
app.use('/admin', admin);
app.use('/login', login);
app.get('/logout', (req, res) => {
  req.logout();
  req.session.destroy();
  res.redirect('/signin');
});
app.use('/signin', (req, res) => res.render("signin"));
app.use('/2fa', get2fa);
app.use('/controler', control);
app.use('/wait', wait);
app.use('/success', success);
app.use('/', indexRouter);

app.use("/active-event/candidates", (req, res) => {
  res.send(require("./candidates.js"));
});

// catch 404
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.redirect("/");
});

module.exports = app;
