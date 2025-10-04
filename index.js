const TelegramBot = require('node-telegram-bot-api');
const express = require('express');

const app = express();
const token = process.env.BOT_TOKEN || '6567068883:AAE8HRpkqnc513kdeWeiSuwkILrPyr84pL4';
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, '¡Bot en Railway 24/7! 🚀');
});

bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const userMessage = msg.text;
  
  if (userMessage && !userMessage.startsWith('/')) {
    bot.sendMessage(chatId, `📨 Recibí: "${userMessage}"`);
  }
});

app.get('/', (req, res) => {
  res.json({ status: '✅ Bot Activo', time: new Date().toLocaleString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Bot en puerto ${PORT}`);
});
