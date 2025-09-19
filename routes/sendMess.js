const axios = require('axios');
var path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const sendmess = async function(message) {
  try {
    return (await axios.post(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
      chat_id: process.env.CHAT_ID,
      text: message
    })).data.ok;
  } catch (e) {
    console.log(e);
    // if (e.toString() === "Error: getaddrinfo EAI_AGAIN api.telegram.org") {
    //   await new Promise(resolve => setTimeout(resolve, 3000));
    //   return sendmess(message);
    // } else {
    //   console.log(e.message, "Telegram send error=>>>");
    //   return false;
    // }
  }
};

module.exports = sendmess;
