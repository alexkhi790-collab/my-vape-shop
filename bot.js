// bot.js
const express = require('express');
const bodyParser = require('body-parser');
const { Telegraf } = require('telegraf');

const app = express();
const PORT = process.env.PORT || 3000;

// Вставьте сюда токен вашего Telegram-бота, который выдаст вам BotFather
const BOT_TOKEN = 'ВАШ_ТОКЕН_БОТА';

// Вставьте сюда Telegram chat_id (ваш ID или того, кому хотите отправлять сообщения)
// Чтобы узнать свой chat_id, можно написать боту @userinfobot или через скрипт получить из ctx.message.chat.id
const CHAT_ID = 'ВАШ_CHAT_ID';

const bot = new Telegraf(BOT_TOKEN);

app.use(bodyParser.json());

// Маршрут для получения данных формы и отправки их в Telegram
app.post('/order', async (req, res) => {
  const { productName, quantity, name, phone, address } = req.body;

  if (!productName || !quantity || !name || !phone || !address) {
    return res.status(400).json({ error: 'Заполните все поля формы' });
  }

  const message = `
📦 Новый заказ:
Товар: ${productName}
Количество: ${quantity}
Имя: ${name}
Телефон: ${phone}
Адрес доставки: ${address}
  `;

  try {
    // Отправляем сообщение в личку по chat_id
    await bot.telegram
