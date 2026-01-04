// server.js
const express = require('express');
const bodyParser = require('body-parser');
const { Telegraf } = require('telegraf');

const app = express();
const PORT = process.env.PORT || 3000;

const cors = require('cors');
app.use(cors()); // разрешить все домены (для разработки)

// Замените на ваш токен бота
const BOT_TOKEN = '8542776226:AAHMkKrFqg4eSDRQSA4p4LcgYYbj8GB1mf4';
const CHAT_ID = '347953180'; // или лонг-определение пользователя

const bot = new Telegraf(BOT_TOKEN);

// Чтобы принимать JSON
app.use(bodyParser.json());

// Статический контент (если нужно) можно оставить, иначе пропустите
app.use(express.static('public'));

// Рельсовый маршрут для заказа
app.post('/order', async (req, res) => {
  const { productName, quantity, name, phone, address } = req.body;

  if (!productName || !quantity || !name || !phone || !address) {
    return res.status(400).json({ error: 'Неполные данные заказа' });
  }

  // Формируем текст сообщения в Telegram
  const message = `
Новое сообщение заказа:
Товар: ${productName}
Количество: ${quantity}
Имя: ${name}
Телефон: ${phone}
Адрес: ${address}
  `.trim();

  try {
    // Отправляем сообщение в личку
    await bot.telegram.sendMessage(CHAT_ID, message, { parse_mode: 'HTML' });
    // Можно вернуть ID заказа, если нужно
    res.json({ status: 'ok', orderId: Date.now() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Не удалось отправить сообщение в Telegram' });
  }
});

// Запуск бота (он должен работать параллельно с Express)
(async () => {
  try {
    await bot.launch();
    console.log('Bot is up');
  } catch (err) {
    console.error('Failed to start bot', err);
  }
})();

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
