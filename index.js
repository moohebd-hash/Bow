const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('WhatsApp Bot is running on Railway!');
});

app.listen(PORT, () => {
    console.log(`HTTP server listening on port ${PORT}`);
});

const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: process.env.SESSION_PATH || './wwebjs_auth'
    }),
    puppeteer: {
        headless: true,
        executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--single-process',
            '--disable-gpu'
        ]
    }
});

client.on('qr', (qr) => {
    console.log('التالي QR امسح رمز qr');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('تم تشغيل البوت بنجاح');
});

client.on('authenticated', () => {
    console.log('تمت المصادقة بنجاح');
});

client.on('auth_failure', (msg) => {
    console.error('فشلت المصادقة', msg);
});

client.on('message', async (message) => {
    if (message.body === '!ping') {
        await message.reply('pong');
    }
});

client.initialize();
           
