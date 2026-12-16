const { makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const fs = require('fs');
const farmData = require('./farmData');
const handleCommands = require('./commands');

const ownerJid = '201144104403@s.whatsapp.net';

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('auth_info');

  const sock = makeWASocket({
    logger: undefined,
    printQRInTerminal: true,
    auth: state,
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0];
    if (!m.message) return;

    const sender = m.key.remoteJid;
    const isOwner = sender === ownerJid;
    const isGroup = sender.endsWith('@g.us');

    await handleCommands(m, sock, isOwner, isGroup, farmData);
  });
}

startBot();
