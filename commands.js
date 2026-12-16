module.exports = async (m, sock, isOwner, isGroup, farmData) => {
  const body = m.message?.conversation || m.message?.extendedTextMessage?.text || '';
  const args = body.trim().split(/ +/).slice(1);
  const command = body.trim().split(/ +/)[0]?.toLowerCase() || '';

  const sender = m.key.remoteJid;
  const isGroupAdmin = false; // يمكنك ربطه بفحص مشرفي الجروب

  // قائمة أرقام النخبة (بدون الأدمن)
  const eliteJids = [
    '20xxxxxxxxxx@s.whatsapp.net',
  ];

  const isElite = eliteJids.includes(sender) || isOwner;

  // 1. ألقاب النخبة
  if (command === '/نخبة' || command === '/نزع') {
    if (!isOwner) {
      return sock.sendMessage(sender, { text: 'هذه الأوامر للمطور فقط.' });
    }
    await sock.sendMessage(sender, { text: 'تم تحديث الصلاحيات المطلوبة.' });
  }

  // 2. أوامر الأدمن
  if (command === '/فتح' || command === '/قفل') {
    if (!isOwner && !isGroupAdmin) {
      return sock.sendMessage(sender, { text: 'هذه الأوامر للمشرفين فقط.' });
    }
    await sock.sendMessage(sender, { text: 'تم تنفيذ الإجراء الإداري.' });
  }

  // 3. الأوامر العامة
  if (command.startsWith('/')) {
    await sock.sendMessage(sender, { text: 'قيد المراجعة والتنفيذ للأمر المطلوب.' });
  }

  // 4. تشغيل أوامر المزرعة
  if (farmData[command.slice(1)]) {
    // تشغيل دالة المزرعة المقابلة
  }
};
